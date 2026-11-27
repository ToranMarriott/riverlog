import "./App.css";
import { getTrips } from "./clients/tripsClient";
import { useState, useEffect } from "react";
import TripCard from "./components/TripCard.jsx";
import TripForm from "./components/TripForm.jsx";

function App() {
    const [trips, setTrips] = useState([]);
    const loadTrips = async () => {
        const tripData = await getTrips();
        setTrips(tripData);
    };
    useEffect(() => {
        getTrips().then(setTrips);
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
                <div className="new-trip-section">
                    <TripForm onTripCreated={loadTrips} />
                </div>
            </main>
        </>
    );
}

export default App;
