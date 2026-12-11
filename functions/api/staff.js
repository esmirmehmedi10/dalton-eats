// Staff API (PIN protected). POST /api/staff  { action, ... }
import { json, normPhone, clientIp, rateLimited, checkPin, randomToken, sha256, staffOk, POINTS_PER_EURO } from "../_shared.js";

export async function onRequestPost({ request, env }) {
  const db = env.DB;
  if (!db) return json({ error: "unavailable" }, 503);
  let b; try { b = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
  const ip = clientIp(request);
  const now = Math.floor(Date.now() / 1000);

  if (b.action === "login") {
    if (await rateLimited(db, "login", ip, 8, 900)) return json({ error: "too_many" }, 429);
    if (await rateLimited(db, "login_all", "all", 60, 3600)) return json({ error: "too_many" }, 429);
    if (!(await checkPin(db, String(b.pin || "")))) return json({ error: "wrong_pin" }, 401);
    const token = randomToken();
    await db.prepare("INSERT INTO sessions (token_hash, expires_at) VALUES (?, ?)").bind(await sha256(token), now + 12 * 3600).run();
    await db.prepare("DELETE FROM sessions WHERE expires_at < ?").bind(now).run();
    return json({ token });
  }

  if (!(await staffOk(db, request))) return json({ error: "unauthorized" }, 401);

  const phone = b.phone !== undefined ? normPhone(b.phone) : null;
  const need = () => (phone ? null : json({ error: "bad_phone" }, 400));

  switch (b.action) {
    case "lookup": {
      const bad = need(); if (bad) return bad;
      const c = await db.prepare("SELECT phone, name, points, created_at FROM customers WHERE phone = ?").bind(phone).first();
      if (!c) return json({ found: false });
      const tx = await db.prepare("SELECT delta, note, created_at FROM transactions WHERE phone = ? ORDER BY id DESC LIMIT 8").bind(phone).all();
      return json({ found: true, customer: c, history: tx.results || [] });
    }
    case "add_customer": {
      const bad = need(); if (bad) return bad;
      const name = String(b.name || "").trim().slice(0, 60);
      if (name.length < 2) return json({ error: "bad_name" }, 400);
      const ex = await db.prepare("SELECT 1 FROM customers WHERE phone = ?").bind(phone).first();
      if (ex) return json({ error: "exists" }, 409);
      await db.prepare("INSERT INTO customers (phone, name, points, created_at) VALUES (?, ?, 0, ?)").bind(phone, name, now).run();
      return json({ ok: true, customer: { phone, name, points: 0 } });
    }
    case "add_points": {
      const bad = need(); if (bad) return bad;
      const euros = Number(b.euros);
      if (!isFinite(euros) || euros <= 0 || euros > 1000) return json({ error: "bad_amount" }, 400);
      const pts = Math.floor(euros * POINTS_PER_EURO);
      if (pts < 1) return json({ error: "bad_amount" }, 400);
      const c = await db.prepare("SELECT points FROM customers WHERE phone = ?").bind(phone).first();
      if (!c) return json({ error: "not_found" }, 404);
      await db.batch([
        db.prepare("UPDATE customers SET points = points + ? WHERE phone = ?").bind(pts, phone),
        db.prepare("INSERT INTO transactions (phone, delta, note, created_at) VALUES (?, ?, ?, ?)").bind(phone, pts, "Order " + euros.toFixed(2) + " EUR", now)
      ]);
      return json({ ok: true, added: pts, points: c.points + pts });
    }
    case "redeem": {
      const bad = need(); if (bad) return bad;
      const pts = Math.floor(Number(b.points));
      if (!isFinite(pts) || pts < 1 || pts > 100000) return json({ error: "bad_amount" }, 400);
      const note = String(b.note || "Reward").slice(0, 80);
      const c = await db.prepare("SELECT points FROM customers WHERE phone = ?").bind(phone).first();
      if (!c) return json({ error: "not_found" }, 404);
      if (c.points < pts) return json({ error: "not_enough", points: c.points }, 409);
      await db.batch([
        db.prepare("UPDATE customers SET points = points - ? WHERE phone = ? AND points >= ?").bind(pts, phone, pts),
        db.prepare("INSERT INTO transactions (phone, delta, note, created_at) VALUES (?, ?, ?, ?)").bind(phone, -pts, note, now)
      ]);
      return json({ ok: true, points: c.points - pts });
    }
    case "recent": {
      const r = await db.prepare("SELECT phone, name, points FROM customers ORDER BY created_at DESC LIMIT 15").all();
      const n = await db.prepare("SELECT COUNT(*) AS n FROM customers").first();
      return json({ customers: r.results || [], total: n ? n.n : 0 });
    }
    case "delete_customer": {
      const bad = need(); if (bad) return bad;
      await db.batch([
        db.prepare("DELETE FROM transactions WHERE phone = ?").bind(phone),
        db.prepare("DELETE FROM customers WHERE phone = ?").bind(phone)
      ]);
      return json({ ok: true });
    }
    case "change_pin": {
      const pin = String(b.new_pin || "");
      if (!/^\d{6,12}$/.test(pin)) return json({ error: "bad_pin" }, 400);
      if (!(await checkPin(db, String(b.pin || "")))) return json({ error: "wrong_pin" }, 401);
      const salt = randomToken().slice(0, 16);
      await db.batch([
        db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('pin_salt', ?)").bind(salt),
        db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('pin_hash', ?)").bind(await sha256(salt + ":" + pin)),
        db.prepare("DELETE FROM sessions")
      ]);
      return json({ ok: true });
    }
    default:
      return json({ error: "bad_action" }, 400);
  }
}
