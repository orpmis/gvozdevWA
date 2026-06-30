import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { gamesApi } from '../api/gamesApi';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorModal } from '../components/common/ErrorModal';

export function GameDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadGame = async () => {
      try {
        const response = await gamesApi.getGameById(id);
        setGame(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Игра не найдена');
      } finally {
        setLoading(false);
      }
    };
    loadGame();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Вы уверены, что хотите удалить эту игру?')) return;
    try {
      await gamesApi.deleteGame(id);
      navigate('/');
    } catch (err) {
      setError('Не удалось удалить игру');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (error) {
    return (
      <main className="section">
        <div className="container">
          <div className="notification is-danger">
            <p>{error}</p>
            <Link to="/" className="button is-light mt-3">
              Вернуться к списку
            </Link>
          </div>
        </div>
      </main>
    );
  }
  if (!game) return <div>Игра не найдена</div>;

  const coverImage = game.coverImageUrl || 'https://picsum.photos/seed/default/400/500';

  return (
    <main className="section">
      <div className="container">
        <div className="columns is-vcentered">
          <div className="column is-4">
            <figure className="image is-3by4">
              <img 
                src={coverImage} 
                alt={game.title}
                onError={(e) => {
                  e.target.src = 'https://picsum.photos/seed/placeholder/400/500';
                }}
              />
            </figure>
          </div>
          <div className="column is-8">
            <h1 className="title is-1">{game.title}</h1>
            <p className="subtitle is-4">
              <span className="tag is-warning">⭐ {game.rating?.toFixed(1) || '0'}</span>
              <span className="tag is-info">{game.platform}</span>
              <span className="tag is-light">{game.genre}</span>
              <span className="tag is-light">{game.releaseYear}</span>
            </p>
            <div className="content">
              <h3>Описание</h3>
              <p>{game.description || 'Описание отсутствует'}</p>
            </div>
            <div className="buttons">
              <Link to="/" className="button is-dark">
                <i className="fas fa-arrow-left"></i> Назад
              </Link>
              <button onClick={handleDelete} className="button is-danger">
                <i className="fas fa-trash"></i> Удалить
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}