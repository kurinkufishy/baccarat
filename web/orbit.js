import { newGame, step, team, pilot, clamp, wrap } from "./orbit/sim.js";
import { createScene } from "./orbit/scene.js";
import { resizeHUD, paint } from "./orbit/hud.js";
import { room } from "./orbit/room.js?v=ws1";

const $ = (id) => document.getElementById(id),
  panel = $("panel");
let scene,
  game,
  network,
  local = 0,
  running = false,
  paused = false,
  audio,
  sound = true;
let pending = [],
  targetFrame,
  lastPacket,
  lastSend,
  lastTime,
  feedback;
const inputs = { x: 0, y: 0, boost: false, fire: false, track: false },
  keys = new Set();
let stickPointer = null;
function unlock() {
  if (!window.AudioContext) return;
  audio ||= new AudioContext();
  if (audio.state !== "running") audio.resume().catch(() => {});
}
function tone(f, to, length, gain = 0.055, shape = "sine") {
  if (!sound || !audio) return;
  const o = audio.createOscillator(),
    v = audio.createGain(),
    t = audio.currentTime;
  o.type = shape;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(to, t + length);
  v.gain.setValueAtTime(gain, t);
  v.gain.exponentialRampToValueAtTime(0.001, t + length);
  o.connect(v);
  v.connect(audio.destination);
  o.start(t);
  o.stop(t + length);
}
$("sound").onclick = () => {
  unlock();
  sound = !sound;
  $("sound")
    .querySelector("use")
    .setAttribute("href", sound ? "#volume" : "#mute");
  tone(430, 880, 0.15);
};
if (!document.fullscreenEnabled) $("full").hidden = true;
$("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen().catch(() => {});
function show(title, body, actions) {
  panel.innerHTML = "<h2>" + title + "</h2>" + body;
  for (const [name, action, style] of actions) {
    const button = document.createElement("button");
    button.textContent = name;
    button.className = style || "";
    button.onclick = action;
    panel.append(button);
  }
  if (!panel.open) panel.showModal();
}
function home() {
  network?.close();
  network = null;
  running = false;
  paused = false;
  resetInput();
  panel.close();
  $("arena").hidden = true;
  $("menu").hidden = $("tools").hidden = false;
}
function error(message) {
  home();
  show("お知らせ", "<p></p>", [["タイトルへ", home]]);
  panel.querySelector("p").textContent = message;
}
function ensureScene() {
  if (scene) return true;
  try {
    scene = createScene($("space"));
    return true;
  } catch (e) {
    console.error(e);
    error("3D表示を開始できません。WebGLが使えるSafariで開き直してください。");
    return false;
  }
}
const guide =
  "<p><b>4対4・3分間</b>　先に15機撃破、または時間終了時に撃破数が多いチームの勝利。撃破されても3秒で復帰します。</p>" +
  "<p><b>左スティック</b>　自動前進。上下左右にドラッグして旋回します。<br><b>FIRE</b>　長押しで連射。スティックを離すと前方の敵を自動追尾します。金色の照準が出たら射程内です。<br><b>追尾</b>　タップで背後も含めた自動追尾のオン・オフ。<br><b>BOOST</b>　長押しで加速。離すと回復します。</p>" +
  "<p>キーボードは WASD / 矢印で旋回、Space で射撃、Shift で加速、Q で追尾。</p>";
$("help").onclick = () => show("操作方法", guide, [["閉じる", home, "primary"]]);
$("solo").onclick = () => {
  unlock();
  if (ensureScene()) start(0);
};
function friends() {
  show(
    "フレンド対戦",
    '<p>最大8人。空き枠はAIが担当します。ホストが退出すると試合が終了します。</p><p>ホストが待機中に、6桁の番号で参加してください。ルーム番号は信頼できる相手だけに共有してください。</p><input id="code" inputmode="numeric" enterkeyhint="go" autocomplete="off" maxlength="16" placeholder="ルーム番号（6桁）" aria-label="ルーム番号"><p id="notice"></p>',
    [
      [
        "番号で参加",
        () => {
          const code = $("code").value.normalize("NFKC").replace(/[\s-]/g, "");
          if (!/^\d{6}$/.test(code)) {
            $("notice").textContent = "6桁の数字を入力してください。";
            return;
          }
          connect(code);
        },
      ],
      ["ルームを作成", () => connect(""), "primary"],
      ["戻る", home],
    ],
  );
  $("code").onkeydown = (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      panel.querySelector("button").click();
    }
  };
}
$("friends").onclick = friends;
function connect(code) {
  unlock();
  if (!ensureScene()) return;
  show("接続中…", "", [["キャンセル", home]]);
  network = room(code, {
    error(message) {
      home();
      friends();
      $("notice").textContent = message;
      $("code").value = code;
    },
    notice(message) {
      $("notice").textContent = message;
    },
    start,
    lobby(n, id, seats) {
      const actions = [["チーム変更", () => network.swap()]];
      if (network.host) actions.unshift(["出撃する", () => network.start(), "primary"]);
      actions.push(["退出", home]);
      const side = team(id),
        blue = seats.filter((i) => team(i) === 0).length;
      show(
        "ルーム番号",
        '<div class="code">' +
          n +
          "</div><p>参加者 " +
          seats.length +
          ' / 8　｜　あなたは <b style="color:' +
          (side ? "#ff708a" : "#54edff") +
          '">' +
          (side ? "RED" : "BLUE") +
          " ・ " +
          pilot(id) +
          "</b></p><p>BLUE " +
          blue +
          "人　/　RED " +
          (seats.length - blue) +
          "人<br>" +
          (network.host
            ? "番号を友達に伝え、全員が揃ったら出撃してください。"
            : "ホストの出撃を待っています。") +
          '</p><p id="notice" role="status"></p>',
        actions,
      );
    },
    frame(g, events) {
      lastPacket = performance.now();
      targetFrame = g;
      pending.push(...events);
    },
  });
}
function start(id) {
  unlock();
  panel.close();
  $("menu").hidden = $("tools").hidden = true;
  $("arena").hidden = false;
  resetInput();
  local = id;
  game = newGame();
  targetFrame = null;
  pending = [];
  feedback = { hit: 0, damage: 0, message: "", until: 0 };
  paused = false;
  running = true;
  lastTime = lastPacket = performance.now();
  lastSend = 0;
  scene.resize();
  resizeHUD();
  tone(180, 790, 0.55);
}
function finish() {
  if (network && !network.host) network.close();
  running = false;
  resetInput();
  const s = game.ships[local],
    diff = game.score[team(local)] - game.score[1 - team(local)];
  const title = diff > 0 ? "VICTORY　勝利" : diff < 0 ? "DEFEAT　敗北" : "DRAW　引き分け";
  tone(diff > 0 ? 260 : 170, diff > 0 ? 960 : 54, 0.9, 0.1);
  const actions = network
    ? [
        [
          "フレンド対戦へ",
          () => {
            home();
            friends();
          },
          "primary",
        ],
      ]
    : [["再出撃", () => start(0), "primary"]];
  actions.push(["タイトルへ", home]);
  show(
    title,
    '<div class="code">' +
      game.score[0] +
      " – " +
      game.score[1] +
      "</div><p>あなたの戦績　<b>" +
      s.kills +
      " 撃破</b>　" +
      s.deaths +
      " 被撃破</p>",
    actions,
  );
}
function resume() {
  if (!running) return;
  paused = false;
  lastTime = performance.now();
  panel.close();
}
function pause() {
  if (!running || panel.open) return;
  resetInput();
  paused = !network;
  show(paused ? "一時停止" : "試合は進行中です", guide, [
    ["戦闘に戻る", resume, "primary"],
    [network?.host ? "試合を終了する" : "タイトルへ", home],
  ]);
}
$("pause").onclick = pause;
panel.oncancel = (e) => {
  e.preventDefault();
  running ? resume() : home();
};
const stick = $("stick");
function move(e) {
  if (stickPointer !== e.pointerId) return;
  const r = stick.getBoundingClientRect(),
    x = (e.clientX - r.left - r.width / 2) / (0.36 * r.width),
    y = (e.clientY - r.top - r.height / 2) / (0.36 * r.width);
  const length = Math.max(1, Math.hypot(x, y));
  inputs.x = x / length;
  inputs.y = -y / length;
  stick.firstChild.style.transform = "translate(" + inputs.x * 78 + "%," + -inputs.y * 78 + "%)";
}
function center() {
  stickPointer = null;
  inputs.x = inputs.y = 0;
  stick.firstChild.style.transform = "";
}
stick.onpointerdown = (e) => {
  stickPointer = e.pointerId;
  stick.setPointerCapture(e.pointerId);
  move(e);
};
stick.onpointermove = move;
stick.onlostpointercapture = (e) => {
  if (e.pointerId === stickPointer) center();
};
for (const name of ["fire", "boost"]) {
  const b = $(name);
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId);
    inputs[name] = true;
    b.classList.add("on");
  };
  b.onlostpointercapture = () => {
    inputs[name] = false;
    b.classList.remove("on");
  };
}
$("lock").onclick = () => {
  inputs.track = !inputs.track;
  $("lock").classList.toggle("on", inputs.track);
};
function resetInput() {
  center();
  keys.clear();
  inputs.fire = inputs.boost = inputs.track = false;
  for (const id of ["lock", "fire", "boost"]) $(id).classList.remove("on");
}
addEventListener("keydown", (e) => {
  if (!running || panel.open) return;
  if (e.code === "Escape") {
    e.preventDefault();
    pause();
    return;
  }
  if (e.code === "Space") e.preventDefault();
  if (e.code === "KeyQ" && !e.repeat) $("lock").click();
  keys.add(e.code);
});
addEventListener("keyup", (e) => keys.delete(e.code));
addEventListener("pagehide", () => {
  if (network) home();
});
addEventListener("blur", () => {
  resetInput();
  if (!network) pause();
});
addEventListener("resize", () => {
  if (scene) {
    scene.resize();
    resizeHUD();
    center();
  }
});
addEventListener("contextmenu", (e) => e.preventDefault());
function control() {
  const down = (a, b) => Number(keys.has(a) || keys.has(b));
  return {
    x: inputs.x || down("KeyD", "ArrowRight") - down("KeyA", "ArrowLeft"),
    y: inputs.y || down("KeyW", "ArrowUp") - down("KeyS", "ArrowDown"),
    fire: inputs.fire || keys.has("Space"),
    boost: inputs.boost || !!down("ShiftLeft", "ShiftRight"),
    track: inputs.track,
  };
}
function event(e) {
  scene.event(e);
  if (e[0] === "shot") {
    if (e[1] === local) {
      tone(860, 90, 0.13, 0.04, "triangle");
      if (e[5] >= 0) feedback.hit = 0.11;
    }
    if (e[5] === local) {
      feedback.damage = 0.56;
      tone(120, 48, 0.2, 0.065, "sawtooth");
    }
  } else {
    if (e[1] === local) {
      feedback.message = pilot(e[2]) + "  撃破  +1";
      feedback.until = performance.now() + 1450;
    }
    tone(105, 21, 0.68, e[1] === local || e[2] === local ? 0.14 : 0.035, "sawtooth");
  }
}
function frame(now) {
  requestAnimationFrame(frame);
  if (!running || paused) return;
  const dt = clamp((now - lastTime) / 1000, 0, 0.15);
  lastTime = now;
  feedback.damage = Math.max(0, feedback.damage - dt * 1.7);
  feedback.hit -= dt;
  if (now > feedback.until) feedback.message = "";
  const c = control();
  if (network && !network.host) {
    if (now - lastPacket > 12000) {
      error("ホストから応答がありません。");
      return;
    }
    if (targetFrame) {
      const a = 1 - Math.exp(-dt * 24);
      for (const s of game.ships) {
        const t = targetFrame.ships[s.i],
          p = s.p.lerp(t.p, s.wait && !t.wait ? 1 : a),
          yaw = s.yaw + wrap(t.yaw - s.yaw) * a;
        Object.assign(s, t, { p, yaw });
      }
      Object.assign(game, targetFrame, { ships: game.ships });
    }
    pending.forEach(event);
    pending = [];
  } else {
    const controls = { ...network?.inputs, [local]: c };
    for (const [id, v] of Object.entries(controls)) if (now - v.when > 1200) delete controls[id];
    const events = [];
    for (let left = dt; left > 0; left -= 1 / 60) step(game, controls, Math.min(left, 1 / 60), events);
    events.forEach(event);
    if (network) pending.push(...events);
  }
  if (network && (now - lastSend >= 45 || game.over)) {
    network.update(game, pending, c);
    pending = [];
    lastSend = now;
  }
  scene.draw(game, local, dt);
  paint(game, local, scene.cam, feedback);
  if (game.over) finish();
}
requestAnimationFrame(frame);
