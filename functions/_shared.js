// Shared helpers for the loyalty-points API (Cloudflare Pages Functions + D1).
export const POINTS_PER_EURO = 1;

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

export function normPhone(raw) {
  let s = String(raw || "").replace(/[^\d+]/g, "");
  if (s.startsWith("00")) s = "+" + s.slice(2);
  if (!/^\+\d{8,15}$/.test(s)) return null;
  return s;
}

export async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function clientIp(request) {
  return request.headers.get("CF-Connecting-IP") || "unknown";
}

// Allow at most `max` events of `kind` per IP in the last `windowSec` seconds. Records the event.
export async function rateLimited(db, kind, ip, max, windowSec) {
  const now = Math.floor(Date.now() / 1000);
  const since = now - windowSec;
  const row = await db.prepare("SELECT COUNT(*) AS n FROM attempts WHERE kind = ? AND ip = ? AND ts > ?").bind(kind, ip, since).first();
  if (row && row.n >= max) return true;
  await db.prepare("INSERT INTO attempts (kind, ip, ts) VALUES (?, ?, ?)").bind(kind, ip, now).run();
  if (Math.random() < 0.05) await db.prepare("DELETE FROM attempts WHERE ts < ?").bind(now - 86400).run();
  return false;
}

export async function setting(db, key) {
  const r = await db.prepare("SELECT value FROM settings WHERE key = ?").bind(key).first();
  return r ? r.value : null;
}

export async function checkPin(db, pin) {
  const salt = await setting(db, "pin_salt");
  const hash = await setting(db, "pin_hash");
  if (!salt || !hash) return false;
  return (await sha256(salt + ":" + pin)) === hash;
}

export function randomToken() {
  const a = new Uint8Array(32); crypto.getRandomValues(a);
  return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function staffOk(db, request) {
  const token = request.headers.get("x-staff-token") || "";
  if (token.length < 32) return false;
  const h = await sha256(token);
  const now = Math.floor(Date.now() / 1000);
  const r = await db.prepare("SELECT expires_at FROM sessions WHERE token_hash = ?").bind(h).first();
  return !!(r && r.expires_at > now);
}

export function firstName(full) {
  return String(full || "").trim().split(/\s+/)[0] || "";
}
