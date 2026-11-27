import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import "./TripCard.css";

const TripCard = (props) => {
    return (
        <article className="trip-card">
            <div className="trip-card-header">
                <div>
                    <h3 className="trip-card-title">{props.riverName}</h3>
                    <p className="trip-date">
                        {new Date(props.date).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        })}
                    </p>
                </div>
                <span
                    className={props.favorited ? "favorite active" : "favorite"}
                >
                    <FontAwesomeIcon icon={faStar} />
                </span>
            </div>
            <p className="trip-notes">{props.notes ?? "No notes recorded"}</p>
            <div className="trip-card-footer">
                <span className={`grade grade-${props.difficulty}`}>
                    {props.difficulty}
                </span>
            </div>
        </article>
    );
};

export default TripCard;
