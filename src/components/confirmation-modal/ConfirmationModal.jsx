import {useEffect, useRef, useState} from "react";
import "./ConfirmationModal.css";

export function ConfirmationModal({title, message, confirmLabel = "Confirmar", confirmingLabel = "Procesando...", onConfirm, onCancel, onConfirmed}) {
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  async function confirm() {
    if (processing) {
      return;
    }
    setProcessing(true);
    setError("");
    try {
      await onConfirm();
      onConfirmed();
    } catch (requestError) {
      console.error("Confirmation action failed", requestError);
      setError("No se pudo completar la acción. Intenta de nuevo.");
    } finally {
      setProcessing(false);
    }
  }

  return <dialog ref={dialogRef} className="modal d-block confirmation-modal" aria-labelledby="confirmation-title" aria-describedby="confirmation-message" onKeyDown={event => {
    if (event.key === "Escape" && !processing) {
      event.preventDefault();
      onCancel();
    }
  }}>
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content confirmation-modal__content">
        <div className="modal-header">
          <h2 id="confirmation-title" className="modal-title fs-5">{title}</h2>
        </div>
        <div className="modal-body">
          <p id="confirmation-message">{message}</p>
          {error && <p role="alert" className="alert alert-danger mb-0">{error}</p>}
        </div>
        <div className="modal-footer">
          <button autoFocus type="button" className="btn btn-secondary" onClick={onCancel} disabled={processing}>Cancelar</button>
          <button type="button" className="btn btn-danger" onClick={confirm} disabled={processing}>{processing ? confirmingLabel : confirmLabel}</button>
        </div>
      </div>
    </div>
  </dialog>;
}
