import { describe, test, expect } from "vitest";
import { getTrips } from "../clients/tripsClient";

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
