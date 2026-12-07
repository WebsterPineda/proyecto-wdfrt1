import './LoadingModal.css';

const LoadingModal = ({
                        children,
                        loading = false,
                        message = "Cargando..."
                      }) => {
  return (
    <div className="loading-section position-relative">
      <div aria-busy={loading} inert={loading}>
        {children}
      </div>

      {loading && (
        <div className="loading-section-overlay">
          <output
            className="d-flex flex-column align-items-center
                       gap-3 p-4 rounded-4 shadow-lg bg-body"
            aria-live="polite"
          >
            <div className="spinner-border text-primary" aria-hidden="true"/>

            <span className="fw-medium">
              {message}
            </span>
          </output>
        </div>
      )}
    </div>
  );
};

export {LoadingModal};
