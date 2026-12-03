// Cars for the 首都高 game (carBuy) and the pure driving-room helpers.
import test from "node:test";
import assert from "node:assert/strict";
import { Core, freshData } from "../src/core.js";
import * as G from "../src/game.js";
import { CARS } from "../src/cars.js";
import { cleanRoom, cleanCourse, cleanMeta, cleanState, cleanMdl, cleanChunk, cleanLiv, cleanPlate, newRace, raceOpen, finishRace, DRIVE, MDL } from "../src/drive-core.js";

const no = (fn, re) => assert.throws(fn, (e) => e.constructor.name === "GameError" && (!re || re.test(e.message)));

test("carBuy takes chips once and keeps the car", () => {
  const core = new Core(freshData());
  const act = (type, uid, m = {}) => core.handle(uid, uid + "@example.com", type, m, 1000);
  no(() => act("carBuy", "x", { car: "kei" }), /参加/);
  act("join", "a", { name: "あきら" });
  const kei = CARS.find((c) => c.id === "kei").price;
  no(() => act("carBuy", "a", { car: "nope" }), /ない/);
  no(() => act("carBuy", "a", { car: 5 }), /ない/);
  no(() => act("carBuy", "a", { car: "ae" }), /持ってる/);
  no(() => act("carBuy", "a", { car: "mr" }), /足りない/);
  assert.equal(core.d.players.a.chips, G.START);
  const r = act("carBuy", "a", { car: "kei" });
  assert.deepEqual(r.cars, ["kei"]);
  assert.equal(core.d.players.a.chips, G.START - kei);
  no(() => act("carBuy", "a", { car: "kei" }), /持ってる/);
  assert.equal(core.d.players.a.chips, G.START - kei);
  assert.ok(core.changed.has("p:a"));
});

test("course ids from the client are cleaned", () => {
  assert.equal(cleanCourse("c2"), "c2");
  assert.equal(cleanCourse("full"), "full");
  assert.equal(cleanCourse("Full"), null);
  assert.equal(cleanCourse("a/b"), null);
  assert.equal(cleanCourse(""), null);
  assert.equal(cleanCourse(null), null);
});

test("room names, meta and car state are cleaned", () => {
  assert.equal(cleanRoom("main"), "main");
  assert.equal(cleanRoom("a b"), null);
  assert.equal(cleanRoom("main~daikoku"), "main~daikoku");
  assert.equal(cleanRoom("main~"), null);
  assert.equal(cleanRoom("main~Dai koku"), null);
  assert.equal(cleanRoom("x".repeat(17)), null);
  assert.deepEqual(cleanMeta({ name: " <b>たろう</b> ", car: "gtr", paint: 2 }, ["gtr"]), { name: "bたろう/b", car: "gtr", paint: 2, mdl: null, liv: null, plate: "" });
  assert.equal(cleanMeta({ name: "", car: "gtr" }, []).car, "ae"); // not owned -> free car
  assert.equal(cleanMeta({ car: "zzz", paint: 99 }, []).paint, 0);
  const ok = [1, 2, 3, 0.5, 10, -10, 0.1, 6000, 0, 1, 1234.5, 3];
  assert.deepEqual(cleanState(ok), ok);
  assert.equal(cleanState(ok.slice(1)), null);
  assert.equal(cleanState([...ok.slice(0, 11), NaN]), null);
  assert.equal(cleanState([...ok.slice(0, 7), 1e9, ...ok.slice(8)]), null);
});

test("races: grid, finish order, no early or double finishes", () => {
  const t0 = 1_000_000;
  const r = newRace(t0, ["a", "b", "c"], 99);
  assert.equal(r.laps, DRIVE.MAX_LAPS);
  assert.ok(raceOpen(r, t0));
  const start = r.startAt;
  assert.equal(finishRace(r, "a", "A", 300, start + 10_000), false); // too early
  assert.equal(finishRace(r, "z", "Z", 300, start + 400_000), false); // not on the grid
  assert.equal(finishRace(r, "b", "B", 320, start + 330_000), true);
  assert.equal(finishRace(r, "a", "A", 300, start + 330_000), true);
  assert.equal(finishRace(r, "a", "A", 200, start + 330_000), false);
  assert.deepEqual(r.results.map((x) => x.uid), ["a", "b"]);
  assert.equal(finishRace(r, "c", "C", 400, start + 410_000), true);
  assert.equal(raceOpen(r, start + 410_000), false);
});

test("shared model descriptor and chunks are validated", () => {
  assert.deepEqual(cleanMdl({ h: "0123456789abcdef", size: 1000, rot: 1, flip: 0, extra: 1 }), { h: "0123456789abcdef", size: 1000, rot: 1, flip: 0 });
  assert.equal(cleanMdl({ h: "XYZ", size: 10 }), null);
  assert.equal(cleanMdl({ h: "0123456789abcdef", size: MDL.MAX_SIZE + 1 }), null);
  assert.equal(cleanMeta({ car: "ae", mdl: { h: "0123456789abcdef", size: 5 } }, []).mdl.h, "0123456789abcdef");
  assert.deepEqual(cleanChunk({ to: "u1", h: "0123456789abcdef", i: 0, n: 2, d: "QUJD" }), { h: "0123456789abcdef", i: 0, n: 2, d: "QUJD" });
  assert.equal(cleanChunk({ to: "u1", h: "0123456789abcdef", i: 2, n: 2, d: "QUJD" }), null);
  assert.equal(cleanChunk({ to: "u1", h: "0123456789abcdef", i: 0, n: 1, d: "<script>" }), null);
  assert.equal(cleanChunk({ to: "u1", h: "0123456789abcdef", i: 0, n: 1, d: "A".repeat(MDL.CHUNK + 1) }), null);
});

test("wrap descriptor and number plate are cleaned", () => {
  assert.deepEqual(cleanLiv({ h: "0123456789abcdef", size: 1000, m: 0x1ffff }), { h: "0123456789abcdef", size: 1000, m: 0xffff });
  assert.equal(cleanLiv({ h: "0123456789abcdef", size: 9_000_000 }), null);
  assert.equal(cleanPlate("品川|300|さ|8686"), "品川|300|さ|8686");
  assert.equal(cleanPlate("<b>|300|さ|8686"), "");
  assert.equal(cleanPlate("横浜|500|わ|12a3x4"), "横浜|500|わ|1234");
  assert.equal(cleanPlate(42), "");
});
