import { DurableObject } from "cloudflare:workers";

// One session per room code. The host simulates the match. The relay owns seats
// and routes inputs, but has no access to account data or game balances.
const slots = [0, 1, 2, 3, 4, 5, 6, 7];

function send(ws, data) {
  try {
    ws.send(typeof data === "string" ? data : JSON.stringify(data));
  } catch {
    /* a closing socket is removed by webSocketClose */
  }
}

export class OrbitRoom extends DurableObject {
  rates = new Map();

  peers(except) {
    return this.ctx
      .getWebSockets()
      .filter((ws) => ws !== except && ws.readyState === 1)
      .map((ws) => ({ ws, ...ws.deserializeAttachment() }));
  }

  lobby(peers) {
    const seats = peers.map((p) => p.id);
    for (const p of peers) send(p.ws, { type: "room", id: p.id, seats });
  }

  fetch(req) {
    const host = new URL(req.url).searchParams.get("create") === "1";
    const peers = this.peers();
    const owner = peers.find((p) => p.host);
    const reason = host
      ? peers.length
        ? "taken"
        : null
      : !owner
        ? "missing"
        : owner.started
          ? "started"
          : peers.length >= 8
            ? "full"
            : null;
    const [client, ws] = Object.values(new WebSocketPair());
    if (reason) {
      ws.accept();
      send(ws, { type: "error", reason });
      ws.close(1000, reason);
    } else {
      const id = slots.find((i) => !peers.some((p) => p.id === i));
      this.ctx.acceptWebSocket(ws);
      ws.serializeAttachment({ host, id, started: false });
      this.lobby([...peers, { ws, id }]);
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, raw) {
    const a = ws.deserializeAttachment();
    if (typeof raw !== "string" || raw.length > (a.host ? 16384 : 256)) {
      ws.close(1009, "size");
      return;
    }
    const now = Date.now();
    let rate = this.rates.get(ws);
    if (!rate || now - rate.since >= 1000) {
      rate = { since: now, count: 0 };
      this.rates.set(ws, rate);
    }
    if (++rate.count > (a.started ? 40 : 10)) return;
    let m;
    try {
      m = JSON.parse(raw);
    } catch {
      return;
    }
    if (!m || typeof m.type !== "string") return;
    const peers = this.peers();
    const owner = peers.find((p) => p.host);
    if (!owner || !peers.some((p) => p.ws === ws)) return;
    if (!a.started) {
      if (m.type === "swap") {
        const id = slots.find((i) => i % 2 !== a.id % 2 && !peers.some((p) => p.id === i));
        if (id === undefined) return send(ws, { type: "teamFull" });
        ws.serializeAttachment({ ...a, id });
        this.lobby(this.peers());
      } else if (a.host && m.type === "start") {
        for (const p of peers) {
          p.ws.serializeAttachment({ host: p.host, id: p.id, started: true });
          send(p.ws, { type: "start" });
        }
      }
      return;
    }
    if (a.host && m.type === "frame") {
      for (const p of peers) if (!p.host) send(p.ws, raw);
    } else if (!a.host && m.type === "input") {
      send(owner.ws, {
        type: "input",
        id: a.id,
        x: m.x,
        y: m.y,
        fire: !!m.fire,
        boost: !!m.boost,
        track: !!m.track,
      });
    }
  }

  webSocketClose(ws) {
    this.rates.delete(ws);
    const a = ws.deserializeAttachment();
    const others = this.peers(ws);
    if (a.host) {
      for (const p of others) {
        send(p.ws, { type: "error", reason: "left" });
        p.ws.close(1000, "host left");
      }
    } else if (a.started) {
      const owner = others.find((p) => p.host);
      if (owner) send(owner.ws, { type: "leave", id: a.id });
    } else this.lobby(others);
  }

  webSocketError(ws) {
    ws.close(1011, "socket error");
  }
}
