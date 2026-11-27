const getTrips = async () => {
    const response = await fetch("http://localhost:3001/trips");
    if (!response.ok) {
        throw new Error(`Server error: status ${response.status}`);
    }
    const data = await response.json();
    return data;
};

const createTrip = async (newTrip) => {
    if (
        !newTrip.river_name ||
        !newTrip.difficulty ||
        !newTrip.date
    ) {
        throw new Error("Missing required trip fields");
    }
    const response = await fetch("http://localhost:3001/trips", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(newTrip),
    });
    if (!response.ok) {
        throw new Error(`Server error: status ${response.status}`);
    }
    const data = await response.text();
    return data;
};

export { getTrips, createTrip };
