import { SERVER_URL } from "../server-config.js";
import { clamp } from "./sim.js";
import { Vector3 } from "./three.js";

const reasons = {
  missing: "ルームが見つかりません。ホストが待機中か、6桁の番号が合っているか確認してください。",
  started: "すでに出撃しています。次の試合で新しい番号を使ってください。",
  full: "ルームが満員です。",
  taken: "番号が重複しました。もう一度ルームを作成してください。",
  left: "ホストが退出しました。",
};
const offline = "サーバーに接続できませんでした。通信環境を確認して再試行してください。";

export function room(code, callbacks) {
  const host = !code;
  code ||= String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
  const url = new URL("/orbit", SERVER_URL);
  url.searchParams.set("room", code);
  if (host) url.searchParams.set("create", "1");
  let socket,
    slot,
    started = false,
    closed = false;
  const inputs = {};
  const timeout = setTimeout(() => fail(offline), 12000);

  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(timeout);
    socket?.close();
  }
  function fail(message) {
    if (closed) return;
    close();
    callbacks.error(message);
  }
  function send(msg) {
    if (!closed && socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(msg));
  }
  function receive({ data }) {
    if (closed) return;
    const m = JSON.parse(data);
    if (m.type === "error") return fail(reasons[m.reason] || offline);
    if (m.type === "teamFull") return callbacks.notice("相手チームは満員です。");
    if (m.type === "room" && !started) {
      clearTimeout(timeout);
      slot = m.id;
      for (const i of Object.keys(inputs)) delete inputs[i];
      if (host) for (const i of m.seats) if (i !== slot) inputs[i] = { when: performance.now() };
      callbacks.lobby(code, slot, m.seats);
    }
    if (m.type === "start" && !started && slot !== undefined) {
      started = true;
      callbacks.start(slot);
    }
    if (!started) return;
    if (host) {
      if (m.type === "leave") delete inputs[m.id];
      if (m.type === "input") {
        inputs[m.id] = {
          x: Number.isFinite(m.x) ? clamp(m.x) : 0,
          y: Number.isFinite(m.y) ? clamp(m.y) : 0,
          fire: m.fire,
          boost: m.boost,
          track: m.track,
          when: performance.now(),
        };
      }
    } else if (m.type === "frame") {
      if (!validFrame(m)) return fail("試合データの形式が違います。全員でページを再読み込みしてください。");
      for (const s of m.g.ships) s.p = new Vector3(s.p.x, s.p.y, s.p.z);
      callbacks.frame(m.g, m.fx);
      if (m.g.over) close();
    }
  }
  try {
    socket = new WebSocket(url.href);
    socket.onmessage = receive;
    socket.onclose = () =>
      fail(slot === undefined ? offline : "通信が切れました。新しいルームで再接続してください。");
    socket.onerror = () => fail(offline);
  } catch {
    queueMicrotask(() => fail(offline));
  }
  return {
    host,
    inputs,
    close,
    swap() {
      send({ type: "swap" });
    },
    start() {
      if (host && !started) send({ type: "start" });
    },
    update(g, fx, control) {
      if (!started || closed || (!g.over && socket.bufferedAmount > 65536)) return;
      if (host) {
        send({ type: "frame", g, fx });
        if (g.over) close();
      } else send({ type: "input", ...control });
    },
  };
}

// A room host is another player. Check object and array shapes before drawing.
function validFrame({ g, fx }) {
  return (
    Number.isFinite(g?.time) &&
    Array.isArray(g.score) &&
    g.score.length === 2 &&
    g.score.every(Number.isFinite) &&
    Array.isArray(g.ships) &&
    g.ships.length === 8 &&
    g.ships.every(
      (s, i) =>
        s?.i === i &&
        [s.p?.x, s.p?.y, s.p?.z, s.yaw, s.pitch, s.bank, s.hp, s.energy, s.wait, s.kills].every(
          Number.isFinite,
        ),
    ) &&
    Array.isArray(fx) &&
    fx.every(
      (e) =>
        Array.isArray(e) &&
        e.length === 6 &&
        ["shot", "kill"].includes(e[0]) &&
        Number.isInteger(e[1]) &&
        e[1] >= 0 &&
        e[1] < 8 &&
        e.slice(1).every(Number.isFinite),
    )
  );
}
