import { Link } from 'react-router-dom';

export function GameCard({ game, onDelete }) {
  const coverImage = game.coverImageUrl || 'https://picsum.photos/seed/default/300/400';

  return (
    <div className="game-card card">
      <div className="card-image">
        <figure className="image is-4by3">
          <img 
            src={coverImage} 
            alt={game.title}
            loading="lazy"
            onError={(e) => {
              e.target.src = 'https://picsum.photos/seed/placeholder/300/400';
            }}
          />
        </figure>
        <div className="game-rating">
          <span className="tag is-warning">⭐ {game.rating?.toFixed(1) || '0'}</span>
        </div>
      </div>
      <div className="card-content">
        <div className="media">
          <div className="media-content">
            <p className="title is-5">{game.title}</p>
            <p className="subtitle is-6">
              <span className="icon"><i className="fas fa-tag"></i></span>
              {game.genre} · {game.releaseYear}
            </p>
          </div>
        </div>
        <div className="content">
          <span className="tag is-info">{game.platform}</span>
          {game.description && (
            <p className="game-description">
              {game.description.substring(0, 100)}
              {game.description.length > 100 ? '...' : ''}
            </p>
          )}
        </div>
      </div>
      <footer className="card-footer">
        <Link to={`/Game/${game.id}`} className="card-footer-item">
          <i className="fas fa-eye"></i> Подробнее
        </Link>
        <button onClick={() => onDelete(game.id)} className="card-footer-item has-text-danger">
          <i className="fas fa-trash"></i> Удалить
        </button>
      </footer>
    </div>
  );
}