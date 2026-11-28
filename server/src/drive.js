// One Durable Object per driving room ("Drive"): relays car positions between friends and runs simple races.
// Nothing about money happens here; buying cars goes through the Casino (action "carBuy").
import { DurableObject } from "cloudflare:workers";
import { verifyIdToken } from "./auth.js";
import { DRIVE, cleanMeta, cleanState, newRace, raceOpen, finishRace } from "./drive-core.js";

const MAX_MSG = 2048;

export class Drive extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.buckets = new Map();
    this.race = null;
    this.ready = ctx.blockConcurrencyWhile(async () => { this.race = (await ctx.storage.get("race")) || null; });
  }

  async fetch() {
    await this.ready;
    if (this.ctx.getWebSockets().length >= DRIVE.MAX * 2) return new Response("room is full", { status: 503 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ uid: null });
    return new Response(null, { status: 101, webSocket: client });
  }

  peers() {
    const out = [];
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment() || {}; if (a.uid) out.push({ uid: a.uid, name: a.name, car: a.car, paint: a.paint }); }
    return out;
  }
  send(ws, obj) { obj.now = Date.now(); try { ws.send(JSON.stringify(obj)); } catch { /* closing */ } }
  broadcast(obj, except) {
    obj.now = Date.now();
    const s = JSON.stringify(obj);
    for (const ws of this.ctx.getWebSockets()) { if (ws === except) continue; const a = ws.deserializeAttachment(); if (a && a.uid) { try { ws.send(s); } catch { /* closing */ } } }
  }
  allow(ws) {
    const now = Date.now();
    let b = this.buckets.get(ws);
    if (!b) { b = { t: now, n: DRIVE.RATE.burst }; this.buckets.set(ws, b); }
    b.n = Math.min(DRIVE.RATE.burst, b.n + ((now - b.t) / 1000) * DRIVE.RATE.perSec); b.t = now;
    if (b.n < 1) return false;
    b.n -= 1; return true;
  }
  authOpts() { return this.env.TEST_JWKS ? { keyOverride: JSON.parse(this.env.TEST_JWKS) } : {}; }

  async webSocketMessage(ws, raw) {
    await this.ready;
    if (typeof raw !== "string" || raw.length > MAX_MSG) { ws.close(1009, "too big"); return; }
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== "object" || typeof m.type !== "string") return;
    if (!this.allow(ws)) return;
    const att = ws.deserializeAttachment() || {};
    const now = Date.now();

    if (m.type === "auth") {
      try {
        const u = await verifyIdToken(m.token, this.env.FIREBASE_PROJECT_ID, this.authOpts());
        const owned = await this.ownedCars(u.uid);
        // one car per account: an older tab of the same account leaves
        for (const s of this.ctx.getWebSockets()) { if (s !== ws && (s.deserializeAttachment() || {}).uid === u.uid) { s.serializeAttachment({ uid: null }); try { s.close(4000, "opened elsewhere"); } catch { /* ignore */ } } }
        const meta = cleanMeta(m, owned);
        ws.serializeAttachment({ uid: u.uid, ...meta });
        this.send(ws, { type: "welcome", you: u.uid, peers: this.peers().filter((p) => p.uid !== u.uid), race: raceOpen(this.race, now) ? this.race : null });
        this.broadcast({ type: "join", peer: { uid: u.uid, ...meta } }, ws);
      } catch { this.send(ws, { type: "error", error: "ログインを確認できなかった" }); try { ws.close(4001, "auth"); } catch { /* ignore */ } }
      return;
    }
    if (!att.uid) return;

    if (m.type === "st") {
      const p = cleanState(m.p);
      if (p) this.broadcast({ type: "st", u: att.uid, p }, ws);
      return;
    }
    if (m.type === "meta") {
      const owned = await this.ownedCars(att.uid);
      const meta = cleanMeta({ ...att, ...m, name: att.name }, owned);
      ws.serializeAttachment({ ...att, ...meta });
      this.broadcast({ type: "meta", u: att.uid, ...meta });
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
    try {
      const stub = this.env.CASINO.get(this.env.CASINO.idFromName("main"));
      const r = await stub.fetch("https://internal/garage?uid=" + encodeURIComponent(uid));
      if (!r.ok) return [];
      const j = await r.json();
      return Array.isArray(j.cars) ? j.cars : [];
    } catch { return []; }
  }

  async webSocketClose(ws, code) {
    this.buckets.delete(ws);
    const a = ws.deserializeAttachment() || {};
    if (a.uid) this.broadcast({ type: "leave", uid: a.uid }, ws);
    try { ws.close(code, "bye"); } catch { /* already closed */ }
  }
  async webSocketError(ws) {
    this.buckets.delete(ws);
    const a = ws.deserializeAttachment() || {};
    if (a.uid) this.broadcast({ type: "leave", uid: a.uid }, ws);
  }
}
