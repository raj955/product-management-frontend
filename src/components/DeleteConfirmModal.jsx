export default function DeleteConfirmModal({
  show,
  onClose,
  onConfirm,
  title = "Confirm Delete",
  message = "Are you sure you want to delete this record?"
}) {
  if (!show) return null;

  return (
    <div className="modal show fade d-block" style={{ background: "#00000070" }}>
      <div className="modal-dialog modal-sm modal-dialog-centered">
        <div className="modal-content">

          <div className="modal-header bg-danger text-white">
            <h6 className="modal-title">{title}</h6>
            <button className="btn-close btn-close-white" onClick={onClose}></button>
          </div>

          <div className="modal-body text-center">
            <p className="mb-0">{message}</p>
          </div>

          <div className="modal-footer justify-content-center">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={onConfirm}>
              Yes, Delete
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}