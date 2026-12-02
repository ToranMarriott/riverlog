import { describe, test, expect, beforeEach } from "vitest";
import {
  getTrips,
  createTrip,
  deleteTrip,
  favoriteTrip,
} from "../clients/tripsClient";
import resetDb from "../../../backend/tests/helpers/resetDb";

describe("tripsClient", () => {
  beforeEach(resetDb);

  describe("getTrips", () => {
    test("getTrips fetches and returns trip data", async () => {
      const tripsData = await getTrips();
      expect(tripsData).toEqual([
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

  describe("createTrip", () => {
    test("createTrip creates a new trip and adds it to the db", async () => {
      const newTrip = {
        river_name: "Conwy",
        difficulty: 5,
        date: "2026-11-30",
        notes: "Another great paddle!",
      };
      const result = await createTrip(newTrip);
      expect(result).toEqual("Conwy trip added successfully!");
      const tripsData = await getTrips();
      expect(tripsData).toEqual([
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
          river_name: "Conwy",
          difficulty: 5,
          date: new Date("2026-11-30").toISOString(),
          notes: "Another great paddle!",
          favorited: false,
        },
      ]);
    });
  });

  describe("deleteTrip", () => {
    test("deleteTrip removes a trip from the db from it's id", async () => {
      const result = await deleteTrip(1);
      expect(result).toEqual("Trip deleted successfully!");
      const tripsData = await getTrips();
      expect(tripsData).toEqual([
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

  describe("favoriteTrip", () => {
    test("favoriteTrip updates the row with the provided id to favorite = true", async () => {
      const result = await favoriteTrip(2, true);
      expect(result).toEqual("Successfully favorited trip");
      const tripsData = await getTrips();
      expect(tripsData).toEqual([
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
          favorited: true,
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

    test("favoriteTrip updates the row with the provided id to favorite = false", async () => {
      const result = await favoriteTrip(1, false);
      expect(result).toEqual("Successfully unfavorited trip");
      const tripsData = await getTrips();
      expect(tripsData).toEqual([
        {
          id: 1,
          river_name: "Tryweryn",
          difficulty: 4,
          date: new Date("2026-11-21").toISOString(),
          notes: "Great water levels",
          favorited: false,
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
});
