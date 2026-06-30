import { GameCard } from './GameCard';

export function GameList({ games, onDelete }) {
  if (!games || games.length === 0) {
    return (
      <div className="notification is-warning">
        <i className="fas fa-info-circle"></i>
        Игры не найдены. Попробуйте изменить параметры поиска.
      </div>
    );
  }

  return (
    <div className="games-grid">
      {games.map(game => (
        <GameCard key={game.id} game={game} onDelete={onDelete} />
      ))}
    </div>
  );
}