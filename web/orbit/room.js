import { clamp } from "./sim.js";
import { Vector3 } from "./three.js";

export function room(code, callbacks) {
  const host = !code;
  code ||= String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000));
  const name = "baccarat-starrift-v1-" + code;
  let peer,
    link,
    closed = false,
    started = false,
    slot = 0,
    ready = false;
  const clients = new Map(),
    inputs = {};
  const timeout = setTimeout(() => fail("接続がタイムアウトしました。回線を確認してください。"), 18000);
  function close() {
    closed = true;
    clearTimeout(timeout);
    peer?.destroy();
  }
  function fail(message) {
    if (!closed) {
      close();
      callbacks.error(message);
    }
  }
  function send(c, msg) {
    if (c?.open && c.bufferSize < 4) c.send(msg);
  }
  function broadcast(msg) {
    for (const c of clients.keys()) send(c, msg);
  }
  function lobby() {
    if (started || closed) return;
    const seats = [slot, ...clients.values()];
    for (const [c, id] of clients) send(c, { type: "room", id, seats });
    callbacks.lobby(code, slot, seats);
  }
  function change(c) {
    if (started) return;
    const old = c ? clients.get(c) : slot;
    const next = [0, 1, 2, 3, 4, 5, 6, 7].find(
      (i) => i % 2 !== old % 2 && i !== slot && ![...clients.values()].includes(i),
    );
    if (next === undefined) return;
    if (c) clients.set(c, next);
    else slot = next;
    lobby();
  }
  function connect(c) {
    c.on("open", () => {
      if (started || clients.size >= 7) {
        send(c, { type: "busy" });
        setTimeout(() => c.close(), 500);
        return;
      }
      const id = [0, 1, 2, 3, 4, 5, 6, 7].find((i) => i !== slot && ![...clients.values()].includes(i));
      clients.set(c, id);
      lobby();
    });
    c.on("data", (m) => {
      if (!clients.has(c) || !m) return;
      if (!started && m.type === "swap") change(c);
      if (started && m.type === "input") {
        inputs[clients.get(c)] = {
          x: Number.isFinite(m.x) ? clamp(m.x) : 0,
          y: Number.isFinite(m.y) ? clamp(m.y) : 0,
          fire: !!m.fire,
          track: !!m.track,
          boost: !!m.boost,
          when: performance.now(),
        };
      }
    });
    const leave = () => {
      delete inputs[clients.get(c)];
      clients.delete(c);
      lobby();
    };
    c.on("close", leave);
    c.on("error", leave);
  }
  function receive(msg) {
    if (closed || !msg) return;
    if (msg.type === "busy") return fail("満員または試合中です。別のルームをお試しください。");
    if (msg.type === "room") {
      clearTimeout(timeout);
      slot = msg.id;
      ready = true;
      callbacks.lobby(code, slot, msg.seats);
    }
    if (msg.type === "start" && ready) {
      started = true;
      callbacks.start(slot);
    }
    if (msg.type === "frame" && started) {
      for (const s of msg.g.ships) s.p = new Vector3(s.p.x, s.p.y, s.p.z);
      callbacks.frame(msg.g, msg.fx);
    }
  }
  import("./peerjs.min.js")
    .then(() => {
      if (closed) return;
      peer = new window.Peer(host ? name : undefined, { debug: 0 });
      peer.on("error", (e) => {
        if (ready && e.type !== "fatal") return;
        fail(
          e.type === "peer-unavailable"
            ? "ルームが見つかりません。番号を確認してください。"
            : "接続できませんでした。時間をおいてお試しください。",
        );
      });
      peer.on("connection", (c) => (host ? connect(c) : c.close()));
      peer.on("open", () => {
        if (host) {
          clearTimeout(timeout);
          ready = true;
          lobby();
          return;
        }
        link = peer.connect(name, { reliable: true, serialization: "json" });
        link.on("data", receive);
        link.on("close", () => fail("ホストとの接続が切れました。"));
        link.on("error", () => fail("通信エラーが発生しました。"));
      });
    })
    .catch(() => fail("通信機能を読み込めませんでした。"));
  return {
    host,
    inputs,
    close,
    swap() {
      if (host) change();
      else send(link, { type: "swap" });
    },
    start() {
      if (!host || started) return;
      started = true;
      for (const id of clients.values()) inputs[id] = { when: performance.now() };
      broadcast({ type: "start" });
      callbacks.start(slot);
    },
    update(g, fx, control) {
      if (host) broadcast({ type: "frame", g, fx });
      else send(link, { type: "input", ...control });
    },
  };
}
