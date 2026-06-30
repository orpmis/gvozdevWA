export function LoadingSpinner() {
    return (
      <div className="loading-indicator" style={{ display: 'flex' }}>
        <div className="loader"></div>
        <p>Загрузка...</p>
      </div>
    );
}