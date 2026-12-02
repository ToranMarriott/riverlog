const request = require("supertest");
const { app } = require("../app.js");
const { pool } = require("../db.js");
const resetDb = require("./helpers/resetDb.js");
const fs = require("node:fs");
const path = require("node:path");

describe("app", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await pool.end();
  });

  describe("GET /trips", () => {
    test("GET returns an array of all trip objects", async () => {
      const response = await request(app).get("/trips");
      expect(response.status).toBe(200);
      expect(response.body).toEqual([
        {
          id: 1,
          river_name: "Tryweryn",
          difficulty: 4,
          date: new Date("2026-11-21").toISOString(),
          notes: "Great water levels",
          favorited: true,
        },
        {
          id: 2,
          river_name: "Dart",
          difficulty: 3,
          date: new Date("2026-11-14").toISOString(),
          notes: "Paddled the loop",
          favorited: false,
        },
        {
          id: 3,
          river_name: "Wye",
          difficulty: 2,
          date: new Date("2026-11-07").toISOString(),
          notes: null,
          favorited: false,
        },
      ]);
    });
  });

  describe("POST /trips", () => {
    test("POST adds a new trip to the database and returns confirmation", async () => {
      const response = await request(app).post("/trips").send({
        river_name: "Dee",
        difficulty: 3,
        date: "2026-11-30",
        notes: "Great coaching session at serpents!",
      });
      const allTrips = await request(app).get("/trips");
      expect(response.status).toBe(201);
      expect(response.text).toEqual("Dee trip added successfully!");
      expect(allTrips.body).toEqual([
        {
          id: 1,
          river_name: "Tryweryn",
          difficulty: 4,
          date: new Date("2026-11-21").toISOString(),
          notes: "Great water levels",
          favorited: true,
        },
        {
          id: 2,
          river_name: "Dart",
          difficulty: 3,
          date: new Date("2026-11-14").toISOString(),
          notes: "Paddled the loop",
          favorited: false,
        },
        {
          id: 3,
          river_name: "Wye",
          difficulty: 2,
          date: new Date("2026-11-07").toISOString(),
          notes: null,
          favorited: false,
        },
        {
          id: 4,
          river_name: "Dee",
          difficulty: 3,
          date: new Date("2026-11-30").toISOString(),
          notes: "Great coaching session at serpents!",
          favorited: false,
        },
      ]);
    });

    test("POST returns 400 when river name is empty", async () => {
      const response = await request(app).post("/trips").send({
        river_name: "",
        difficulty: 5,
        date: "2026-11-18",
      });
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(400);
      expect(response.text).toEqual("Missing required fields");
    });

    test("POST returns 400 when river difficulty is null", async () => {
      const response = await request(app).post("/trips").send({
        river_name: "Conwy",
        difficulty: null,
        date: "2026-11-18",
      });
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(400);
      expect(response.text).toEqual("Missing required fields");
    });

    test("POST returns 400 when date is empty", async () => {
      const response = await request(app).post("/trips").send({
        river_name: "Conwy",
        difficulty: 5,
        date: "",
      });
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(400);
      expect(response.text).toEqual("Missing required fields");
    });
  });

  describe("DELETE /trips/:id", () => {
    test("DELETE removes a trip from the database and returns confirmation", async () => {
      const response = await request(app).delete("/trips/1");
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(2);
      expect(tripsArray.body.some((trip) => trip.id === 1)).toEqual(false);
      expect(response.status).toBe(200);
      expect(response.text).toEqual("Trip deleted successfully!");
    });

    test("DELETE returns 404 when id not in database and returns message", async () => {
      const response = await request(app).delete("/trips/4");
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(404);
      expect(response.text).toEqual("Trip does not exist");
    });
  });

  describe("PATCH /trips/:id", () => {
    test("PATCH updates favorite boolean to true in database and returns message", async () => {
      const response = await request(app).patch("/trips/3").send({
        favorited: true
      })
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body[2]["favorited"]).toEqual(true)
      expect(response.status).toBe(200)
      expect(response.text).toEqual("Successfully favorited trip")
    })

    test("PATCH updates favorite boolean to false in database and returns message", async () => {
      const response = await request(app).patch("/trips/1").send({
        favorited: false
      })
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body[0]["favorited"]).toEqual(false)
      expect(response.status).toBe(200)
      expect(response.text).toEqual("Successfully unfavorited trip")
    })

    test("PATCH returns 404 when id not in database and returns message", async () => {
      const response = await request(app).patch("/trips/4").send({
        favorited: true
      })
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(404)
      expect(response.text).toEqual("Trip does not exist")
    })

    test("PATCH returns 400 when id not valid and returns message", async () => {
      const response = await request(app).patch("/trips/abc").send({
        favorited: true
      })
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(400)
      expect(response.text).toEqual("Trip id must be a number")
    })

    test("PATCH returns 400 when favorited param not valid and returns message", async () => {
      const response = await request(app).patch("/trips/3").send({
        favorited: 1
      })
      const tripsArray = await request(app).get("/trips");
      expect(tripsArray.body).toHaveLength(3);
      expect(response.status).toBe(400)
      expect(response.text).toEqual("Favorited parameter must be a boolean")
    })
  })
});
