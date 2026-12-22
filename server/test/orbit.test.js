import { readdirSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { Miniflare, convertV4MiniflareOptions } from "miniflare";

test("STAR RIFT WebSocket lobby and host relay", { timeout: 25000 }, async (t) => {
  const origin = "https://kurinkufishy.github.io";
  const mf = new Miniflare(
    convertV4MiniflareOptions({
      workers: [
        {
          name: "baccarat-server",
          modules: [
            "index.js",
            ...readdirSync("src").filter((name) => name.endsWith(".js") && name !== "index.js"),
          ].map((name) => ({ type: "ESModule", path: "src/" + name })),
          compatibilityDate: "2026-06-01",
          bindings: { ALLOWED_ORIGINS: origin },
          durableObjects: { ORBIT: { className: "OrbitRoom", useSQLite: true } },
        },
      ],
    }),
  );
  t.after(() => mf.dispose());
  const request = (query, source = origin) =>
    mf.dispatchFetch("https://worker.local/orbit?room=" + query, {
      headers: { Upgrade: "websocket", Origin: source },
    });
  assert.equal((await request("123")).status, 400);
  assert.equal((await request("123456", "https://example.org")).status, 403);
  async function connect(query = "123456") {
    const response = await request(query);
    assert.equal(response.status, 101);
    const ws = response.webSocket;
    const messages = [],
      waiters = [];
    ws.addEventListener("message", (e) => {
      const m = JSON.parse(e.data);
      if (waiters.length) waiters.shift()(m);
      else messages.push(m);
    });
    ws.accept();
    return {
      send: (m) => ws.send(JSON.stringify(m)),
      close: () => ws.close(1000),
      next: () =>
        messages.length
          ? Promise.resolve(messages.shift())
          : new Promise((resolve) => waiters.push(resolve)),
    };
  }
  async function rejected(query, reason) {
    const peer = await connect(query);
    assert.deepEqual(await peer.next(), { type: "error", reason });
    peer.close();
  }
  const create = "123456&create=1";
  await rejected("123456", "missing");
  const host = await connect(create);
  assert.deepEqual(await host.next(), { type: "room", id: 0, seats: [0] });
  await rejected(create, "taken");
  await rejected("654321", "missing");
  const players = [host];
  for (let id = 1; id < 8; id++) {
    players.push(await connect());
    for (const [n, p] of players.entries()) {
      const m = await p.next();
      assert.equal(m.id, n);
      assert.equal(m.seats.length, players.length);
    }
  }
  await rejected("123456", "full");
  const guest = players[1];
  guest.send({ type: "swap" });
  assert.equal((await guest.next()).type, "teamFull");
  players.pop().close();
  for (const p of players) assert.equal((await p.next()).seats.length, 7);
  host.send({ type: "swap" });
  for (const p of players) assert.ok((await p.next()).seats.includes(7));
  guest.send({ type: "start" });
  guest.send({ type: "swap" });
  for (const p of players) assert.ok((await p.next()).seats.includes(0));
  host.send({ type: "start" });
  for (const p of players) assert.equal((await p.next()).type, "start");
  await rejected("123456", "started");
  guest.send({ type: "input", id: 7, x: 1, y: 0, fire: true });
  assert.deepEqual(await host.next(), {
    type: "input",
    id: 0,
    x: 1,
    y: 0,
    fire: true,
    boost: false,
    track: false,
  });
  guest.send({ type: "frame", g: "unexpected" });
  host.send({ type: "frame", g: { time: 170 }, fx: [] });
  for (const p of players.slice(1)) assert.equal((await p.next()).g.time, 170);
  guest.close();
  assert.deepEqual(await host.next(), { type: "leave", id: 0 });
  host.close();
  for (const p of players.slice(2)) {
    assert.equal((await p.next()).reason, "left");
    p.close();
  }
});
