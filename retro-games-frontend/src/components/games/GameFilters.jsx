import { useState, useEffect } from 'react';

export function GameFilters({ params, onSearch, onChangeSort, onChangePageSize, onReset }) {
  const [search, setSearch] = useState(params.search || '');

  useEffect(() => {
    setSearch(params.search || '');
  }, [params.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(search);
  };

  const handleReset = () => {
    setSearch('');
    onReset();
  };

  return (
    <div className="box">
      <form onSubmit={handleSearchSubmit}>
        <div className="columns is-vcentered is-multiline">
          {/* Поиск */}
          <div className="column is-4">
            <div className="field has-addons">
              <div className="control is-expanded">
                <input 
                  className="input" 
                  type="text" 
                  placeholder="🔍 Поиск по названию..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="control">
                <button type="submit" className="button is-primary">
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Сортировка */}
          <div className="column is-3">
            <div className="field">
              <div className="control">
                <div className="select is-fullwidth">
                  <select 
                    value={params.sortBy || 'title'}
                    onChange={(e) => onChangeSort(e.target.value, params.sortOrder)}
                  >
                    <option value="title">По названию</option>
                    <option value="rating">По рейтингу</option>
                    <option value="releaseYear">По году выпуска</option>
                    <option value="createdAt">По дате добавления</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Порядок сортировки */}
          <div className="column is-2">
            <div className="field">
              <div className="control">
                <div className="select is-fullwidth">
                  <select 
                    value={params.sortOrder || 'asc'}
                    onChange={(e) => onChangeSort(params.sortBy, e.target.value)}
                  >
                    <option value="asc">По возрастанию ↑</option>
                    <option value="desc">По убыванию ↓</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Количество элементов */}
          <div className="column is-2">
            <div className="field">
              <div className="control">
                <div className="select is-fullwidth">
                  <select 
                    value={params.pageSize || 10}
                    onChange={(e) => onChangePageSize(parseInt(e.target.value))}
                  >
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Сброс */}
          <div className="column is-1">
            <button 
              type="button" 
              className="button is-light is-fullwidth"
              onClick={handleReset}
            >
              <i className="fas fa-undo"></i>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}