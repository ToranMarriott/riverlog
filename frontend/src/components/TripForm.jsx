import "./TripForm.css";
import { useState } from "react";
import { createTrip } from "../clients/tripsClient";

const emptyTrip = {
    river_name: "",
    difficulty: "",
    date: "",
    notes: "",
};

const TripForm = (props) => {
    const [trip, setTrip] = useState(emptyTrip);

    const handleSubmit = async (event) => {
        try {
            event.preventDefault();
            await createTrip(trip);
            await props.onTripCreated();
            setTrip(emptyTrip);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <h2 className="new-trip-form-heading">Log a New Trip</h2>
            <form className="new-trip-form" onSubmit={handleSubmit}>
                <label htmlFor="river-name">River Name: </label>
                <input
                    value={trip.river_name}
                    id="river-name"
                    className="river-name"
                    placeholder="Conwy"
                    type="text"
                    onChange={(event) => {
                        setTrip({
                            ...trip,
                            river_name: event.target.value,
                        });
                    }}
                    required
                ></input>
                <label htmlFor="river-difficulty">Paddle Difficulty: </label>
                <input
                    value={trip.difficulty}
                    id="river-difficulty"
                    className="river-difficulty"
                    placeholder="5"
                    type="number"
                    min={1}
                    max={6}
                    onChange={(event) => {
                        setTrip({
                            ...trip,
                            difficulty: event.target.value,
                        });
                    }}
                    required
                ></input>
                <label htmlFor="river-date">Date of Paddle: </label>
                <input
                    value={trip.date}
                    id="river-date"
                    className="river-date"
                    type="date"
                    onChange={(event) => {
                        setTrip({
                            ...trip,
                            date: event.target.value,
                        });
                    }}
                    required
                ></input>
                <label htmlFor="river-notes">Notes: </label>
                <textarea
                    value={trip.notes}
                    id="river-notes"
                    className="river-notes"
                    placeholder="Another great paddle!"
                    onChange={(event) => {
                        setTrip({
                            ...trip,
                            notes: event.target.value,
                        });
                    }}
                ></textarea>
                <button type="submit">Add trip</button>
            </form>
        </>
    );
};

export default TripForm;
