// POST /api/points  { phone }  ->  { found, name, points }   (public: shows first name + points only)
import { json, normPhone, clientIp, rateLimited, firstName } from "../_shared.js";

export async function onRequestPost({ request, env }) {
  const db = env.DB;
  if (!db) return json({ error: "unavailable" }, 503);
  let body; try { body = await request.json(); } catch (e) { return json({ error: "bad_request" }, 400); }
  const phone = normPhone(body && body.phone);
  if (!phone) return json({ error: "bad_phone" }, 400);
  if (await rateLimited(db, "lookup", clientIp(request), 12, 600)) return json({ error: "too_many" }, 429);
  const c = await db.prepare("SELECT name, points FROM customers WHERE phone = ?").bind(phone).first();
  if (!c) return json({ found: false });
  return json({ found: true, name: firstName(c.name), points: c.points });
}
