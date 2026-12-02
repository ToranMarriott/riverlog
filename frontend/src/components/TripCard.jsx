import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faTrash } from "@fortawesome/free-solid-svg-icons";
import "./TripCard.css";
import ConfirmModal from "./confirmModal";
import { useState } from "react";

const TripCard = (props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => {
    setIsModalOpen((isModalOpen) => !isModalOpen);
  };

  const favoriteBtn = () => {
    const newStatus = !props.favorited
    props.toggleFavorite(props.id, newStatus)
  };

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
        <button
          aria-label={`Favorite ${props.riverName} trip`}
          onClick={favoriteBtn}
          className={props.favorited ? "favorite active" : "favorite"}
        >
          <FontAwesomeIcon icon={faStar} />
        </button>
      </div>
      <p className="trip-notes">{props.notes ?? "No notes recorded"}</p>
      <div className="trip-card-footer">
        <span className={`grade grade-${props.difficulty}`}>
          {props.difficulty}
        </span>
        <button
          className="delete-btn"
          aria-label={`Delete ${props.riverName} trip`}
          onClick={toggleModal}
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>
      {isModalOpen && (
        <ConfirmModal
          title="Delete trip?"
          message={`Are you sure you want to delete your ${props.riverName} trip? This cannot be undone.`}
          onConfirm={() => props.onDelete(props.id)}
          onCancel={toggleModal}
        />
      )}
    </article>
  );
};

export default TripCard;
