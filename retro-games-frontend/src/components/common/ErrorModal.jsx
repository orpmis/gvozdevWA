export function ErrorModal({ message, onClose }) {
    if (!message) return null;
  
    return (
      <div className="modal is-active">
        <div className="modal-background" onClick={onClose}></div>
        <div className="modal-card">
          <header className="modal-card-head">
            <p className="modal-card-title">⚠️ Ошибка</p>
            <button className="delete" onClick={onClose}></button>
          </header>
          <section className="modal-card-body">
            <p>{message}</p>
          </section>
          <footer className="modal-card-foot">
            <button className="button is-danger" onClick={onClose}>Закрыть</button>
          </footer>
        </div>
      </div>
    );
  }