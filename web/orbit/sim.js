import { Vector3 } from "./three.js";
export const clamp = (v, n = -1, m = 1) => Math.min(m, Math.max(n, v));
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const direction = (s) =>
  new Vector3(Math.sin(s.yaw) * Math.cos(s.pitch), Math.sin(s.pitch), -Math.cos(s.yaw) * Math.cos(s.pitch));
export const team = (i) => i % 2;
export const pilot = (i) => ["NOVA", "VIPER", "ECHO", "ONYX", "SKY", "BLAZE", "LYNX", "FANG"][i];
export const goal = 15;
const range = 200;
function spawn(i, kills = 0, deaths = 0) {
  const side = team(i) ? -1 : 1,
    lane = i >> 1;
  return {
    i,
    kills,
    deaths,
    p: new Vector3([0, -35, 33, 12][lane] * side, [0, 8, -10, 20][lane], side * [109, 86, 88, 78][lane]),
    yaw: team(i) ? Math.PI : 0,
    pitch: 0,
    bank: 0,
    hp: 100,
    energy: 100,
    boost: false,
    empty: false,
    breakTime: 0,
    wait: 0,
    shield: 2,
    cool: 0,
    repair: 0,
    lock: -1,
    turn: false,
  };
}
export function newGame() {
  return { ships: Array.from({ length: 8 }, (_, i) => spawn(i)), time: 180, score: [0, 0], over: false };
}
function target(s, ships, angle, limit) {
  const d = direction(s);
  let best = Infinity,
    id = -1;
  for (const e of ships) {
    if (team(e.i) === team(s.i) || e.wait > 0) continue;
    const v = e.p.clone().sub(s.p),
      dist = v.length(),
      dot = v.normalize().dot(d);
    const cost = dist + 110 * (1 - dot) + (e.shield > 0 ? 60 : 0);
    if (dot >= angle && dist < limit && cost < best) {
      best = cost;
      id = e.i;
    }
  }
  return id;
}
export function step(g, controls, dt, events) {
  if (g.over) return;
  g.time = Math.max(0, g.time - dt);
  for (const s of g.ships) {
    if (s.wait > 0) {
      if ((s.wait -= dt) <= 0) Object.assign(s, spawn(s.i, s.kills, s.deaths));
      continue;
    }
    const c = controls[s.i],
      bot = !c;
    s.cool -= dt;
    s.shield = Math.max(0, s.shield - dt);
    if ((s.repair -= dt) < 0) s.hp = Math.min(100, s.hp + 5 * dt);
    let x = c?.x || 0,
      y = c?.y || 0;
    const enemy = g.ships[target(s, g.ships, -1, Infinity)];
    const radius = s.p.length();
    s.turn = radius > 215 || (s.turn && radius > 182);
    const follow =
      bot ||
      c.track ||
      (c.fire &&
        Math.abs(x) + Math.abs(y) < 0.15 &&
        enemy &&
        direction(s).dot(enemy.p.clone().sub(s.p).normalize()) > 0.45);
    if (s.turn || (follow && enemy)) {
      const v = s.turn ? s.p.clone().negate() : enemy.p.clone().sub(s.p);
      // Break off at close range to avoid a stationary cluster of circling ships.
      if (bot && !s.turn && v.length() < 32) {
        s.breakTime = 0.85;
      }
      const drift = bot && !s.turn ? 0.12 * Math.sin(g.time * 1.7 + s.i) : 0;
      x = clamp(wrap(Math.atan2(v.x, -v.z) - s.yaw + drift) * 3);
      y = clamp((Math.atan2(v.y, Math.hypot(v.x, v.z)) - s.pitch + drift * 0.7) * 3);
    }
    if (bot && s.breakTime > 0 && !s.turn) {
      s.breakTime -= dt;
      x = 0.34 * Math.sin(s.i * 5);
      y = 0.32 * Math.cos(s.i * 3);
    }
    const rate = s.turn ? 3.4 : bot ? 1.38 : c.track ? 1.74 : 2.28;
    s.yaw = wrap(s.yaw + x * dt * rate);
    s.pitch = clamp(s.pitch + y * dt * rate * 0.8, -1.42, 1.42);
    s.bank += (-x * 0.83 - s.bank) * (1 - Math.exp(-6 * dt));
    s.boost = !!(c?.boost && !s.turn && s.energy > 0 && !s.empty);
    s.energy = clamp(s.energy + dt * (s.boost ? -37 : 14), 0, 100);
    if (!s.energy) s.empty = true;
    if (s.energy > 30) s.empty = false;
    const fwd = direction(s);
    s.p.addScaledVector(fwd, dt * (s.boost ? 62 : bot ? 21 : 26));
    s.lock = target(s, g.ships, bot ? 0.967 : 0.951, range);
    if ((bot ? s.lock >= 0 : c.fire) && s.cool <= 0) {
      s.cool = bot ? 0.32 : 0.17;
      const e = g.ships[s.lock];
      const hit = e && e.shield <= 0 && (!bot || Math.random() < 0.57);
      const end = e ? e.p.clone() : s.p.clone().addScaledVector(fwd, range);
      if (e && !hit && bot) end.x += 7;
      events.push(["shot", s.i, ...end.toArray(), hit ? e.i : -1]);
      if (hit) {
        e.hp = Math.max(0, e.hp - (bot ? 9 : 10));
        e.repair = 5;
        if (!e.hp) {
          e.wait = 3;
          e.deaths++;
          s.kills++;
          events.push(["kill", s.i, e.i, ...e.p.toArray()]);
          if (++g.score[team(s.i)] >= goal) {
            g.over = true;
            break;
          }
        }
      }
    }
  }
  if (!g.time) g.over = true;
}
