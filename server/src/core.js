// All table logic in one place, independent of Cloudflare. The Durable Object feeds it messages and the clock,
// persists whatever it marks as changed, and broadcasts the public views. Everything here runs single-threaded,
// so each action is atomic without transactions.
import * as G from "./game.js";
import * as B from "./bjgame.js";
import * as A from "./ach.js";
import * as F from "./fxgame.js";
import * as R from "./race.js";
import * as S from "./sports.js";
import * as P from "./poker.js";
import * as C from "./crash.js";
import { randomInt } from "./game.js";
import { findCar } from "./cars.js";

// Chinchiro: no banker; everyone pays the same stake and the best hand takes the pot.
const DL = { GAMES: ["coin", "dice"], WAIT_MS: 90000 };
const CC = { MAX: 6, STAKES: [100, 10_000, 1_000_000, 100_000_000, 10_000_000_000], JOIN_MS: 15000, ROLL_MS: 20000, HOLD_MS: 8000 };
/** Hand value: ピンゾロ 100 > ゾロ目 92..96 > シゴロ 80 > 目 11..16 > 目なし 1 > ヒフミ 0. */
export function ccHand(d) {
  const s = [...d].sort((a, b) => a - b), [a, b, c] = s;
  if (a === b && b === c) return a === 1 ? { v: 100, name: "ピンゾロ" } : { v: 90 + a, name: `${a}のゾロ目` };
  if (a === 4 && b === 5 && c === 6) return { v: 80, name: "シゴロ" };
  if (a === 1 && b === 2 && c === 3) return { v: 0, name: "ヒフミ" };
  if (a === b) return { v: 10 + c, name: `${c}の目` };
  if (b === c) return { v: 10 + a, name: `${a}の目` };
  return { v: 1, name: "目なし" };
}
const { BJ } = B;

export class GameError extends Error {}
const fail = (msg) => { throw new GameError(msg); };

const COLORS = ["#ffc83d", "#7fb2ff", "#ff8592", "#5ff09a", "#d6a2ff", "#ffb870", "#7fe0e0", "#e8eef3"];
export const freshBac = () => ({ round: 1, phase: "paused", P: [], B: [], res: null, road: [], dealId: 0, closesAt: 0, dealtAt: 0, idle: 0, hadBets: false, shoeLeft: 416 });
export const freshBj = () => ({ round: 1, phase: "paused", closesAt: 0, hands: [], dealer: [], holeHidden: false, turn: -1, turnEndsAt: 0, seq: 0, animUntil: 0, shoeLeft: BJ.DECKS * 52, history: [] });
export const freshData = () => ({ players: {}, bac: freshBac(), bacBets: {}, bacShoe: "", bj: freshBj(), bjBets: {}, bjShoe: { cards: "", hole: null }, meta: { imported: false }, chat: [], fx: F.freshFx(), rc: freshRc(), rcBets: {}, sp: freshSp(), spBets: {}, pk: freshPk(), pkDeck: { deck: [], hole: {} }, cr: freshCr(), crBets: {}, crSecret: { bust: 1 }, cc: freshCc(), duels: [] });
export const freshCc = () => ({ round: 1, phase: "open", stake: 0, players: {}, closesAt: 0, rollEndsAt: 0, holdUntil: 0, results: null, history: [] });
export const freshCr = () => ({ round: 1, phase: "paused", closesAt: 0, startAt: 0, bustAt: 0, bust: null, holdUntil: 0, history: [], idle: 0, hadBets: false });
export const freshPk = () => ({ stake: null, seats: [null, null, null, null, null, null], stacks: {}, away: {}, leaving: {}, hand: null, nextHandAt: 0, handSeq: 0, button: -1 });
export const freshSp = () => ({ round: 1, phase: "paused", closesAt: 0, match: null, startAt: 0, endAt: 0, holdUntil: 0, ev: null, score: null, history: [], idle: 0, hadBets: false });
export const freshRc = () => ({ round: 1, phase: "paused", closesAt: 0, card: null, startAt: 0, endAt: 0, holdUntil: 0, unit: 0, script: null, res: null, history: [], idle: 0, hadBets: false });
const RENAME_COST = 1_000_000;
/** 首都高 building adverts. */
export const AD = { PRICE: 30_000, DAYS: 7, MAX_PER: 3, MAX: 300 };
// a building face "ix,iz,face", or one of the 8 lorry slots "t,n" (each lorry on the road shows them in turn)
const AD_KEY = /^(-?\d{1,4},-?\d{1,4},[0-3]|t,[0-7])$/;
const BANK_RATE = 0.01; // per day
const CHAT_KEEP = 50, CHAT_MAX = 120, CHAT_GAP_MS = 400;
const freshStats = () => ({ n: 0, w: 0, l: 0, p: 0, wag: 0, prof: 0 });
const isInt = (v) => Number.isSafeInteger(v);
const add = (p, n) => { p.chips = Math.min(p.chips + n, G.MAX_CHIPS); };

export class Core {
  /** @param {object} data persisted state  @param {{allowedEmails?: string[]}} opts */
  constructor(data, opts = {}) {
    this.d = data || freshData();
    this.allowed = (opts.allowedEmails || []).map((e) => e.toLowerCase());
    this.changed = new Set();
    this.lastChat = new Map(); // uid -> time of last message; memory only
  }
  mark(...keys) { keys.forEach((k) => this.changed.add(k)); }
  player(uid) { const p = this.d.players[uid]; if (!p) fail("先に参加してね"); return p; }
  takeChanges() {
    const c = this.changed;
    for (const k of c) if (k.startsWith("p:") && this.d.players[k.slice(2)]) A.checkTotals(this.d.players[k.slice(2)], Date.now());
    this.changed = new Set();
    return c;
  }

  /* ---------------- dispatch ---------------- */
  handle(uid, email, type, m, now) {
    switch (type) {
      case "join": return this.join(uid, email, m.name, now);
      case "setBets": return this.setBets(uid, m.bets, m.round, now);
      case "leave": return this.leave(uid, now);
      case "deposit": return this.deposit(uid, m.amount);
      case "repay": return this.repay(uid, m.amount, m.to, now);
      case "give": return this.give(uid, m.amount, m.to, now);
      case "bjBet": return this.bjBet(uid, m.amount, m.round, now);
      case "bjAct": return this.bjAct(uid, m.action, m.round, m.turn, now);
      case "chat": return this.chat(uid, m.text, now);
      case "rename": return this.rename(uid, m.name, now);
      case "setFrame": return this.setLook(uid, "frame", A.FRAMES, m.frame);
      case "rcBets": return this.rcSetBets(uid, m.bets, m.round, now);
      case "spBets": return this.spSetBets(uid, m.bets, m.round, now);
      case "pkSit": return this.pkSit(uid, m.seat, m.buyin, m.stake, now);
      case "pkTopUp": return this.pkTopUp(uid, m.amount);
      case "pkLeave": return this.pkLeave(uid, now);
      case "pkBack": return this.pkBack(uid, now);
      case "pkAct": return this.pkAct(uid, m.act, m.amount, now);
      case "crBet": return this.crBet(uid, m.amount, m.auto, now);
      case "crCancel": return this.crCancel(uid, now);
      case "crCash": return this.crCash(uid, now);
      case "ccJoin": return this.ccJoin(uid, m.stake, now);
      case "ccLeave": return this.ccLeave(uid);
      case "ccRoll": return this.ccRoll(uid, now);
      case "duelOffer": return this.duelOffer(uid, m.to, m.stake, m.game, m.call, now);
      case "duelAnswer": return this.duelAnswer(uid, m.duel, !!m.accept, now);
      case "hlOpen": return this.hlOpen(uid, m.dir, m.amount, m.dur, now);
      case "bank": return this.bankOp(uid, m.op, m.amount, now);
      case "fxOpen": return this.fxOpen(uid, m.side, m.margin, m.lev, now);
      case "fxClose": return this.fxClose(uid, m.pos, now);
      case "setBubble": return this.setLook(uid, "bubble", A.BUBBLES, m.bubble);
      case "carBuy": return this.carBuy(uid, m.car);
      case "adBuy": return this.adBuy(uid, m.k, m.h, now);
      case "adRemove": return this.adRemove(uid, m.k, now);
      default: fail("その操作はできないよ");
    }
  }

  /* ---------------- players & wallet ---------------- */
  nameTaken(name, uid) { return Object.entries(this.d.players).some(([id, q]) => id !== uid && q.name === name); }
  join(uid, email, rawName, now) {
    if (this.allowed.length && !this.allowed.includes(String(email || "").toLowerCase())) fail("このテーブルには招待されたアカウントだけ参加できます");
    const p = this.d.players[uid];
    // Coming back keeps your name; changing it costs chips (rename).
    if (p) p.seated = true;
    else {
      let name;
      try { name = G.cleanName(rawName); } catch { fail("名前は1〜12文字で入れてね"); }
      if (this.nameTaken(name, uid)) fail("その名前はもう使われてるよ");
      this.d.players[uid] = {
        name, color: COLORS[Object.keys(this.d.players).length % COLORS.length], chips: G.START, dep: 0, seated: true, joinedAt: now,
        lastRound: 0, lastDelta: 0, lastRet: 0, lastBets: null, hist: [], st: freshStats(), curve: [],
      };
    }
    this.mark("p:" + uid);
  }
  deposit(uid, amount) {
    const p = this.player(uid);
    if (!isInt(amount) || amount < 1 || amount > G.MAX_DEPOSIT) fail(`借りられるのは1回 1〜${G.MAX_DEPOSIT.toLocaleString("ja-JP")} まで`);
    add(p, amount); p.dep = (p.dep || 0) + amount;
    this.mark("p:" + uid);
  }
  repay(uid, amount, to, now) {
    to = to || uid;
    if (!isInt(amount) || amount < 1) fail("返す額がおかしいよ");
    if (typeof to !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(to)) fail("相手がおかしいよ");
    const p = this.player(uid), q = this.d.players[to];
    if (!q) fail("相手が見つからないよ");
    const debt = q.dep || 0;
    if (debt <= 0) fail(to === uid ? "借金はないよ" : "その人に借金はないよ");
    if (amount > debt) fail(`借金（${debt.toLocaleString("ja-JP")}）より多くは返せないよ`);
    if (amount > p.chips) fail("チップが足りない");
    p.chips -= amount; q.dep = debt - amount;
    if (to !== uid) { q.helps = [{ from: uid, amount, at: now }, ...(q.helps || [])].slice(0, 5); A.unlock(p, "help", now); if (amount >= 1e8) A.unlock(p, "helpbig", now); }
    else if (q.dep === 0) A.unlock(p, "clean", now);
    this.mark("p:" + uid, "p:" + to);
  }

  /** Change my nickname for RENAME_COST chips. */
  rename(uid, rawName, now) {
    const p = this.player(uid);
    let name;
    try { name = G.cleanName(rawName); } catch { fail("名前は1〜12文字で入れてね"); }
    if (name === p.name) fail("今と同じ名前だよ");
    if (this.nameTaken(name, uid)) fail("その名前はもう使われてるよ");
    if (p.chips < RENAME_COST) fail(`チップが足りない（名前の変更は ${RENAME_COST.toLocaleString("ja-JP")}）`);
    p.chips -= RENAME_COST; p.name = name;
    A.unlock(p, "rename", now);
    this.mark("p:" + uid);
  }

  /** Put on an unlocked avatar frame or chat bubble ("" takes it off). field: "frame" | "bubble". */
  setLook(uid, field, list, id) {
    const p = this.player(uid);
    if (id === "" || id === null || id === undefined) { delete p[field]; this.mark("p:" + uid); return; }
    const f = list.find((x) => x.id === id);
    if (!f) fail("それはないよ");
    if (!A.frameOk(p, f)) fail(`まだ使えないよ（${f.how}）`);
    p[field] = id;
    A.unlock(p, "dressup", Date.now());
    this.mark("p:" + uid);
  }

  /** Buy a car for the 首都高 driving game. The car stays in p.cars for good. */
  carBuy(uid, id) {
    const p = this.player(uid);
    const c = typeof id === "string" ? findCar(id) : null;
    if (!c) fail("その車はないよ");
    const cars = Array.isArray(p.cars) ? p.cars : [];
    if (c.price === 0 || cars.includes(c.id)) fail("その車はもう持ってるよ");
    if (p.chips < c.price) fail(`チップが足りない（${c.price.toLocaleString("ja-JP")} 必要）`);
    p.chips -= c.price; p.cars = [...cars, c.id];
    this.mark("p:" + uid);
    return { cars: p.cars, chips: p.chips };
  }

  /** 首都高: put my photo up as an advert on one face of a building ("ix,iz,face") or on the lorries ("t,n") for AD.DAYS days. */
  adBuy(uid, k, h, now) {
    const p = this.player(uid);
    if (typeof k !== "string" || !AD_KEY.test(k)) fail("その場所には出せないよ");
    if (typeof h !== "string" || !/^[0-9a-f]{64}$/.test(h)) fail("写真がおかしいよ");
    const ads = this.adsLive(now), cur = ads[k];
    if (cur && cur.uid !== uid) fail("そこはもう他の人の広告が出てるよ");
    if (!cur && Object.values(ads).filter((a) => a.uid === uid).length >= AD.MAX_PER) fail(`広告は1人${AD.MAX_PER}か所まで`);
    if (Object.keys(ads).length >= AD.MAX && !cur) fail("広告の枠がいっぱい");
    if (p.chips < AD.PRICE) fail(`チップが足りない（${AD.PRICE.toLocaleString("ja-JP")} 必要）`);
    p.chips -= AD.PRICE;
    // renewing my own spot adds time on top of what is left
    const until = Math.max(now, cur ? cur.until : now) + AD.DAYS * 86_400_000;
    ads[k] = { h, uid, name: p.name, at: now, until };
    this.d.ads = ads;
    this.mark("p:" + uid, "ads");
    return { chips: p.chips, ad: ads[k] };
  }
  adRemove(uid, k, now) {
    const ads = this.adsLive(now);
    if (!ads[k] || ads[k].uid !== uid) fail("自分の広告じゃないよ");
    delete ads[k]; this.d.ads = ads; this.mark("ads");
    return { ok: true };
  }
  /** Adverts still running (expired ones are dropped). */
  adsLive(now) {
    const out = {};
    for (const [k, a] of Object.entries(this.d.ads || {})) if (a && a.until > now) out[k] = a;
    return out;
  }

  /** Hand some of my own chips to a friend. */
  give(uid, amount, to, now) {
    if (!isInt(amount) || amount < 1) fail("あげる額がおかしいよ");
    if (typeof to !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(to)) fail("相手がおかしいよ");
    if (to === uid) fail("自分にはあげられないよ");
    const p = this.player(uid), q = this.d.players[to];
    if (!q) fail("相手が見つからないよ");
    if (amount > p.chips) fail("チップが足りない（ベット中の分は使えないよ）");
    p.chips -= amount; add(q, amount);
    q.gifts = [{ from: uid, amount, at: now }, ...(q.gifts || [])].slice(0, 5);
    A.unlock(p, "give", now);
    if (amount >= 1e8) A.unlock(p, "givebig", now);
    this.mark("p:" + uid, "p:" + to);
  }

  /* ---------------- chat (one room for everyone) ---------------- */
  chat(uid, raw, now) {
    const p = this.player(uid);
    if (typeof raw !== "string") fail("メッセージがおかしいよ");
    const text = raw.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim();
    if (!text) fail("メッセージを入れてね");
    if ([...text].length > CHAT_MAX) fail(`メッセージは${CHAT_MAX}文字まで`);
    if (now - (this.lastChat.get(uid) || 0) < CHAT_GAP_MS) fail("ちょっと速すぎるよ");
    this.lastChat.set(uid, now);
    if (!Array.isArray(this.d.chat)) this.d.chat = [];
    const last = this.d.chat[this.d.chat.length - 1];
    this.d.chat.push({ id: (last ? last.id : 0) + 1, uid, name: p.name, color: p.color, text, at: now });
    if (this.d.chat.length > CHAT_KEEP) this.d.chat = this.d.chat.slice(-CHAT_KEEP);
    p.ax = p.ax || {}; p.ax.chat = (p.ax.chat || 0) + 1;
    A.unlock(p, "chat", now);
    if (p.ax.chat >= 100) A.unlock(p, "chat100", now);
    this.mark("p:" + uid);
    this.mark("chat");
  }

  /* ---------------- baccarat ---------------- */
  bacOpen(now) { const t = this.d.bac; return t.phase === "paused" || (t.phase === "betting" && (!t.closesAt || now < t.closesAt)); }
  setBets(uid, raw, round, now) {
    let want;
    try { want = G.cleanBets(raw); } catch { fail("ベット額がおかしいよ"); }
    const p = this.player(uid), t = this.d.bac;
    if (!p.seated) fail("先に着席してね");
    if (!this.bacOpen(now)) fail("ベット締切。次のゲームを待ってね");
    if (round !== t.round) fail("ゲームが進んだので、もう一度置いてね");
    const bd = this.d.bacBets[uid];
    const cur = bd && bd.round === t.round ? bd.bets : G.emptyBets();
    const delta = G.sum(want) - G.sum(cur);
    if (delta > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= delta;
    if (G.sum(want) > 0) this.d.bacBets[uid] = { round: t.round, bets: want, total: G.sum(want), at: now };
    else delete this.d.bacBets[uid];
    if (t.phase === "paused" && G.sum(want) > 0) { t.phase = "betting"; t.closesAt = now + G.BET_MS; t.idle = 0; this.mark("bac"); }
    this.mark("p:" + uid, "bacBets");
  }
  leave(uid, now) {
    const p = this.player(uid), t = this.d.bac, bd = this.d.bacBets[uid];
    if (bd && bd.round === t.round && this.bacOpen(now)) { p.chips += G.sum(bd.bets); delete this.d.bacBets[uid]; this.mark("bacBets"); }
    p.seated = false;
    this.mark("p:" + uid);
  }
  bacStep(now) {
    const t = this.d.bac;
    if (t.phase === "betting" && !t.closesAt) { t.closesAt = now + G.BET_MS; this.mark("bac"); return "timer"; }
    if (t.phase === "betting" && now >= t.closesAt) {
      let shoe = this.d.bacShoe || "";
      if (shoe.length < 80) shoe = G.newShoe();
      const coup = G.dealCoup(shoe), r = coup.res;
      let hadBets = false;
      for (const [uid, bd] of Object.entries(this.d.bacBets)) {
        delete this.d.bacBets[uid];
        if (bd.round !== t.round || G.sum(bd.bets) === 0) continue;
        const p = this.d.players[uid];
        if (!p) continue;
        hadBets = true;
        const b = bd.bets, stake = G.sum(b), ret = G.payout(b, r), d = ret - stake;
        const st = p.st || freshStats();
        st.n++; st.wag += stake; st.prof += d; if (d > 0) st.w++; else if (d < 0) st.l++; else st.p++;
        A.checkResult(p, d, p.chips === 0, now);
        if (r.pp && b.ppair > 0 || r.bp && b.bpair > 0) A.unlock(p, "pair", now);
        if (r.pp && r.bp && b.ppair > 0 && b.bpair > 0) A.unlock(p, "dpair", now);
        p.ax = p.ax || {};
        if (r.pp && b.ppair > 0 || r.bp && b.bpair > 0) { p.ax.pair = (p.ax.pair || 0) + 1; if (p.ax.pair >= 10) A.unlock(p, "pair10", now); }
        if (r.w === "T" && b.tie > 0) {
          A.unlock(p, "tie", now);
          p.ax.tie = (p.ax.tie || 0) + 1; if (p.ax.tie >= 5) A.unlock(p, "tie5", now);
          if (p.ax.tieRound === t.round - 1) A.unlock(p, "tie2", now);
          p.ax.tieRound = t.round;
          if (b.tie >= 1e8) A.unlock(p, "bigtie", now);
        }
        if (d > 0 && t.round % 1000 === 777) A.unlock(p, "lucky777", now);
        const winCards = r.w === "P" ? coup.P : r.w === "B" ? coup.B : null, winBet = r.w === "P" ? b.player : r.w === "B" ? b.banker : 0;
        if (winCards && winCards.length === 2 && G.tot(winCards) === 9 && winBet > 0) A.unlock(p, "nat", now);
        const sk = A.streak(p, "b", d);
        if (sk >= 5) A.unlock(p, "streak5", now);
        if (sk >= 10) A.unlock(p, "streak10", now);
        if (sk <= -10) A.unlock(p, "lose10", now);
        Object.assign(p, {
          chips: Math.min(p.chips + ret, G.MAX_CHIPS), lastRound: t.round, lastDelta: d, lastRet: ret, lastBets: b, st,
          hist: [{ r: t.round, stake, d, w: r.w }, ...(p.hist || [])].slice(0, 12),
          curve: [...(p.curve || []), st.prof].slice(-300),
        });
        this.mark("p:" + uid);
      }
      this.d.bacShoe = coup.shoe;
      Object.assign(t, {
        phase: "result", P: coup.P, B: coup.B, res: r, dealId: (t.dealId || 0) + 1, dealtAt: now, hadBets, shoeLeft: coup.shoe.length / 2,
        road: [...(t.road || []), { r: t.round, w: r.w, pp: r.pp, bp: r.bp }].slice(-120),
      });
      this.mark("bac", "bacBets", "bacShoe");
      return "dealt";
    }
    if (t.phase === "result" && now >= (t.dealtAt || 0) + G.animMs(t.P || [], t.B || []) + G.HOLD_MS) {
      const idle = t.hadBets ? 0 : (t.idle || 0) + 1, paused = idle >= G.IDLE_LIMIT;
      Object.assign(t, { round: (t.round || 1) + 1, P: [], B: [], res: null, idle, phase: paused ? "paused" : "betting", closesAt: paused ? 0 : now + G.BET_MS });
      this.mark("bac");
      return "advanced";
    }
    return null;
  }
  bacDue() {
    const t = this.d.bac;
    if (t.phase === "betting") return t.closesAt || 0;
    if (t.phase === "result") return (t.dealtAt || 0) + G.animMs(t.P || [], t.B || []) + G.HOLD_MS;
    return null;
  }

  /* ---------------- blackjack ---------------- */
  bjOpen(now) { const t = this.d.bj; return t.phase === "paused" || (t.phase === "betting" && (!t.closesAt || now < t.closesAt)); }
  bjDraw() { const s = this.d.bjShoe, c = s.cards.slice(-2); s.cards = s.cards.slice(0, -2); return c; }
  bjBet(uid, raw, round, now) {
    let amount;
    try { amount = B.cleanBet(raw); } catch (e) { fail(e === "too-small" ? `ベットは ${BJ.MIN_BET} から` : "ベット額がおかしいよ"); }
    const p = this.player(uid), t = this.d.bj;
    if (!this.bjOpen(now)) fail("ベット締切。次のゲームを待ってね");
    if (round !== t.round) fail("ゲームが進んだので、もう一度置いてね");
    const bd = this.d.bjBets[uid];
    const cur = bd && bd.round === t.round ? bd.amount : 0;
    const others = Object.entries(this.d.bjBets).filter(([id, b]) => id !== uid && b.round === t.round && b.amount > 0).length;
    if (amount > 0 && !cur && others >= BJ.MAX_HANDS) fail(`満席（${BJ.MAX_HANDS}人まで）。次のゲームを待ってね`);
    const delta = amount - cur;
    if (delta > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= delta;
    if (amount > 0) this.d.bjBets[uid] = { round: t.round, amount, at: cur ? bd.at : now };
    else delete this.d.bjBets[uid];
    if (t.phase === "paused" && amount > 0) { t.phase = "betting"; t.closesAt = now + BJ.BET_MS; this.mark("bj"); }
    this.mark("p:" + uid, "bjBets");
  }
  bjFinish(now) {
    const t = this.d.bj, s = this.d.bjShoe;
    let cards = [t.dealer[0], s.hole];
    if (t.hands.some((h) => h.status === "stand") && !B.isBlackjack(cards)) cards = B.dealerDraws(cards, () => this.bjDraw());
    const start = Math.max(now, t.animUntil || 0);
    Object.assign(t, { dealer: cards, holeHidden: false, animUntil: start + BJ.CARD_MS * (cards.length - 1) + 400, phase: "result", turn: -1, turnEndsAt: 0, seq: t.seq + 1 });
    s.hole = null;
    const dt = B.total(cards).total;
    for (const h of t.hands) {
      const { ret, out } = B.settle(h, cards);
      h.out = out; h.d = ret - h.bet;
      const p = this.d.players[h.uid];
      if (!p) continue;
      const st = p.bjst || freshStats();
      st.n++; st.wag += h.bet; st.prof += h.d; if (h.d > 0) st.w++; else if (h.d < 0) st.l++; else st.p++;
      A.checkResult(p, h.d, p.chips === 0, now);
      if (h.status === "bj") A.unlock(p, "bjbj", now);
      if (h.doubled && h.d > 0) A.unlock(p, "bjdbl", now);
      if (h.cards.length >= 5 && B.total(h.cards).total === 21) A.unlock(p, "bj5", now);
      const js = A.streak(p, "j", h.d);
      if (js >= 5) A.unlock(p, "bjstreak5", now);
      if (js >= 10) A.unlock(p, "bjstreak10", now);
      const pt = B.total(h.cards).total, dbj = B.isBlackjack(cards);
      if (h.cards.length >= 3 && pt === 21) A.unlock(p, "bj21", now);
      if (dt > 21 && h.d > 0) A.unlock(p, "dbust", now);
      if (h.status === "bj" && dbj) A.unlock(p, "bjpush", now);
      if (h.doubled && h.d < 0) A.unlock(p, "dblfail", now);
      if (h.status === "bust") { p.ax.bust = (p.ax.bust || 0) + 1; if (p.ax.bust >= 20) A.unlock(p, "bust20", now); }
      Object.assign(p, {
        chips: Math.min(p.chips + ret, G.MAX_CHIPS), bjLast: { round: t.round, d: h.d, ret, bet: h.bet }, bjst: st,
        bjhist: [{ r: t.round, bet: h.bet, d: h.d, out }, ...(p.bjhist || [])].slice(0, 12),
        bjcurve: [...(p.bjcurve || []), st.prof].slice(-300),
      });
      this.mark("p:" + h.uid);
    }
    t.history = [...(t.history || []), { r: t.round, d: dt > 21 ? "BUST" : B.isBlackjack(cards) ? "BJ" : dt }].slice(-30);
  }
  bjNext(now) {
    const t = this.d.bj;
    for (let i = t.turn + 1; i < t.hands.length; i++) {
      if (t.hands[i].status === "playing") { t.turn = i; t.turnEndsAt = Math.max(now, t.animUntil || 0) + BJ.TURN_MS; return; }
    }
    this.bjFinish(now);
  }
  bjAct(uid, action, round, turn, now) {
    if (!["hit", "stand", "double"].includes(action)) fail("その操作はできないよ");
    const t = this.d.bj;
    if (t.phase !== "playing") fail("今は操作できないよ");
    if (round !== t.round || turn !== t.turn) fail("もう順番が進んでるよ");
    const h = t.hands[t.turn];
    if (!h || h.uid !== uid || h.status !== "playing") fail("あなたの番じゃないよ");
    if (now > t.turnEndsAt + BJ.ACT_GRACE_MS) fail("時間切れでスタンドになったよ");
    let next = false;
    if (action === "stand") { h.status = "stand"; next = true; }
    else {
      if (action === "double") {
        if (h.cards.length !== 2 || h.doubled) fail("ダブルは最初の2枚のときだけ");
        const p = this.player(uid);
        if (p.chips < h.bet) fail("ダブルするにはチップが足りない");
        p.chips -= h.bet; h.bet *= 2; h.doubled = true;
        this.mark("p:" + uid);
      }
      h.cards.push(this.bjDraw());
      t.animUntil = Math.max(now, t.animUntil || 0) + BJ.CARD_MS;
      const v = B.total(h.cards).total;
      if (v > 21) { h.status = "bust"; next = true; }
      else if (v === 21 || action === "double") { h.status = "stand"; next = true; }
      else t.turnEndsAt = t.animUntil + BJ.TURN_MS;
    }
    t.seq++;
    if (next) this.bjNext(now);
    t.shoeLeft = this.d.bjShoe.cards.length / 2;
    this.mark("bj", "bjShoe");
    return action;
  }
  bjStep(now) {
    const t = this.d.bj;
    if (t.phase === "betting" && !t.closesAt) { t.closesAt = now + BJ.BET_MS; this.mark("bj"); return "timer"; }
    if (t.phase === "betting" && now >= t.closesAt) {
      const all = Object.entries(this.d.bjBets).map(([uid, b]) => ({ uid, ...b })).filter((b) => b.round === t.round && b.amount > 0 && this.d.players[b.uid]).sort((a, b) => a.at - b.at);
      const bets = all.slice(0, BJ.MAX_HANDS);
      for (const b of all.slice(BJ.MAX_HANDS)) { this.d.players[b.uid].chips += b.amount; this.mark("p:" + b.uid); }
      this.d.bjBets = {};
      this.mark("bjBets");
      if (!bets.length) { t.phase = "paused"; t.closesAt = 0; this.mark("bj"); return "paused"; }
      const s = this.d.bjShoe;
      if (s.cards.length / 2 < BJ.RESHUFFLE_BELOW) s.cards = B.newShoe();
      t.hands = bets.map((b) => ({ uid: b.uid, bet: b.amount, cards: [], doubled: false, status: "playing", out: null, d: null }));
      t.hands.forEach((h) => h.cards.push(this.bjDraw()));
      const up = this.bjDraw();
      t.hands.forEach((h) => h.cards.push(this.bjDraw()));
      s.hole = this.bjDraw();
      t.hands.forEach((h) => { if (B.isBlackjack(h.cards)) h.status = "bj"; });
      Object.assign(t, { dealer: [up], holeHidden: true, phase: "playing", turn: -1, seq: (t.seq || 0) + 1, dealtAt: now, animUntil: now + BJ.CARD_MS * (t.hands.length * 2 + 2) + 400 });
      if (B.isBlackjack([up, s.hole])) this.bjFinish(t.animUntil); else this.bjNext(now);
      t.shoeLeft = s.cards.length / 2;
      this.mark("bj", "bjShoe");
      return "dealt";
    }
    if (t.phase === "playing" && now > t.turnEndsAt + BJ.ACT_GRACE_MS) {
      t.hands[t.turn].status = "stand"; t.seq++;
      this.bjNext(now);
      t.shoeLeft = this.d.bjShoe.cards.length / 2;
      this.mark("bj", "bjShoe");
      return "timeout";
    }
    if (t.phase === "result" && now >= (t.animUntil || 0) + BJ.HOLD_MS) {
      Object.assign(t, { round: t.round + 1, phase: "betting", closesAt: now + BJ.BET_MS, hands: [], dealer: [], turn: -1, turnEndsAt: 0, seq: t.seq + 1 });
      this.mark("bj");
      return "advanced";
    }
    return null;
  }
  bjDue() {
    const t = this.d.bj;
    if (t.phase === "betting") return t.closesAt || 0;
    if (t.phase === "playing") return t.turnEndsAt + BJ.ACT_GRACE_MS + 1;
    if (t.phase === "result") return (t.animUntil || 0) + BJ.HOLD_MS;
    return null;
  }

  /* ---------------- clock ---------------- */
  /** Run every transition that is due. Returns the list of things that happened. */
  step(now) {
    const did = [];
    for (let i = 0; i < 6; i++) {
      const a = this.bacStep(now), b = this.bjStep(now), c = this.rcStep(now), e = this.spStep(now), f = this.pkStep(now), g = this.crStep(now), k = this.ccStep(now), q = this.dlStep(now);
      if (a) did.push("bac:" + a);
      if (b) did.push("bj:" + b);
      if (c) did.push("rc:" + c);
      if (e) did.push("sp:" + e);
      if (f) did.push("pk:" + f);
      if (g) did.push("cr:" + g);
      if (k) did.push("cc:" + k);
      if (q) did.push("dl:" + q);
      if (!a && !b && !c && !e && !f && !g && !k && !q) break;
    }
    return did;
  }
  nextDue() {
    const ts = [this.bacDue(), this.bjDue(), this.rcDue(), this.spDue(), this.pkDue(), this.crDue(), this.ccDue(), this.dlDue()].filter((x) => x !== null);
    return ts.length ? Math.min(...ts) : null;
  }

  /* ---------------- migration from Firestore ---------------- */
  /** players: {uid: firestore player doc}, held: {uid: chips still held in open Firestore bets}. */
  importPlayers(players, held) {
    if (this.d.meta.imported) fail("引き継ぎはもう終わってるよ");
    for (const [uid, src] of Object.entries(players)) {
      if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) continue;
      const cur = this.d.players[uid];
      const num = (v) => (isInt(v) ? v : 0);
      const p = {
        name: typeof src.name === "string" ? src.name.slice(0, 12) : "?", color: typeof src.color === "string" ? src.color : COLORS[0],
        chips: Math.max(0, num(src.chips)) + Math.max(0, num(held[uid] || 0)), dep: Math.max(0, num(src.dep)), seated: !!src.seated,
        joinedAt: num(src.joinedAt), lastRound: 0, lastDelta: 0, lastRet: 0, lastBets: null,
        hist: [], st: src.st || freshStats(), curve: Array.isArray(src.curve) ? src.curve.slice(-300) : [],
        bjst: src.bjst || freshStats(), bjcurve: Array.isArray(src.bjcurve) ? src.bjcurve.slice(-300) : [], bjhist: [],
      };
      // Someone who already joined the new table keeps what they did here on top of their old balance.
      if (cur) { p.chips += cur.chips - G.START; p.dep += cur.dep || 0; p.seated = cur.seated; }
      this.d.players[uid] = p;
      this.mark("p:" + uid);
    }
    this.d.meta.imported = true;
    this.mark("meta");
    return Object.keys(players).length;
  }

  /* ---------------- admin page (only uids in ADMIN_UIDS reach this) ---------------- */
  admin(by, m, now) {
    const op = m.op;
    if (op === "log") return { log: this.d.meta.adminLog || [] };
    const p = this.d.players[m.uid];
    if (!p) fail("そのプレイヤーはいないよ");
    const int = (v, lo, hi) => { if (!isInt(v) || v < lo || v > hi) fail("数字がおかしいよ"); return v; };
    const before = { chips: p.chips, dep: p.dep || 0, name: p.name, note: p.note || "" };
    let what;
    if (op === "add") {
      const n = int(m.amount, -G.MAX_CHIPS, G.MAX_CHIPS);
      if (!n) fail("0以外を入れてね");
      p.chips = Math.max(0, Math.min(p.chips + n, G.MAX_CHIPS));
      if (m.asDebt && n > 0) p.dep = (p.dep || 0) + n;
      what = `${n > 0 ? "+" : ""}${n.toLocaleString("ja-JP")}${m.asDebt && n > 0 ? "（借金）" : ""}`;
    } else if (op === "setChips") { p.chips = int(m.amount, 0, G.MAX_CHIPS); what = `残高を ${p.chips.toLocaleString("ja-JP")} に`; }
    else if (op === "setDebt") { p.dep = int(m.amount, 0, G.MAX_CHIPS); what = `借金を ${p.dep.toLocaleString("ja-JP")} に`; }
    else if (op === "setNet") {
      const n = int(m.amount, -G.MAX_CHIPS, G.MAX_CHIPS), chips = n + G.START + (p.dep || 0) - (p.bank || 0);
      if (chips >= 0) p.chips = Math.min(chips, G.MAX_CHIPS); else { p.chips = 0; p.dep = (p.dep || 0) - chips; }
      what = `収支を ${n.toLocaleString("ja-JP")} に`;
    } else if (op === "note") {
      if (typeof m.text !== "string") fail("ひとことがおかしいよ");
      const t = m.text.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, 30);
      if (t) p.note = t; else delete p.note;
      what = t ? `ひとこと「${t}」` : "ひとことを消す";
    } else if (op === "rename") {
      let name;
      try { name = G.cleanName(m.name); } catch { fail("名前は1〜12文字で入れてね"); }
      if (this.nameTaken(name, m.uid)) fail("その名前はもう使われてるよ");
      p.name = name; what = `名前を「${name}」に`;
    } else fail("その操作はないよ");
    const log = this.d.meta.adminLog || [];
    this.d.meta.adminLog = [{ at: now, by: (this.d.players[by] || {}).name || "運営", target: before.name, op, what }, ...log].slice(0, 60);
    this.mark("p:" + m.uid, "meta");
    return { before, after: { chips: p.chips, dep: p.dep || 0, name: p.name, note: p.note || "" } };
  }

  /* ---------------- owner grants (see grants.js) ---------------- */
  applyGrants(list, now) {
    const meta = this.d.meta, done = (meta.grants = meta.grants || {});
    let changed = false;
    for (const g of list) {
      if (done[g.id] && done[g.id].startsWith("ok")) continue;
      const setTo = g.setChips, setNet = g.setNet;
      if (setNet !== undefined ? !isInt(setNet) : setTo !== undefined ? !isInt(setTo) || setTo < 0 || setTo > G.MAX_CHIPS : !isInt(g.amount) || g.amount < 1) { done[g.id] = "bad-amount"; changed = true; continue; }
      let hits = Object.entries(this.d.players).filter(([, p]) => p.name === g.name);
      if (!hits.length) hits = Object.entries(this.d.players).filter(([, p]) => String(p.name).toLowerCase() === String(g.name).toLowerCase());
      if (hits.length !== 1) { const why = hits.length ? "ambiguous" : "not-found"; if (done[g.id] !== why) { done[g.id] = why; changed = true; } continue; }
      const [uid, p] = hits[0];
      if (setNet !== undefined) {
        // Make the ranking's 収支 (chips - debt - starting chips) exactly setNet; add debt if chips alone can't get there.
        const chips = setNet + G.START + (p.dep || 0) - (p.bank || 0);
        if (chips >= 0) p.chips = Math.min(chips, G.MAX_CHIPS); else { p.chips = 0; p.dep = (p.dep || 0) - chips; }
      } else if (setTo !== undefined) p.chips = setTo; // set the balance to an exact number (debt untouched)
      else { add(p, g.amount); if (g.asDebt) p.dep = (p.dep || 0) + g.amount; }
      if (typeof g.note === "string") { if (g.note) p.note = g.note.slice(0, 30); else delete p.note; }
      done[g.id] = "ok:" + now;
      this.mark("p:" + uid);
      changed = true;
    }
    if (changed) this.mark("meta");
    return done;
  }

  /* ---------------- horse racing ---------------- */
  rcOpen(now) { const r = this.d.rc; return !!r.card && (r.phase === "paused" || (r.phase === "betting" && now < r.closesAt)); }
  rcSetBets(uid, raw, round, now) {
    let want;
    try { want = R.cleanBets(raw); } catch (e) { fail(e === "too-small" ? `1点 ${R.RC.MIN_BET} から` : "馬券がおかしいよ"); }
    const p = this.player(uid), r = this.d.rc;
    if (!this.rcOpen(now)) fail("締切。次のレースを待ってね");
    if (round !== r.round) fail("レースが進んだので、もう一度買ってね");
    const cur = this.d.rcBets[uid] && this.d.rcBets[uid].round === r.round ? this.d.rcBets[uid].bets : {};
    const delta = R.sumBets(want) - R.sumBets(cur);
    if (delta > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= delta;
    if (R.sumBets(want) > 0) this.d.rcBets[uid] = { round: r.round, bets: want, total: R.sumBets(want), at: now };
    else delete this.d.rcBets[uid];
    if (r.phase === "paused" && R.sumBets(want) > 0) { r.phase = "betting"; r.closesAt = now + R.RC.BET_MS; r.idle = 0; this.mark("rc"); }
    this.mark("p:" + uid, "rcBets");
  }
  rcStep(now) {
    const r = this.d.rc || (this.d.rc = freshRc());
    if (!r.card) { r.card = R.newRace(r.round, now); this.mark("rc"); return "card"; }
    if (r.phase === "betting" && now >= r.closesAt) {
      const sim = R.simulate(r.card.horses);
      const unit = R.RC.WIN_MS / sim.fin[sim.order[0]];
      const startAt = now + 2500;
      Object.assign(r, {
        phase: "racing", startAt, unit,
        endAt: startAt + Math.ceil(Math.max(...sim.fin) * unit) + 1200,
        script: { pos: sim.pos.map((a) => a.map((x) => Math.round(x * 10000) / 10000)), fin: sim.fin.map((x) => Math.round(x * 1000) / 1000) },
        order: sim.order, hadBets: Object.values(this.d.rcBets).some((b) => b.round === r.round && b.total > 0),
      });
      this.mark("rc");
      return "start";
    }
    if (r.phase === "racing" && now >= r.endAt) {
      const order = r.order, horses = r.card.horses;
      for (const [uid, bd] of Object.entries(this.d.rcBets)) {
        delete this.d.rcBets[uid];
        const p = this.d.players[uid];
        if (!p || bd.round !== r.round || !bd.total) continue;
        const ret = R.payout(bd.bets, horses, order), d = ret - bd.total;
        const st = p.rcst || freshStats();
        st.n++; st.wag += bd.total; st.prof += d; if (d > 0) st.w++; else if (d < 0) st.l++; else st.p++;
        Object.assign(p, {
          chips: Math.min(p.chips + ret, G.MAX_CHIPS), rcst: st, rcLast: { round: r.round, d, ret, stake: bd.total },
          rccurve: [...(p.rccurve || []), st.prof].slice(-300),
          rchist: [{ r: r.round, stake: bd.total, d, win: order[0] + 1 }, ...(p.rchist || [])].slice(0, 12),
        });
        A.checkResult(p, d, false, now);
        A.unlock(p, "rc1", now);
        if (st.n >= 100) A.unlock(p, "rc100", now);
        const w = horses[order[0]];
        if (bd.bets["w" + w.n] && w.pop === 1) A.unlock(p, "rcfav", now);
        if (bd.bets["w" + w.n] && w.odds >= 20) A.unlock(p, "rclong", now);
        if (horses.every((h) => bd.bets["w" + h.n])) A.unlock(p, "rcall", now);
        this.mark("p:" + uid);
      }
      r.res = { order: order.map((i) => i + 1) };
      r.history = [...(r.history || []), { r: r.round, top: order.slice(0, 3).map((i) => i + 1), name: horses[order[0]].name, odds: horses[order[0]].odds }].slice(-20);
      Object.assign(r, { phase: "result", holdUntil: now + R.RC.HOLD_MS });
      this.mark("rc", "rcBets");
      return "finish";
    }
    if (r.phase === "result" && now >= r.holdUntil) {
      const idle = r.hadBets ? 0 : (r.idle || 0) + 1, paused = idle >= R.RC.IDLE_LIMIT;
      const round = (r.round || 1) + 1;
      Object.assign(r, { round, card: R.newRace(round, now), script: null, order: null, res: null, startAt: 0, endAt: 0, idle, phase: paused ? "paused" : "betting", closesAt: paused ? 0 : now + R.RC.BET_MS });
      this.mark("rc");
      return "next";
    }
    return null;
  }
  rcDue() {
    const r = this.d.rc;
    if (!r || !r.card) return 0;
    if (r.phase === "betting") return r.closesAt;
    if (r.phase === "racing") return r.endAt;
    if (r.phase === "result") return r.holdUntil;
    return null;
  }

  /* ---------------- virtual football ---------------- */
  spOpen(now) { const s = this.d.sp; return !!s.match && (s.phase === "paused" || (s.phase === "betting" && now < s.closesAt)); }
  spSetBets(uid, raw, round, now) {
    let want;
    try { want = S.cleanBets(raw); } catch (e) { fail(e === "too-small" ? `1点 ${S.SP.MIN_BET} から` : "ベットがおかしいよ"); }
    const p = this.player(uid), s = this.d.sp;
    if (!this.spOpen(now)) fail("締切。次の試合を待ってね");
    if (round !== s.round) fail("試合が進んだので、もう一度賭けてね");
    const cur = this.d.spBets[uid] && this.d.spBets[uid].round === s.round ? this.d.spBets[uid].bets : {};
    const delta = S.sumBets(want) - S.sumBets(cur);
    if (delta > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= delta;
    if (S.sumBets(want) > 0) this.d.spBets[uid] = { round: s.round, bets: want, total: S.sumBets(want), at: now };
    else delete this.d.spBets[uid];
    if (s.phase === "paused" && S.sumBets(want) > 0) { s.phase = "betting"; s.closesAt = now + S.SP.BET_MS; s.idle = 0; this.mark("sp"); }
    this.mark("p:" + uid, "spBets");
  }
  spStep(now) {
    const s = this.d.sp || (this.d.sp = freshSp());
    if (!s.match) { s.match = S.newMatch(s.round, now); this.mark("sp"); return "card"; }
    if (s.phase === "betting" && now >= s.closesAt) {
      const g = S.play(s.match);
      Object.assign(s, { phase: "playing", startAt: now + 2000, endAt: now + 2000 + S.SP.PLAY_MS, ev: g.ev, score: g.score,
        hadBets: Object.values(this.d.spBets).some((b) => b.round === s.round && b.total > 0) });
      this.mark("sp");
      return "kickoff";
    }
    if (s.phase === "playing" && now >= s.endAt) {
      const odds = s.match.odds, win = S.winners(s.score);
      for (const [uid, bd] of Object.entries(this.d.spBets)) {
        delete this.d.spBets[uid];
        const p = this.d.players[uid];
        if (!p || bd.round !== s.round || !bd.total) continue;
        const ret = S.payout(bd.bets, odds, s.score), d = ret - bd.total;
        const st = p.spst || freshStats();
        st.n++; st.wag += bd.total; st.prof += d; if (d > 0) st.w++; else if (d < 0) st.l++; else st.p++;
        Object.assign(p, { chips: Math.min(p.chips + ret, G.MAX_CHIPS), spst: st, spLast: { round: s.round, d, ret, stake: bd.total },
          spcurve: [...(p.spcurve || []), st.prof].slice(-300) });
        A.checkResult(p, d, false, now);
        A.unlock(p, "sp1", now);
        if (st.n >= 100) A.unlock(p, "sp100", now);
        if (bd.bets.d && win.has("d")) A.unlock(p, "spdraw", now);
        const res = win.has("h") ? "h" : win.has("a") ? "a" : "d";
        if (bd.bets[res] && odds[res] >= 5) A.unlock(p, "spupset", now);
        if (s.score[0] + s.score[1] >= 7 && bd.bets.o) A.unlock(p, "spgoals", now);
        this.mark("p:" + uid);
      }
      s.history = [...(s.history || []), { r: s.round, home: s.match.home.name, away: s.match.away.name, score: s.score }].slice(-20);
      Object.assign(s, { phase: "result", holdUntil: now + S.SP.HOLD_MS });
      this.mark("sp", "spBets");
      return "fulltime";
    }
    if (s.phase === "result" && now >= s.holdUntil) {
      const idle = s.hadBets ? 0 : (s.idle || 0) + 1, paused = idle >= S.SP.IDLE_LIMIT, round = (s.round || 1) + 1;
      Object.assign(s, { round, match: S.newMatch(round, now), ev: null, score: null, startAt: 0, endAt: 0, idle, phase: paused ? "paused" : "betting", closesAt: paused ? 0 : now + S.SP.BET_MS });
      this.mark("sp");
      return "next";
    }
    return null;
  }
  spDue() {
    const s = this.d.sp;
    if (!s || !s.match) return 0;
    if (s.phase === "betting") return s.closesAt;
    if (s.phase === "playing") return s.endAt;
    if (s.phase === "result") return s.holdUntil;
    return null;
  }

  /* ---------------- poker (Texas Hold'em, players against each other) ---------------- */
  pkT() { return this.d.pk || (this.d.pk = freshPk()); }
  pkBlinds() { const t = this.pkT(); return t.stake === null ? null : P.PK.STAKES[t.stake]; }
  pkSeatOf(uid) { return this.pkT().seats.indexOf(uid); }
  pkInHand(uid) { const h = this.pkT().hand; return !!h && h.phase !== "done" && h.phase !== "showdown" && h.players.includes(uid) && !h.folded[uid]; }
  pkSit(uid, seat, buyin, stake, now) {
    const p = this.player(uid), t = this.pkT();
    if (!isInt(seat) || seat < 0 || seat >= P.PK.SEATS) fail("席がおかしいよ");
    if (t.seats[seat]) fail("その席はもう埋まってるよ");
    if (this.pkSeatOf(uid) >= 0) fail("もう座ってるよ");
    if (t.seats.every((s) => !s)) {
      if (!isInt(stake) || stake < 0 || stake >= P.PK.STAKES.length) fail("レートを選んでね");
      t.stake = stake;
    }
    const [, bb] = this.pkBlinds();
    if (!isInt(buyin) || buyin < bb * P.PK.MIN_BB || buyin > bb * P.PK.MAX_BB) fail(`持ち込みは ${(bb * P.PK.MIN_BB).toLocaleString("ja-JP")}〜${(bb * P.PK.MAX_BB).toLocaleString("ja-JP")}`);
    if (buyin > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= buyin;
    t.seats[seat] = uid; t.stacks[uid] = buyin; delete t.away[uid]; delete t.leaving[uid];
    this.pkMaybeStart(now);
    this.mark("p:" + uid, "pk");
  }
  pkTopUp(uid, amount) {
    const p = this.player(uid), t = this.pkT();
    if (this.pkSeatOf(uid) < 0) fail("座ってないよ");
    if (this.pkInHand(uid)) fail("このハンドが終わってから足してね");
    const [, bb] = this.pkBlinds();
    if (!isInt(amount) || amount < 1) fail("金額を入れてね");
    if ((t.stacks[uid] || 0) + amount > bb * P.PK.MAX_BB) fail(`テーブルに持てるのは ${(bb * P.PK.MAX_BB).toLocaleString("ja-JP")} まで`);
    if (amount > p.chips) fail("チップが足りない");
    p.chips -= amount; t.stacks[uid] = (t.stacks[uid] || 0) + amount;
    this.pkMaybeStart(Date.now());
    this.mark("p:" + uid, "pk");
  }
  pkLeave(uid, now) {
    const t = this.pkT(), seat = this.pkSeatOf(uid);
    if (seat < 0) fail("座ってないよ");
    const h = t.hand;
    if (h && h.players.includes(uid) && h.phase !== "done" && h.phase !== "showdown") {
      if (!h.folded[uid]) { h.folded[uid] = true; h.log = [...h.log, { u: uid, a: "fold" }].slice(-8); if (h.toAct === uid) this.pkAdvance(now); else this.pkAdvance(now, true); }
      t.leaving[uid] = true; // stack goes back when the hand ends
    } else this.pkStandUp(uid);
    this.mark("pk");
  }
  pkStandUp(uid) {
    const t = this.pkT(), seat = this.pkSeatOf(uid), p = this.d.players[uid];
    if (seat >= 0) t.seats[seat] = null;
    if (p) { p.chips = Math.min(p.chips + (t.stacks[uid] || 0), G.MAX_CHIPS); this.mark("p:" + uid); }
    delete t.stacks[uid]; delete t.away[uid]; delete t.leaving[uid];
    if (t.seats.every((s) => !s)) { t.stake = null; t.nextHandAt = 0; }
  }
  pkBack(uid, now) { const t = this.pkT(); delete t.away[uid]; this.pkMaybeStart(now); this.mark("pk"); }
  pkEligible() { const t = this.pkT(); return t.seats.map((u, i) => [u, i]).filter(([u]) => u && (t.stacks[u] || 0) > 0 && !t.away[u] && !t.leaving[u]); }
  pkMaybeStart(now) { const t = this.pkT(); if (!t.hand && !t.nextHandAt && this.pkEligible().length >= 2) t.nextHandAt = now + P.PK.START_MS; }

  pkStartHand(now) {
    const t = this.pkT(), elig = this.pkEligible();
    t.nextHandAt = 0;
    if (elig.length < 2) return false;
    const [sbAmt, bbAmt] = this.pkBlinds();
    const seatsIn = elig.map(([, i]) => i);
    const after = (i) => { for (let k = 1; k <= P.PK.SEATS; k++) { const j = (i + k) % P.PK.SEATS; if (seatsIn.includes(j)) return j; } return i; };
    const button = after(t.button >= 0 ? t.button : P.PK.SEATS - 1);
    t.button = button;
    const heads = seatsIn.length === 2, sb = heads ? button : after(button), bb = after(sb);
    const order = []; for (let k = 1, j = button; k <= seatsIn.length; k++) { j = after(j); order.push(t.seats[j]); } // from the left of the button
    const deck = P.newDeck(), hole = {};
    for (const u of order) hole[u] = [deck.pop(), deck.pop()];
    t.handSeq = (t.handSeq || 0) + 1;
    const h = t.hand = { id: t.handSeq, phase: "preflop", button, sbSeat: sb, bbSeat: bb, players: order, board: [], bets: {}, contrib: {}, folded: {}, allin: {}, acted: {},
      curBet: 0, minRaise: bbAmt, toAct: null, turnEndsAt: 0, shown: {}, results: null, log: [], endsAt: 0, start: Object.fromEntries(order.map((u) => [u, t.stacks[u]])) };
    this.d.pkDeck = { deck, hole };
    this.mark("pkDeck");
    const post = (u, amt) => { const a = Math.min(amt, t.stacks[u]); t.stacks[u] -= a; h.bets[u] = (h.bets[u] || 0) + a; h.contrib[u] = (h.contrib[u] || 0) + a; if (!t.stacks[u]) h.allin[u] = true; };
    post(t.seats[sb], sbAmt); post(t.seats[bb], bbAmt);
    h.curBet = Math.max(...Object.values(h.bets));
    h.log = [{ u: t.seats[sb], a: "sb", n: h.bets[t.seats[sb]] }, { u: t.seats[bb], a: "bb", n: h.bets[t.seats[bb]] }];
    // First to act preflop: left of the big blind (the button/small blind when heads-up).
    const firstSeat = heads ? sb : after(bb);
    h.toAct = this.pkNextToAct(h, t.seats[firstSeat], true);
    if (!h.toAct) this.pkRunOut(now); else h.turnEndsAt = now + P.PK.TURN_MS;
    this.mark("pk");
    return true;
  }
  /** Next player who still has to act, starting at uid (inclusive when incl). */
  pkNextToAct(h, fromUid, incl) {
    const t = this.pkT(), n = h.players.length, start = h.players.indexOf(fromUid);
    for (let k = incl ? 0 : 1; k <= n; k++) {
      const u = h.players[(start + k + n) % n];
      if (h.folded[u] || h.allin[u]) continue;
      if (!h.acted[u] || (h.bets[u] || 0) < h.curBet) return u;
    }
    void t; return null;
  }
  pkAct(uid, act, amount, now) {
    const t = this.pkT(), h = t.hand;
    if (!h || h.phase === "done" || h.phase === "showdown") fail("今はハンド中じゃないよ");
    if (h.toAct !== uid) fail("まだあなたの番じゃないよ");
    const stack = t.stacks[uid] || 0, bet = h.bets[uid] || 0, owe = h.curBet - bet;
    const [, bb] = this.pkBlinds();
    const move = (a) => { t.stacks[uid] -= a; h.bets[uid] = bet + a; h.contrib[uid] = (h.contrib[uid] || 0) + a; if (!t.stacks[uid]) h.allin[uid] = true; };
    let rec;
    if (act === "fold") { h.folded[uid] = true; rec = { u: uid, a: "fold" }; }
    else if (act === "check") { if (owe > 0) fail("チェックできないよ（コールかフォールド）"); rec = { u: uid, a: "check" }; }
    else if (act === "call") { if (owe <= 0) fail("コールするものがないよ"); const a = Math.min(owe, stack); move(a); rec = { u: uid, a: h.allin[uid] ? "allin" : "call", n: h.bets[uid] }; }
    else if (act === "raise" || act === "allin") {
      const to = act === "allin" ? bet + stack : amount;
      if (!isInt(to) || to <= h.curBet) { if (act === "allin" && stack > 0) { move(stack); rec = { u: uid, a: "allin", n: h.bets[uid] }; } else fail("レイズ額がおかしいよ"); }
      else {
        if (to > bet + stack) fail("スタックが足りないよ");
        const wasOpen = h.curBet === 0;
        const inc = to - h.curBet, minTo = h.curBet + Math.max(h.minRaise, bb);
        if (to < minTo && to < bet + stack) fail(`最低 ${minTo.toLocaleString("ja-JP")} まで上げてね`);
        move(to - bet);
        if (inc >= h.minRaise) { h.minRaise = inc; h.acted = {}; }
        h.curBet = to;
        rec = { u: uid, a: h.allin[uid] ? "allin" : wasOpen ? "bet" : "raise", n: to };
      }
    } else fail("その操作はないよ");
    h.acted[uid] = true;
    delete t.away[uid];
    h.log = [...h.log, rec].slice(-8);
    this.pkAdvance(now);
    this.mark("pk");
  }
  /** After an action (or a fold out of turn): move to the next player, street, or the end of the hand. */
  pkAdvance(now, outOfTurn) {
    const t = this.pkT(), h = t.hand;
    const live = h.players.filter((u) => !h.folded[u]);
    if (live.length === 1) return this.pkFinish(now, live);
    if (outOfTurn && h.toAct && !h.folded[h.toAct]) return; // the player whose turn it is still has to act
    const next = this.pkNextToAct(h, h.toAct || h.players[0], false);
    if (next) { h.toAct = next; h.turnEndsAt = now + P.PK.TURN_MS; return; }
    this.pkNextStreet(now);
  }
  pkNextStreet(now) {
    const t = this.pkT(), h = t.hand, dk = this.d.pkDeck;
    const canAct = h.players.filter((u) => !h.folded[u] && !h.allin[u]);
    const deal = () => { if (h.phase === "preflop") { h.board.push(dk.deck.pop(), dk.deck.pop(), dk.deck.pop()); h.phase = "flop"; } else if (h.phase === "flop") { h.board.push(dk.deck.pop()); h.phase = "turn"; } else if (h.phase === "turn") { h.board.push(dk.deck.pop()); h.phase = "river"; } else return false; return true; };
    if (h.phase === "river") return this.pkShowdown(now);
    deal();
    this.mark("pkDeck");
    h.bets = {}; h.curBet = 0; h.minRaise = this.pkBlinds()[1]; h.acted = {};
    if (canAct.length <= 1) return this.pkRunOut(now);
    // Postflop the first player left of the button acts first (h.players already starts there).
    h.toAct = this.pkNextToAct(h, h.players[0], true);
    h.turnEndsAt = now + P.PK.TURN_MS;
  }
  pkRunOut(now) {
    const t = this.pkT(), h = t.hand, dk = this.d.pkDeck;
    while (h.board.length < 5) h.board.push(dk.deck.pop());
    h.phase = "river"; h.runout = true;
    this.mark("pkDeck");
    this.pkShowdown(now);
  }
  pkShowdown(now) {
    const t = this.pkT(), h = t.hand, hole = this.d.pkDeck.hole;
    while (h.board.length < 5) h.board.push(this.d.pkDeck.deck.pop());
    const live = h.players.filter((u) => !h.folded[u]);
    const scores = {}, names = {};
    for (const u of live) { const b = P.best([...hole[u], ...h.board]); scores[u] = b.s; names[u] = b; h.shown[u] = hole[u]; }
    const won = P.splitPots(h.contrib, live, scores, h.players);
    for (const [u, w] of Object.entries(won)) t.stacks[u] = (t.stacks[u] || 0) + w;
    h.results = live.map((u) => ({ u, won: won[u] || 0, hand: names[u].name, cat: names[u].cat, royal: names[u].royal, best: names[u].best })).sort((a, b) => b.won - a.won);
    h.phase = "showdown"; h.toAct = null; h.endsAt = now + P.PK.SHOW_MS;
    this.pkTally(now);
  }
  pkFinish(now, live) {
    const t = this.pkT(), h = t.hand, u = live[0];
    const pot = Object.values(h.contrib).reduce((a, b) => a + b, 0);
    t.stacks[u] = (t.stacks[u] || 0) + pot;
    h.results = [{ u, won: pot, hand: null }];
    h.phase = "done"; h.toAct = null; h.endsAt = now + P.PK.WIN_MS;
    this.pkTally(now);
  }
  /** Stats and achievements once a hand is decided. */
  pkTally(now) {
    const t = this.pkT(), h = t.hand, [, bb] = this.pkBlinds();
    for (const u of h.players) {
      const p = this.d.players[u]; if (!p) continue;
      const d = (t.stacks[u] || 0) - (h.start[u] || 0), r = (h.results || []).find((x) => x.u === u);
      const st = p.pkst || freshStats();
      st.n++; st.wag += h.contrib[u] || 0; st.prof += d; if (d > 0) st.w++; else if (d < 0) st.l++; else st.p++;
      p.pkst = st; p.pkcurve = [...(p.pkcurve || []), st.prof].slice(-300);
      A.checkResult(p, d, false, now);
      A.unlock(p, "pk1", now);
      if (r && r.won > 0) {
        if (h.phase === "showdown" && h.allin[u]) A.unlock(p, "pkallin", now);
        if (r.won >= bb * 100) A.unlock(p, "pkbig", now);
      }
      if (r && r.cat >= 7) A.unlock(p, "pkquads", now);
      if (r && r.royal) A.unlock(p, "pkroyal", now);
      if (st.n >= 100) A.unlock(p, "pk100", now);
      this.mark("p:" + u);
    }
  }
  pkStep(now) {
    const t = this.pkT(), h = t.hand;
    if (h && (h.phase === "showdown" || h.phase === "done")) {
      if (now < h.endsAt) return null;
      t.hand = null; this.d.pkDeck = { deck: [], hole: {} };
      this.mark("pkDeck");
      for (const u of [...t.seats]) if (u && (t.leaving[u] || !(t.stacks[u] > 0))) this.pkStandUp(u);
      this.pkMaybeStart(now);
      this.mark("pk");
      return "end";
    }
    if (h && h.toAct && now >= h.turnEndsAt) {
      const u = h.toAct, owe = h.curBet - (h.bets[u] || 0);
      t.away[u] = true; // timed out: sits out from the next hand until they come back
      this.pkAct(u, owe > 0 ? "fold" : "check", 0, now);
      t.away[u] = true;
      return "timeout";
    }
    if (!h && t.nextHandAt && now >= t.nextHandAt) { const ok = this.pkStartHand(now); this.mark("pk"); return ok ? "deal" : "wait"; }
    return null;
  }
  pkDue() {
    const t = this.d.pk; if (!t) return null;
    const h = t.hand;
    if (h && (h.phase === "showdown" || h.phase === "done")) return h.endsAt;
    if (h && h.toAct) return h.turnEndsAt;
    if (!h && t.nextHandAt) return t.nextHandAt;
    return null;
  }
  pkMine(uid) { const h = this.pkT().hand, dk = this.d.pkDeck; return h && dk && dk.hole[uid] ? { id: h.id, cards: dk.hole[uid] } : null; }

  /* ---------------- crash ---------------- */
  crT() { return this.d.cr || (this.d.cr = freshCr()); }
  crBet(uid, amount, auto, now) {
    const p = this.player(uid), r = this.crT();
    if (!(r.phase === "paused" || (r.phase === "betting" && now < r.closesAt))) fail("今は賭けられないよ。次のフライトを待ってね");
    if (!isInt(amount) || amount < C.CR.MIN_BET || amount > C.CR.MAX_BET) fail(`1回 ${C.CR.MIN_BET} から`);
    const a = auto ? Math.floor(Number(auto) * 100) / 100 : 0;
    if (auto && (!Number.isFinite(a) || a < 1.01 || a > C.CR.MAX_AT)) fail("自動で降りる倍率は 1.01〜1000");
    const cur = this.d.crBets[uid] && this.d.crBets[uid].round === r.round ? this.d.crBets[uid].amount : 0;
    if (amount - cur > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= amount - cur;
    this.d.crBets[uid] = { round: r.round, amount, auto: a, out: 0, won: 0 };
    if (r.phase === "paused") { r.phase = "betting"; r.closesAt = now + C.CR.BET_MS; r.idle = 0; this.mark("cr"); }
    this.mark("p:" + uid, "crBets");
  }
  crCancel(uid, now) {
    const p = this.player(uid), r = this.crT(), b = this.d.crBets[uid];
    if (!b || b.round !== r.round) fail("賭けてないよ");
    if (!(r.phase === "paused" || (r.phase === "betting" && now < r.closesAt))) fail("もう飛んでるよ");
    p.chips += b.amount; delete this.d.crBets[uid];
    this.mark("p:" + uid, "crBets");
  }
  crCash(uid, now) {
    const p = this.player(uid), r = this.crT(), b = this.d.crBets[uid];
    if (r.phase !== "flying" || now < r.startAt) fail("まだ飛んでないよ");
    if (!b || b.round !== r.round) fail("このフライトには乗ってないよ");
    if (b.out) fail("もう降りてるよ");
    if (now >= r.bustAt) fail("間に合わなかった…");
    let m = C.multAt(now - r.startAt);
    if (b.auto && m >= b.auto) m = b.auto;
    if (m >= this.d.crSecret.bust) fail("間に合わなかった…");
    b.out = m; b.won = Math.floor(b.amount * m);
    p.chips = Math.min(p.chips + b.won, G.MAX_CHIPS);
    this.mark("p:" + uid, "crBets");
    return { out: m, won: b.won };
  }
  crStep(now) {
    const r = this.crT();
    if (r.phase === "betting" && now >= r.closesAt) {
      const bust = C.drawBust();
      this.d.crSecret = { bust };
      Object.assign(r, { phase: "flying", startAt: now + 1500, bustAt: now + 1500 + (bust <= 1 ? 0 : C.msFor(bust)), bust: null,
        hadBets: Object.values(this.d.crBets).some((b) => b.round === r.round) });
      this.mark("cr", "crSecret");
      return "launch";
    }
    if (r.phase === "flying" && now >= r.bustAt) {
      const bust = this.d.crSecret.bust;
      for (const [uid, b] of Object.entries(this.d.crBets)) {
        const p = this.d.players[uid];
        if (!p || b.round !== r.round) { delete this.d.crBets[uid]; continue; }
        if (!b.out && b.auto && b.auto < bust) { b.out = b.auto; b.won = Math.floor(b.amount * b.auto); p.chips = Math.min(p.chips + b.won, G.MAX_CHIPS); }
        const d = b.won - b.amount, st = p.crst || freshStats();
        st.n++; st.wag += b.amount; st.prof += d; if (d > 0) st.w++; else st.l++;
        p.crst = st; p.crcurve = [...(p.crcurve || []), st.prof].slice(-300);
        A.checkResult(p, d, false, now);
        A.unlock(p, "cr1", now);
        if (b.out >= 10) A.unlock(p, "cr10x", now);
        if (b.out >= 100) A.unlock(p, "cr100x", now);
        if (!b.out && bust >= 10) A.unlock(p, "crgreedy", now);
        this.mark("p:" + uid);
      }
      r.bust = bust; r.phase = "bust"; r.holdUntil = now + C.CR.HOLD_MS;
      r.history = [...(r.history || []), bust].slice(-24);
      this.mark("cr", "crBets");
      return "bust";
    }
    if (r.phase === "bust" && now >= r.holdUntil) {
      const idle = r.hadBets ? 0 : (r.idle || 0) + 1, paused = idle >= C.CR.IDLE_LIMIT;
      for (const [uid, b] of Object.entries(this.d.crBets)) if (b.round === r.round) delete this.d.crBets[uid];
      Object.assign(r, { round: (r.round || 1) + 1, phase: paused ? "paused" : "betting", closesAt: paused ? 0 : now + C.CR.BET_MS, startAt: 0, bustAt: 0, bust: null, idle });
      this.mark("cr", "crBets");
      return "next";
    }
    return null;
  }
  crDue() {
    const r = this.d.cr; if (!r) return null;
    if (r.phase === "betting") return r.closesAt;
    if (r.phase === "flying") return r.bustAt;
    if (r.phase === "bust") return r.holdUntil;
    return null;
  }

  /* ---------------- chinchiro (dice, everyone puts in the same stake, best hand takes the pot) ---------------- */
  ccT() { return this.d.cc || (this.d.cc = freshCc()); }
  ccJoin(uid, stake, now) {
    const p = this.player(uid), t = this.ccT();
    if (t.phase !== "open") fail("今は参加できないよ。次の勝負を待ってね");
    if (t.players[uid]) fail("もう参加してるよ");
    if (Object.keys(t.players).length >= CC.MAX) fail(`${CC.MAX}人まで`);
    if (!Object.keys(t.players).length) { if (!CC.STAKES.includes(stake)) fail("賭け金を選んでね"); t.stake = stake; }
    if (p.chips < t.stake) fail("チップが足りない。残高の＋から借りられるよ");
    p.chips -= t.stake;
    t.players[uid] = { rolls: [], hand: null, at: now };
    if (Object.keys(t.players).length === 2) t.closesAt = now + CC.JOIN_MS;
    this.mark("p:" + uid, "cc");
  }
  ccLeave(uid) {
    const p = this.player(uid), t = this.ccT();
    if (t.phase !== "open" || !t.players[uid]) fail("抜けられないよ");
    p.chips += t.stake; delete t.players[uid];
    if (Object.keys(t.players).length < 2) t.closesAt = 0;
    if (!Object.keys(t.players).length) t.stake = 0;
    this.mark("p:" + uid, "cc");
  }
  ccRoll(uid, now) {
    const t = this.ccT(), me = t.players[uid];
    if (t.phase !== "rolling") fail("まだ振れないよ");
    if (!me) fail("この勝負には参加してないよ");
    if (me.hand) fail("もう役が決まってるよ");
    this.ccRollOnce(me);
    if (Object.values(t.players).every((x) => x.hand)) this.ccSettle(now);
    this.mark("cc");
  }
  ccRollOnce(me) {
    const dice = [randomInt(6) + 1, randomInt(6) + 1, randomInt(6) + 1];
    me.rolls.push(dice);
    const h = ccHand(dice);
    if (h.v !== 1 || me.rolls.length >= 3) me.hand = h; // 目なし can be rolled again, up to 3 times
  }
  ccSettle(now) {
    const t = this.ccT(), ids = Object.keys(t.players), pot = t.stake * ids.length;
    const top = Math.max(...ids.map((u) => t.players[u].hand.v)), winners = ids.filter((u) => t.players[u].hand.v === top);
    const share = Math.floor(pot / winners.length);
    let rest = pot - share * winners.length;
    t.results = {};
    for (const u of ids) {
      const p = this.d.players[u]; if (!p) continue;
      const won = winners.includes(u) ? share + (rest-- > 0 ? 1 : 0) : 0, d = won - t.stake, h = t.players[u].hand;
      t.results[u] = won;
      p.chips = Math.min(p.chips + won, G.MAX_CHIPS);
      const st = p.ccst || freshStats();
      st.n++; st.wag += t.stake; st.prof += d; if (d > 0) st.w++; else if (d < 0) st.l++; else st.p++;
      p.ccst = st; p.cccurve = [...(p.cccurve || []), st.prof].slice(-300);
      A.checkResult(p, d, false, now);
      A.unlock(p, "cc1", now);
      if (h.v === 100) A.unlock(p, "ccpin", now);
      if (h.v === 80) A.unlock(p, "cc456", now);
      if (h.v === 0) A.unlock(p, "cc123", now);
      if (won > 0 && ids.length >= 4) A.unlock(p, "ccking", now);
      this.mark("p:" + u);
    }
    t.phase = "result"; t.holdUntil = now + CC.HOLD_MS;
    t.history = [...(t.history || []), { r: t.round, win: winners.map((u) => (this.d.players[u] || {}).name), hand: t.players[winners[0]].hand.name, pot }].slice(-12);
  }
  ccStep(now) {
    const t = this.ccT();
    if (t.phase === "open" && t.closesAt && now >= t.closesAt && Object.keys(t.players).length >= 2) {
      t.phase = "rolling"; t.rollEndsAt = now + CC.ROLL_MS; this.mark("cc"); return "roll";
    }
    if (t.phase === "rolling" && now >= t.rollEndsAt) {
      for (const me of Object.values(t.players)) while (!me.hand) this.ccRollOnce(me); // slow players roll automatically
      this.ccSettle(now); this.mark("cc"); return "settle";
    }
    if (t.phase === "result" && now >= t.holdUntil) {
      Object.assign(t, { round: (t.round || 1) + 1, phase: "open", players: {}, stake: 0, closesAt: 0, rollEndsAt: 0, results: null });
      this.mark("cc"); return "next";
    }
    return null;
  }
  ccDue() {
    const t = this.d.cc; if (!t) return null;
    if (t.phase === "open" && t.closesAt) return t.closesAt;
    if (t.phase === "rolling") return t.rollEndsAt;
    if (t.phase === "result") return t.holdUntil;
    return null;
  }

  /** A line in the shared chat from the house (so every page hears about it). */
  sysChat(text, now) {
    if (!Array.isArray(this.d.chat)) this.d.chat = [];
    const last = this.d.chat[this.d.chat.length - 1];
    this.d.chat.push({ id: (last ? last.id : 0) + 1, uid: "sys", name: "対戦", color: "#f2c14e", text, at: now });
    if (this.d.chat.length > CHAT_KEEP) this.d.chat = this.d.chat.slice(-CHAT_KEEP);
    this.mark("chat");
  }

  /* ---------------- 1v1 duel ---------------- */
  dlList() { return this.d.duels || (this.d.duels = []); }
  duelOffer(uid, to, stake, game, call, now) {
    const p = this.player(uid);
    if (typeof to !== "string" || !this.d.players[to]) fail("相手がいないよ");
    if (to === uid) fail("自分とは対戦できないよ");
    if (!DL.GAMES.includes(game)) fail("ゲームを選んでね");
    if (game === "coin" && call !== "omote" && call !== "ura") fail("表か裏を選んでね");
    if (!isInt(stake) || stake < 100 || stake > G.MAX_CHIPS) fail("賭け金は 100 から");
    if (stake > p.chips) fail("チップが足りない");
    if (this.dlList().filter((x) => x.status === "pending" && x.from === uid).length >= 3) fail("申し込み中の対戦は3つまで");
    p.chips -= stake;
    const id = (this.d.meta.dlSeq = (this.d.meta.dlSeq || 0) + 1);
    this.d.duels = [{ id, from: uid, to, stake, game, call: game === "coin" ? call : null, status: "pending", at: now, expAt: now + DL.WAIT_MS }, ...this.dlList()].slice(0, 30);
    this.mark("p:" + uid, "duels", "meta");
    this.sysChat(`${p.name} → ${this.d.players[to].name}：${stake.toLocaleString("ja-JP")}チップで${game === "coin" ? "コイントス" : "ダイス"}勝負を申し込んだ！（対戦ページで受けられる）`, now);
    return { id };
  }
  duelAnswer(uid, id, accept, now) {
    const x = this.dlList().find((d) => d.id === id);
    if (!x || x.status !== "pending") fail("その対戦はもうないよ");
    if (uid !== x.to && !(uid === x.from && !accept)) fail("あなた宛ての対戦じゃないよ");
    const a = this.d.players[x.from], b = this.d.players[x.to];
    if (!accept) { a.chips += x.stake; x.status = uid === x.from ? "canceled" : "declined"; this.mark("p:" + x.from, "duels"); return; }
    if (b.chips < x.stake) fail("チップが足りない");
    b.chips -= x.stake;
    let fromWins, detail;
    if (x.game === "coin") { const side = randomInt(2) ? "omote" : "ura"; fromWins = side === x.call; detail = { side }; }
    else { let r1, r2; do { r1 = [randomInt(6) + 1, randomInt(6) + 1]; r2 = [randomInt(6) + 1, randomInt(6) + 1]; } while (r1[0] + r1[1] === r2[0] + r2[1]); fromWins = r1[0] + r1[1] > r2[0] + r2[1]; detail = { from: r1, to: r2 }; }
    const winId = fromWins ? x.from : x.to, w = this.d.players[winId];
    w.chips = Math.min(w.chips + x.stake * 2, G.MAX_CHIPS);
    Object.assign(x, { status: "done", winner: winId, detail, doneAt: now });
    for (const u of [x.from, x.to]) {
      const p = this.d.players[u], d = u === winId ? x.stake : -x.stake, st = p.dlst || freshStats();
      st.n++; st.wag += x.stake; st.prof += d; if (d > 0) st.w++; else st.l++;
      p.dlst = st;
      A.checkResult(p, d, false, now);
      A.unlock(p, "dl1", now);
      if (d > 0 && x.stake >= 1e8) A.unlock(p, "dlbig", now);
      if (A.streak(p, "d", d) >= 5) A.unlock(p, "dlstreak", now);
      this.mark("p:" + u);
    }
    this.mark("duels");
    this.sysChat(`${a.name} vs ${b.name}（${x.stake.toLocaleString("ja-JP")}）→ ${w.name} の勝ち！`, now);
    return { winner: winId };
  }
  dlStep(now) {
    let did = false;
    for (const x of this.dlList()) if (x.status === "pending" && now >= x.expAt) { const a = this.d.players[x.from]; if (a) { a.chips += x.stake; this.mark("p:" + x.from); } x.status = "expired"; did = true; }
    if (did) { this.mark("duels"); return "expire"; }
    return null;
  }
  dlDue() { const t = this.dlList().filter((x) => x.status === "pending").map((x) => x.expAt); return t.length ? Math.min(...t) : null; }

  /* ---------------- FX ---------------- */
  /** Move the market one tick and stop out anyone whose position has lost its whole margin. */
  fxTick(now) {
    const fx = this.d.fx || (this.d.fx = F.freshFx());
    const p = F.nextPrice(fx.price);
    F.record(fx, now, p);
    const liq = [];
    for (const [uid, pl] of Object.entries(this.d.players)) {
      if (!pl.fxPos || !pl.fxPos.length) continue;
      for (const pos of [...pl.fxPos]) if (F.pnl(pos, p) <= -pos.margin) { this.fxSettle(uid, pl, pos, now, true); liq.push(uid); }
    }
    // High/Low options that reached their time are judged on this tick's price.
    for (const [uid, pl] of Object.entries(this.d.players)) {
      if (!pl.hl || !pl.hl.length) continue;
      const due = pl.hl.filter((o) => now >= o.exp);
      if (!due.length) continue;
      for (const o of due) this.hlSettle(pl, o, p, now);
      pl.hl = pl.hl.filter((o) => now < o.exp);
      this.mark("p:" + uid);
      liq.push(uid);
    }
    return { t: now, p, liq };
  }
  /** Is any High/Low option still waiting? (the market keeps ticking for it even if nobody watches) */
  hlPending() { return Object.values(this.d.players).some((p) => p.hl && p.hl.length); }
  hlOpen(uid, dir, amount, dur, now) {
    const p = this.player(uid), fx = this.d.fx;
    const d = dir === "high" ? 1 : dir === "low" ? -1 : 0;
    if (!d) fail("HIGHかLOWを選んでね");
    const rate = F.HL.DURS[dur];
    if (!rate) fail("時間がおかしいよ");
    if (!isInt(amount) || amount < F.HL.MIN || amount > F.HL.MAX) fail(`1回 ${F.HL.MIN} から`);
    if (amount > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    if ((p.hl || []).length >= F.HL.MAX_OPEN) fail(`同時に${F.HL.MAX_OPEN}個まで`);
    if (!fx || !fx.lastAt || now - fx.lastAt > F.FX.STALE_MS) fail("相場が止まってる。少し待ってからもう一度");
    p.hlSeq = (p.hlSeq || 0) + 1;
    p.chips -= amount;
    p.hl = [...(p.hl || []), { id: p.hlSeq, dir: d, amount, rate, entry: fx.price, at: now, exp: now + dur * 1000, dur }];
    this.mark("p:" + uid);
    return { id: p.hlSeq };
  }
  hlSettle(p, o, price, now) {
    const win = o.dir * (price - o.entry) > 0, ret = win ? Math.floor(o.amount * o.rate) : 0, d = ret - o.amount;
    p.chips = Math.min(p.chips + ret, G.MAX_CHIPS);
    const st = p.hlst || freshStats();
    st.n++; st.wag += o.amount; st.prof += d; if (d > 0) st.w++; else st.l++;
    p.hlst = st;
    p.hlhist = [{ dir: o.dir, amount: o.amount, entry: o.entry, exit: price, d, dur: o.dur, at: now }, ...(p.hlhist || [])].slice(0, 12);
    A.checkResult(p, d, false, now);
    A.unlock(p, "hl1", now);
    const s = A.streak(p, "h", d);
    if (s >= 5) A.unlock(p, "hlstreak5", now);
    if (st.n >= 100) A.unlock(p, "hl100", now);
  }

  /* ---------------- bank ---------------- */
  /** Bring a savings balance up to date (1% a day, compounded continuously). */
  bankAccrue(p, now) {
    if (!p.bank) { p.bankAt = now; return; }
    const days = Math.max(0, now - (p.bankAt || now)) / 86400000;
    p.bank = Math.min(Math.floor(p.bank * Math.pow(1 + BANK_RATE, days)), G.MAX_CHIPS);
    p.bankAt = now;
  }
  bankOp(uid, op, amount, now) {
    const p = this.player(uid);
    if (op !== "deposit" && op !== "withdraw") fail("その操作はないよ");
    if (!isInt(amount) || amount < 1) fail("金額を入れてね");
    this.bankAccrue(p, now);
    if (op === "deposit") {
      if (amount > p.chips) fail("残高が足りないよ");
      p.chips -= amount; p.bank = Math.min((p.bank || 0) + amount, G.MAX_CHIPS);
      A.unlock(p, "bank1", now);
    } else {
      if (amount > (p.bank || 0)) fail("預金が足りないよ");
      p.bank -= amount; p.chips = Math.min(p.chips + amount, G.MAX_CHIPS);
    }
    if ((p.bank || 0) >= 1e12) A.unlock(p, "bank1t", now);
    this.mark("p:" + uid);
    return { bank: p.bank };
  }
  fxOpen(uid, side, margin, lev, now) {
    const p = this.player(uid), fx = this.d.fx;
    const s = side === "buy" ? 1 : side === "sell" ? -1 : 0;
    if (!s) fail("買いか売りを選んでね");
    if (!F.FX.LEVS.includes(lev)) fail("レバレッジがおかしいよ");
    if (!isInt(margin) || margin < F.FX.MIN_MARGIN || margin > F.FX.MAX_MARGIN) fail(`証拠金は ${F.FX.MIN_MARGIN} から`);
    if (margin > p.chips) fail("チップが足りない。残高の＋から借りられるよ");
    if ((p.fxPos || []).length >= F.FX.MAX_POS) fail(`ポジションは${F.FX.MAX_POS}個まで。どれか決済してね`);
    if (!fx || !fx.lastAt || now - fx.lastAt > F.FX.STALE_MS) fail("相場が止まってる。少し待ってからもう一度");
    p.fxSeq = (p.fxSeq || 0) + 1;
    p.chips -= margin;
    p.fxPos = [...(p.fxPos || []), { id: p.fxSeq, side: s, margin, lev, entry: s > 0 ? F.ask(fx.price) : F.bid(fx.price), at: now }];
    this.mark("p:" + uid);
    return { id: p.fxSeq };
  }
  fxClose(uid, id, now) {
    const p = this.player(uid), list = p.fxPos || [];
    const targets = id === "all" ? [...list] : list.filter((x) => x.id === id);
    if (!targets.length) fail("そのポジションはもうないよ");
    let total = 0;
    for (const pos of targets) total += this.fxSettle(uid, p, pos, now, false);
    return { d: total };
  }
  fxSettle(uid, p, pos, now, liq) {
    const price = this.d.fx.price, d = liq ? -pos.margin : F.pnl(pos, price);
    p.fxPos = (p.fxPos || []).filter((x) => x.id !== pos.id);
    p.chips = Math.min(p.chips + pos.margin + d, G.MAX_CHIPS);
    const st = p.fxst || freshStats();
    st.n++; st.wag += pos.margin; st.prof += d; if (d > 0) st.w++; else if (d < 0) st.l++; else st.p++;
    p.fxst = st;
    p.fxcurve = [...(p.fxcurve || []), st.prof].slice(-300);
    p.fxhist = [{ side: pos.side, lev: pos.lev, margin: pos.margin, entry: pos.entry, exit: price, d, liq, at: now }, ...(p.fxhist || [])].slice(0, 12);
    A.checkResult(p, d, false, now);
    A.unlock(p, "fx1", now);
    if (st.n >= 100) A.unlock(p, "fx100", now);
    if (liq) A.unlock(p, "fxliq", now);
    if (d > 0 && pos.lev === 100) A.unlock(p, "fxlev", now);
    if (d >= pos.margin * 10) A.unlock(p, "fx10x", now);
    if (d > 0 && pos.side < 0) { p.ax = p.ax || {}; p.ax.fxs = (p.ax.fxs || 0) + 1; if (p.ax.fxs >= 10) A.unlock(p, "fxshort", now); }
    this.mark("p:" + uid);
    return d;
  }

  /* ---------------- views sent to clients ---------------- */
  view(key) {
    const d = this.d;
    if (key === "bac") return d.bac;
    if (key === "bacBets") return d.bacBets;
    if (key === "bj") return d.bj; // the hole card lives in bjShoe, never here
    if (key === "bjBets") return d.bjBets;
    if (key === "rc") { const r = d.rc; return { ...r, card: r.card && { round: r.card.round, horses: r.card.horses.map(({ s, e, ...h }) => h) } }; }
    if (key === "rcBets") return d.rcBets;
    if (key === "sp") { const s = d.sp; return { ...s, match: s.match && { round: s.match.round, home: s.match.home, away: s.match.away, odds: s.match.odds } }; }
    if (key === "spBets") return d.spBets;
    if (key === "pk") return d.pk;
    if (key === "cr") { const { bustAt, ...pub } = d.cr; void bustAt; return pub; } // bustAt would give away the bust point
    if (key === "crBets") return d.crBets;
    if (key === "cc") return d.cc;
    if (key === "duels") return d.duels || [];
    if (key === "meta") return { imported: !!d.meta.imported };
    if (key === "chat") return d.chat || [];
    if (key === "ads") return this.adsLive(Date.now());
    if (key.startsWith("p:")) return d.players[key.slice(2)] || null;
    return undefined;
  }
  fullState() {
    return { bac: this.d.bac, bacBets: this.d.bacBets, bj: this.d.bj, bjBets: this.d.bjBets, players: this.d.players, rc: this.view("rc"), rcBets: this.d.rcBets, sp: this.view("sp"), spBets: this.d.spBets, pk: this.d.pk, cr: this.view("cr"), crBets: this.d.crBets, cc: this.d.cc, duels: this.d.duels || [], meta: this.view("meta"), chat: this.view("chat"), achDefs: A.ACH, frameDefs: A.FRAMES, bubbleDefs: A.BUBBLES };
  }
}
