// Pure helpers for the driving rooms (no Cloudflare APIs here, so they can be unit tested).
import { FREE_CARS, findCar } from "./cars.js";

export const DRIVE = { MAX: 12, RATE: { perSec: 30, burst: 60 }, START_MS: 6000, RACE_TTL: 15 * 60_000, MAX_LAPS: 5 };
// a player's own 3D model is passed straight from their browser to a friend's in chunks; the server only forwards it
export const MDL = { MAX_SIZE: 30_000_000, CHUNK: 48_000, MAX_CHUNKS: 900, MAX_MSG: 60_000, RATE: { perSec: 80, burst: 160 } };
/** { h, size, rot, flip } describing a shared model, or null. */
export function cleanMdl(x) {
  if (!x || typeof x !== "object") return null;
  if (typeof x.h !== "string" || !/^[0-9a-f]{16}$/.test(x.h)) return null;
  if (!Number.isInteger(x.size) || x.size < 1 || x.size > MDL.MAX_SIZE) return null;
  return { h: x.h, size: x.size, rot: x.rot ? 1 : 0, flip: x.flip ? 1 : 0 };
}
/** { h, size, m } describing a shared wrap picture (m: bit0 = also on top, bit1 = stretched), or null. */
export function cleanLiv(x) {
  if (!x || typeof x !== "object") return null;
  if (typeof x.h !== "string" || !/^[0-9a-f]{16}$/.test(x.h)) return null;
  if (!Number.isInteger(x.size) || x.size < 1 || x.size > 3_000_000) return null;
  return { h: x.h, size: x.size, m: Number.isInteger(x.m) ? x.m & 0xffff : 0 };
}
/** Number plate "地名|分類|かな|番号" — only kana/kanji/digits, or "". */
export function cleanPlate(s) {
  if (typeof s !== "string") return "";
  const f = s.split("|");
  if (f.length !== 4) return "";
  const area = f[0].replace(/[^\u3040-\u30ff\u4e00-\u9fff]/g, "").slice(0, 4), cls = f[1].replace(/[^0-9A-Za-z]/g, "").slice(0, 3);
  const kana = f[2].replace(/[^\u3040-\u309f]/g, "").slice(0, 1), num = f[3].replace(/[^0-9]/g, "").slice(0, 4);
  return area && cls && kana && num ? [area, cls, kana, num].join("|") : "";
}
/** One forwarded chunk, or null. */
export function cleanChunk(m) {
  if (typeof m.to !== "string" || m.to.length > 128 || typeof m.h !== "string" || !/^[0-9a-f]{16}$/.test(m.h)) return null;
  if (!Number.isInteger(m.n) || m.n < 1 || m.n > MDL.MAX_CHUNKS || !Number.isInteger(m.i) || m.i < 0 || m.i >= m.n) return null;
  if (typeof m.d !== "string" || m.d.length > MDL.CHUNK || !/^[A-Za-z0-9+/=]*$/.test(m.d)) return null;
  return { h: m.h, i: m.i, n: m.n, d: m.d };
}

export function cleanRoom(s) {
  // "name" or "name~course" (each map has its own rooms)
  return typeof s === "string" && /^[A-Za-z0-9_-]{1,16}(~[a-z0-9]{1,12})?$/.test(s) ? s : null;
}
/** A course id from the client ("full", "c2", "bus" …), or null. */
export function cleanCourse(s) {
  return typeof s === "string" && /^[a-z0-9]{1,12}$/.test(s) ? s : null;
}
/** name / car / paint from the client. Unknown cars fall back to the free one. */
export function cleanMeta(m, owned) {
  let name = typeof m.name === "string" ? m.name.replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, 12) : "";
  if (!name) name = "ドライバー";
  let car = typeof m.car === "string" && findCar(m.car) ? m.car : FREE_CARS[0];
  if (owned && !FREE_CARS.includes(car) && !owned.includes(car)) car = FREE_CARS[0];
  const paint = Number.isInteger(m.paint) && m.paint >= 0 && m.paint < 10 ? m.paint : 0;
  return { name, car, paint, mdl: cleanMdl(m.mdl), liv: cleanLiv(m.liv), plate: cleanPlate(m.plate) };
}
const LIM = [1e5, 1e4, 1e5, 100, 200, 200, 2, 20000, 1, 63, 1e5, 9];
/** Car state: [x, y, z, heading, vx, vz, steer, rpm, brake, lamp bits (1 head, 2 position, 4 fog, 8/16 signals), s(track pos), gear]. Rejects anything odd. */
export function cleanState(p) {
  if (!Array.isArray(p) || p.length !== LIM.length) return null;
  const out = new Array(LIM.length);
  for (let i = 0; i < LIM.length; i++) {
    const v = p[i];
    if (typeof v !== "number" || !Number.isFinite(v) || Math.abs(v) > LIM[i]) return null;
    out[i] = Math.round(v * 1000) / 1000;
  }
  return out;
}
/** A race: everyone in the room when it starts is on the grid; results arrive as finish times. */
export function newRace(now, uids, laps) {
  const n = Number.isInteger(laps) ? Math.min(Math.max(laps, 1), DRIVE.MAX_LAPS) : 1;
  return { id: now, startAt: now + DRIVE.START_MS, laps: n, grid: uids.slice(0, DRIVE.MAX), results: [] };
}
export function raceOpen(r, now) { return !!r && now < r.startAt + DRIVE.RACE_TTL && r.results.length < r.grid.length; }
export function finishRace(r, uid, name, time, now) {
  if (!r || !r.grid.includes(uid)) return false;
  if (r.results.some((x) => x.uid === uid)) return false;
  if (typeof time !== "number" || !Number.isFinite(time) || time < 10 || time > 3600) return false;
  const elapsed = (now - r.startAt) / 1000;
  if (time > elapsed + 5) return false; // cannot finish before the time could have passed
  r.results.push({ uid, name, time: Math.round(time * 1000) / 1000 });
  r.results.sort((a, b) => a.time - b.time);
  return true;
}
