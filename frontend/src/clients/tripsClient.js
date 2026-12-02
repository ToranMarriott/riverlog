const BASE_URL =
  import.meta.env.MODE === "test"
    ? "http://localhost:3002"
    : "http://localhost:3001";

const getTrips = async () => {
  const response = await fetch(`${BASE_URL}/trips`);
  if (!response.ok) {
    throw new Error(`Server error: status ${response.status}`);
  }
  const data = await response.json();
  return data;
};

const createTrip = async (newTrip) => {
  if (!newTrip.river_name || !newTrip.difficulty || !newTrip.date) {
    throw new Error("Missing required trip fields");
  }
  const response = await fetch(`${BASE_URL}/trips`, {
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

const deleteTrip = async (id) => {
  if (!Number.isInteger(id)) {
    throw new Error("ID must be a number");
  }
  const response = await fetch(`${BASE_URL}/trips/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(`Server error: status ${response.status}`);
  }
  const data = await response.text();
  return data;
};

const favoriteTrip = async (id, status) => {
  const response = await fetch(`${BASE_URL}/trips/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ "favorited": status }),
  });
  if (!response.ok) {
    throw new Error(`Server error: status ${response.status}`);
  }
  const data = await response.text();
  return data;
};

export { getTrips, createTrip, deleteTrip, favoriteTrip };
