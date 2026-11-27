const getTrips = async () => {
    const response = await fetch("http://localhost:3001/trips");
    if (!response.ok) {
        throw new Error(`Server error: status ${response.status}`);
    }
    const data = await response.json();
    return data;
};

export { getTrips };
