// One Durable Object per driving room ("Drive"): relays car positions between friends and runs simple races.
// Nothing about money happens here; buying cars goes through the Casino (action "carBuy").
import { DurableObject } from "cloudflare:workers";
import { verifyIdToken } from "./auth.js";
import { BUS_CARS } from "./cars.js";
import { DRIVE, MDL, cleanMeta, cleanState, cleanChunk, cleanCourse, newRace, raceOpen, finishRace } from "./drive-core.js";

const BUS_COURSES = new Set(["bus", "buscity", "i02"]);

const MAX_MSG = 2048;

export class Drive extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.buckets = new Map();
    this.mdlBuckets = new Map();
    this.race = null;
    this.ready = ctx.blockConcurrencyWhile(async () => { this.race = (await ctx.storage.get("race")) || null; this.busRoom = !!(await ctx.storage.get("busRoom")); this.course = (await ctx.storage.get("course")) || null; });
  }

  async fetch(request) {
    await this.ready;
    // the room's course: whoever opens an empty room sets it; everyone joining later is switched to it (the client
    // gets it in "welcome"). Rooms on the bus courses (also the old "name~bus" names): every bus may be driven there
    try {
      const u = new URL(request.url), r = u.searchParams.get("room") || "", c = cleanCourse(u.searchParams.get("course"));
      const live = this.ctx.getWebSockets().some((ws) => (ws.deserializeAttachment() || {}).uid);
      if (c && (!live || !this.course) && c !== this.course) { this.course = c; await this.ctx.storage.put("course", c); }
      const bus = /~(bus|buscity|i02)$/.test(r) || BUS_COURSES.has(this.course || "");
      if (bus !== this.busRoom) { this.busRoom = bus; await this.ctx.storage.put("busRoom", bus); }
    } catch { /* ignore */ }
    if (this.ctx.getWebSockets().length >= DRIVE.MAX * 2) return new Response("room is full", { status: 503 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ uid: null });
    return new Response(null, { status: 101, webSocket: client });
  }

  peers() {
    const out = [];
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() || {}; if (a.uid) out.push({ uid: a.uid, name: a.name, car: a.car, paint: a.paint, mdl: a.mdl || null, liv: a.liv || null, plate: a.plate || "" }); }
    return out;
  }
  send(ws, obj) { obj.now = Date.now(); try { ws.send(JSON.stringify(obj)); } catch { /* closing */ } }
  broadcast(obj, except) {
    obj.now = Date.now();
    const s = JSON.stringify(obj);
    for (const ws of this.ctx.getWebSockets()) { if (ws === except) continue; const a = ws.deserializeAttachment(); if (a && a.uid) { try { ws.send(s); } catch { /* closing */ } } }
  }
  toUid(uid) { for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (a && a.uid === uid) return ws; } return null; }
  allow(ws, map = this.buckets, R = DRIVE.RATE) {
    const now = Date.now();
    let b = map.get(ws);
    if (!b) { b = { t: now, n: R.burst }; map.set(ws, b); }
    b.n = Math.min(R.burst, b.n + ((now - b.t) / 1000) * R.perSec); b.t = now;
    if (b.n < 1) return false;
    b.n -= 1; return true;
  }
  authOpts() { return this.env.TEST_JWKS ? { keyOverride: JSON.parse(this.env.TEST_JWKS) } : {}; }

  async webSocketMessage(ws, raw) {
    await this.ready;
    if (typeof raw !== "string" || raw.length > MDL.MAX_MSG) { ws.close(1009, "too big"); return; }
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== "object" || typeof m.type !== "string") return;
    if (raw.length > MAX_MSG && m.type !== "mdl") { ws.close(1009, "too big"); return; }
    const att = ws.deserializeAttachment() || {};
    const now = Date.now();
    // model chunks: forwarded to the one friend who asked, nothing is kept
    if (m.type === "mdl") {
      if (!att.uid || !this.allow(ws, this.mdlBuckets, MDL.RATE)) return;
      const c = cleanChunk(m), to = c && this.toUid(m.to);
      if (to) this.send(to, { type: "mdl", from: att.uid, ...c });
      return;
    }
    if (!this.allow(ws)) return;

    if (m.type === "auth") {
      try {
        const u = await verifyIdToken(m.token, this.env.FIREBASE_PROJECT_ID, this.authOpts());
        const owned = await this.ownedCars(u.uid);
        // one car per account: an older tab of the same account leaves
        for (const s of this.ctx.getWebSockets()) { if (s !== ws && (s.deserializeAttachment() || {}).uid === u.uid) { s.serializeAttachment({ uid: null }); try { s.close(4000, "opened elsewhere"); } catch { /* ignore */ } } }
        const meta = cleanMeta(m, owned);
        ws.serializeAttachment({ uid: u.uid, ...meta });
        this.send(ws, { type: "welcome", course: this.course || undefined, you: u.uid, peers: this.peers().filter((p) => p.uid !== u.uid), race: raceOpen(this.race, now) ? this.race : null });
        this.broadcast({ type: "join", peer: { uid: u.uid, ...meta } }, ws);
      } catch { this.send(ws, { type: "error", error: "ログインを確認できなかった" }); try { ws.close(4001, "auth"); } catch { /* ignore */ } }
      return;
    }
    if (!att.uid) return;

    if (m.type === "st") {
      const p = cleanState(m.p);
      if (p) {
        // the sender's own (server-clock) time of the sample and its race lap count, when sane: friends interpolate on these
        const o = { type: "st", u: att.uid, p };
        if (typeof m.t === "number" && Number.isFinite(m.t) && Math.abs(m.t - Date.now()) < 10_000) o.t = Math.round(m.t);
        if (Number.isInteger(m.k) && m.k >= 0 && m.k < 100) o.k = m.k;
        this.broadcast(o, ws);
      }
      return;
    }
    if (m.type === "meta") {
      const owned = await this.ownedCars(att.uid);
      const meta = cleanMeta({ ...att, ...m, name: att.name }, owned);
      ws.serializeAttachment({ ...att, ...meta });
      this.broadcast({ type: "meta", u: att.uid, ...meta });
      return;
    }
    if (m.type === "mreq") {
      if (typeof m.to !== "string" || typeof m.h !== "string" || !/^[0-9a-f]{16}$/.test(m.h)) return;
      const to = this.toUid(m.to);
      if (to) this.send(to, { type: "mreq", from: att.uid, h: m.h });
      return;
    }
    if (m.type === "race") {
      if (raceOpen(this.race, now) && now < this.race.startAt + 60_000) { this.send(ws, { type: "error", error: "レース中だよ" }); return; }
      this.race = newRace(now, this.peers().map((p) => p.uid), m.laps);
      await this.ctx.storage.put("race", this.race);
      this.broadcast({ type: "race", race: this.race });
      return;
    }
    if (m.type === "fin") {
      if (this.race && this.race.id === m.id && finishRace(this.race, att.uid, att.name, m.time, now)) {
        await this.ctx.storage.put("race", this.race);
        this.broadcast({ type: "result", id: this.race.id, results: this.race.results, total: this.race.grid.length });
      }
      return;
    }
  }

  /** Cars this account owns, asked from the Casino object (the only place that knows chips and garages). */
  async ownedCars(uid) {
    if (this.busRoom) return [...(await this.ownedCarsReal(uid)), ...BUS_CARS];
    return this.ownedCarsReal(uid);
  }
  async ownedCarsReal(uid) {
    try {
      const stub = this.env.CASINO.get(this.env.CASINO.idFromName("main"));
      const r = await stub.fetch("https://internal/garage?uid=" + encodeURIComponent(uid));
      if (!r.ok) return [];
      const j = await r.json();
      return Array.isArray(j.cars) ? j.cars : [];
    } catch { return []; }
  }

  async webSocketClose(ws, code) {
    this.buckets.delete(ws); this.mdlBuckets.delete(ws);
    const a = ws.deserializeAttachment() || {};
    if (a.uid) this.broadcast({ type: "leave", uid: a.uid }, ws);
    try { ws.close(code, "bye"); } catch { /* already closed */ }
  }
  async webSocketError(ws) {
    this.buckets.delete(ws); this.mdlBuckets.delete(ws);
    const a = ws.deserializeAttachment() || {};
    if (a.uid) this.broadcast({ type: "leave", uid: a.uid }, ws);
  }
}
