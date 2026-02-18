function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="confirm-dialog__icon">
          <span>!</span>
        </div>
        <h3 className="confirm-dialog__title">{title || "Are you sure?"}</h3>
        <p className="confirm-dialog__message">
          {message || "You won't be able to revert this!"}
        </p>
        <div className="confirm-dialog__actions">
          <button onClick={onClose} className="btn btn--outline">
            Cancel
          </button>

          <button onClick={onConfirm} className="btn btn--danger">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
