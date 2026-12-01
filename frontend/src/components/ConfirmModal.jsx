import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import "./ConfirmModal.css";
import { useRef, useEffect } from "react";

const ConfirmModal = (props) => {
  const dialogRef = useRef(null);
  useEffect(() => {
    dialogRef.current.showModal();
  }, []);
  return (
    <dialog
      className="confirm-modal-card"
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        props.onCancel();
      }}
    >
      <FontAwesomeIcon icon={faTrash} />
      <h2 className="confirm-modal-title">{props.title}</h2>
      <p className="confirm-modal-message">{props.message}</p>
      <button
        type="button"
        className="confirm-modal-cancel-btn"
        onClick={props.onCancel}
      >
        Cancel
      </button>
      <button
        type="button"
        className="confirm-modal-confirm-btn"
        onClick={props.onConfirm}
      >
        Delete trip
      </button>
    </dialog>
  );
};

export default ConfirmModal;
