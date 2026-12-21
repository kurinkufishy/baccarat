import { pilot, team, goal, clamp } from "./sim.js";
import { Vector3 } from "./three.js";
const canvas = document.querySelector("#hud"),
  ctx = canvas.getContext("2d");
const blue = "#55eeff",
  red = "#ff526e";
let w, h, u;
export function resizeHUD() {
  w = innerWidth;
  h = innerHeight;
  u = clamp(Math.min(w / 940, h / 680), 0.74, 1.35);
  const ratio = Math.min(2, devicePixelRatio);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
function text(str, x, y, size, color = "white", align = "center") {
  ctx.fillStyle = color;
  ctx.font = "bold " + size * u + "px Tech,sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}
function line(x1, y1, x2, y2, color, width = 2) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}
function circle(x, y, r, color, width = 2) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}
function meter(x, y, value, color, width) {
  ctx.fillStyle = "#051325bf";
  ctx.fillRect(x - 2, y - 2, width + 4, 10);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, (width * value) / 100, 6);
}
export function paint(g, id, cam, feedback) {
  const s = g.ships[id],
    cx = w / 2,
    cy = h / 2;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  if (feedback.damage > 0) {
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(cx, cy));
    gradient.addColorStop(0.2, "transparent");
    gradient.addColorStop(0.55, "rgba(255,0,38," + feedback.damage + ")");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.shadowColor = "#01071c";
  ctx.shadowBlur = 5;
  const f = new Vector3(0, 0, -1).applyQuaternion(cam.quaternion);
  for (const e of g.ships) {
    if (e.i === id || e.wait > 0) continue;
    const foe = team(e.i) !== team(id),
      locked = s.lock === e.i && foe;
    const col = foe ? red : blue,
      dist = e.p.distanceTo(s.p);
    const pos = e.p.clone().project(cam);
    let x = (1 + pos.x) * cx,
      y = (1 - pos.y) * cy;
    const behind = e.p.clone().sub(cam.position).dot(f) <= 0;
    if (behind || x < 28 || x > w - 28 || y < 48 || y > h - 36) {
      if (!foe) continue;
      const angle = Math.atan2((y - cy) * (behind ? -1 : 1), (x - cx) * (behind ? -1 : 1));
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.translate(Math.min(cx * 0.84, cy * 0.71), 0);
      line(-8, -6, 0, 0, col, 3);
      line(-8, 6, 0, 0, col, 3);
      ctx.restore();
      continue;
    }
    const r = clamp((3.8 * h) / (dist + 15), 13 * u, 65 * u);
    if (locked) circle(x, y, r + 5, "#ffdc64", 2);
    if (foe) {
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          line(x + a * r, y + b * r, x + a * r * 0.55, y + b * r, col);
          line(x + a * r, y + b * r, x + a * r, y + b * r * 0.55, col);
        }
      meter(x - 18 * u, y - r - 12, e.hp, col, 36 * u);
      text(Math.round(dist) + " m", x, y + r + 16, 15);
    } else {
      line(x - 5, y - r - 5, x, y - r, blue);
      line(x + 5, y - r - 5, x, y - r, blue);
      text(pilot(e.i), x, y - r - 15, 15, col);
    }
  }
  const hit = feedback.hit > 0;
  circle(cx, cy, 16 * u, hit ? "#ffdf55" : "#ffffffa0", 1.5);
  circle(cx, cy, 1.8, "white");
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + (hit ? Math.PI / 4 : 0);
    line(
      cx + Math.cos(a) * 10 * u,
      cy + Math.sin(a) * 10 * u,
      cx + Math.cos(a) * 22 * u,
      cy + Math.sin(a) * 22 * u,
      hit ? "#ffe874" : "white",
    );
  }
  const y = 39 * u + 8;
  ctx.fillStyle = "#030b20d9";
  ctx.fillRect(cx - 140 * u, y - 29 * u, 280 * u, 58 * u);
  line(cx - 140 * u, y - 28 * u, cx - 47 * u, y - 28 * u, blue, 3);
  line(cx + 47 * u, y - 28 * u, cx + 140 * u, y - 28 * u, red, 3);
  const sec = Math.ceil(g.time);
  text(Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"), cx, y - 7 * u, 27);
  text("GOAL  " + goal, cx, y + 14 * u, 13, "#a6c9dd");
  for (let t = 0; t < 2; t++) {
    const x = cx + (t ? 92 : -92) * u;
    text(g.score[t], x, y - 5 * u, 34, t ? red : blue);
    text(t === team(id) ? "YOU" : "ENEMY", x, y + 15 * u, 13, t ? red : blue);
  }
  if (w > 620) {
    text(pilot(id) + "   /   " + s.kills + " KILLS", w * 0.044, y, 19, "white", "left");
  }
  const by = h - Math.max(47, 49 * u);
  ctx.fillStyle = "#020b1ec9";
  ctx.fillRect(cx - 105 * u, by - 29 * u, 210 * u, 31 * u + 22);
  text("HP  " + Math.ceil(s.hp), cx - 95 * u, by - 17 * u, 17, blue, "left");
  text("BOOST", cx + 95 * u, by - 17 * u, 16, "#ffc55c", "right");
  meter(cx - 95 * u, by, s.hp, blue, 190 * u);
  meter(cx - 95 * u, by + 12, s.energy, "#ffba54", 190 * u);
  if (s.wait > 0) text("再出撃まで " + Math.ceil(s.wait), cx, cy + 55, 26);
  else if (s.turn) text("戦闘エリアに帰還中", cx, cy - 85 * u, 17, "#ffcf67");
  else if (feedback.message) text(feedback.message, cx, cy - 82 * u, 20, "#ffe276");
  else if (g.time > 175) text("FIRE 長押しで連射", cx, Math.max(100 * u, cy - 144 * u), 17);
  ctx.restore();
}
