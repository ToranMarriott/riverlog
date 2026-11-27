import "./App.css";
import { getTrips } from "./clients/tripsClient";
import { useState, useEffect } from "react";
import TripCard from "./components/TripCard.jsx";

function App() {
    const [trips, setTrips] = useState([]);
    useEffect(() => {
        const loadTrips = async () => {
            const tripData = await getTrips();
            setTrips(tripData);
        };

        loadTrips();
    }, []);
    return (
        <>
            <header className="app-header">
                <div className="header-content">
                    <div className="brand">RiverLog</div>
                </div>
            </header>
            <main className="main-content">
                <div className="page-heading">
                    <h1>Your Adventures</h1>
                    <p>Life is better on the water</p>
                </div>
                <h2 className="section-heading">Trip History</h2>
                <div className="trip-grid">
                    {trips.map((trip) => {
                        return (
                            <TripCard
                                key={trip.id}
                                id={trip.id}
                                riverName={trip.river_name}
                                difficulty={trip.difficulty}
                                date={trip.date}
                                notes={trip.notes}
                                favorited={trip.favorited}
                            />
                        );
                    })}
                </div>
            </main>
        </>
    );
}

export default App;
