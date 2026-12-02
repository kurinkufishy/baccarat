// Cars for the 首都高 driving game (web/shutoko.html). Prices are chips; the server is the only place a car is bought.
export const CARS = [
  { id: "ae", price: 0 },
  { id: "kei", price: 3_000 },
  { id: "s13", price: 40_000 },
  { id: "sil", price: 50_000 },
  { id: "fd", price: 120_000 },
  { id: "alph", price: 60_000 },
  { id: "chs", price: 150_000 },
  { id: "r34", price: 800_000 },
  { id: "busA", price: 300_000 },
  { id: "busB", price: 300_000 },
  { id: "busC", price: 300_000 },
  { id: "gtr", price: 1_000_000 },
  { id: "mr", price: 30_000_000 },
];
export const FREE_CARS = CARS.filter((c) => c.price === 0).map((c) => c.id);
export const findCar = (id) => CARS.find((c) => c.id === id) || null;

/** Buses: free to drive in bus-course rooms. */
export const BUS_CARS = ["busA", "busB", "busC"];
