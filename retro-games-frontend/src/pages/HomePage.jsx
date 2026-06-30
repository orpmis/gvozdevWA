import { useGames } from '../hooks/useGames';
import { GameList } from '../components/games/GameList';
import { GameFilters } from '../components/games/GameFilters';
import { Pagination } from '../components/games/Pagination';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorModal } from '../components/common/ErrorModal';

export function HomePage() {
  const {
    games,
    loading,
    error,
    pagination,
    params,
    changePage,
    changePageSize,
    changeSort,
    searchGames,
    resetFilters,
    deleteGame, 
    clearError
  } = useGames();

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить эту игру?')) return;
    await deleteGame(id);
  };

  return (
    <main className="section">
      <div className="container">
        <h1 className="title is-2 has-text-centered">🎮 Ретро-игры</h1>
        <p className="subtitle has-text-centered">Игры что поколение нулевых, вероятно, упустило</p>

        {/* Фильтры */}
        <GameFilters
          params={params}
          onSearch={searchGames}
          onChangeSort={changeSort}
          onChangePageSize={changePageSize}
          onReset={resetFilters}
        />

        {/* Список игр */}
        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            <GameList games={games} onDelete={handleDelete} />
            
            {/* Пагинация */}
            <div className="mt-5">
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                hasPrevious={pagination.hasPrevious}
                hasNext={pagination.hasNext}
                onPageChange={changePage}
              />
            </div>
          </>
        )}

        {/* Ошибка */}
        <ErrorModal message={error} onClose={clearError} />
      </div>
    </main>
  );
}