const { all, create, remove } = require("../repositories/tripRepository");
const { pool } = require("../db.js");
const resetDb = require("./helpers/resetDb.js");

describe("tripRespository", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await pool.end();
  });

  describe("all()", () => {
    test("all() returns all trips from the test database", async () => {
      const trips = await all();
      expect(trips).toEqual([
        {
          id: 1,
          river_name: "Tryweryn",
          difficulty: 4,
          date: new Date("2026-11-21"),
          notes: "Great water levels",
          favorited: true,
        },
        {
          id: 2,
          river_name: "Dart",
          difficulty: 3,
          date: new Date("2026-11-14"),
          notes: "Paddled the loop",
          favorited: false,
        },
        {
          id: 3,
          river_name: "Wye",
          difficulty: 2,
          date: new Date("2026-11-07"),
          notes: null,
          favorited: false,
        },
      ]);
    });
  });

  describe("create()", () => {
    test("create() returns a confirmation message having added the new trip to the database", async () => {
      const result = await create({
        river_name: "Dee",
        difficulty: 3,
        date: "2026-11-30",
        notes: "Great coaching session at serpents!",
      });
      const trips = await all();
      expect(trips).toEqual([
        {
          id: 1,
          river_name: "Tryweryn",
          difficulty: 4,
          date: new Date("2026-11-21"),
          notes: "Great water levels",
          favorited: true,
        },
        {
          id: 2,
          river_name: "Dart",
          difficulty: 3,
          date: new Date("2026-11-14"),
          notes: "Paddled the loop",
          favorited: false,
        },
        {
          id: 3,
          river_name: "Wye",
          difficulty: 2,
          date: new Date("2026-11-07"),
          notes: null,
          favorited: false,
        },
        {
          id: 4,
          river_name: "Dee",
          difficulty: 3,
          date: new Date("2026-11-30"),
          notes: "Great coaching session at serpents!",
          favorited: false,
        },
      ]);
      expect(result).toEqual("Dee trip added successfully!");
    });
  });

  describe("remove()", () => {
    test("remove() returns a confirmation message having removed the trip with matching id from the database", async () => {
      const result = await remove(1);
      const trips = await all();
      expect(trips).toEqual([
        {
          id: 2,
          river_name: "Dart",
          difficulty: 3,
          date: new Date("2026-11-14"),
          notes: "Paddled the loop",
          favorited: false,
        },
        {
          id: 3,
          river_name: "Wye",
          difficulty: 2,
          date: new Date("2026-11-07"),
          notes: null,
          favorited: false,
        },
      ]);
      expect(result).toEqual("Trip deleted successfully!");
    });
  });

  describe("remove()", () => {
    test("remove() returns a failed message having attempted to remove a trip with an id that doesn't exist", async () => {
      const result = await remove(4);
      const trips = await all();
      expect(trips).toEqual([
        {
          id: 1,
          river_name: "Tryweryn",
          difficulty: 4,
          date: new Date("2026-11-21"),
          notes: "Great water levels",
          favorited: true,
        },
        {
          id: 2,
          river_name: "Dart",
          difficulty: 3,
          date: new Date("2026-11-14"),
          notes: "Paddled the loop",
          favorited: false,
        },
        {
          id: 3,
          river_name: "Wye",
          difficulty: 2,
          date: new Date("2026-11-07"),
          notes: null,
          favorited: false,
        },
      ]);
      expect(result).toEqual("Trip does not exist");
    });
  });
});
