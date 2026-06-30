import { useState, useEffect, useCallback } from 'react';
import { gamesApi } from '../api/gamesApi';

export function useGames(initialParams = {}) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalCount: 0,
    pageSize: 10,
    hasPrevious: false,
    hasNext: false
  });
  const [params, setParams] = useState({
    page: 1,
    pageSize: 10,
    sortBy: 'title',
    sortOrder: 'asc',
    search: '',
    ...initialParams
  });

  const loadGames = useCallback(async (newParams = {}) => {
    const mergedParams = { ...params, ...newParams };
    setParams(mergedParams);
    setLoading(true);
    setError(null);

    try {
      const response = await gamesApi.getGames(mergedParams);
      const data = response.data;
      
      setGames(data.items || []);
      setPagination({
        currentPage: data.page || 1,
        totalPages: data.totalPages || 0,
        totalCount: data.totalCount || 0,
        pageSize: data.pageSize || 10,
        hasPrevious: data.hasPrevious || false,
        hasNext: data.hasNext || false
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Ошибка загрузки каталога');
      setGames([]);
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    loadGames();
  }, []);

  const changePage = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    loadGames({ ...params, page });
  };

  const changePageSize = (pageSize) => {
    loadGames({ ...params, pageSize, page: 1 });
  };

  const changeSort = (sortBy, sortOrder) => {
    loadGames({ ...params, sortBy, sortOrder, page: 1 });
  };

  const searchGames = (search) => {
    loadGames({ ...params, search, page: 1 });
  };

  const resetFilters = () => {
    loadGames({
      page: 1,
      pageSize: 10,
      sortBy: 'title',
      sortOrder: 'asc',
      search: ''
    });
  };

  const deleteGame = async (id) => {
    try {
      await gamesApi.deleteGame(id);
      await loadGames(params);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка удаления игры');
      return false;
    }
  };

  return {
    games,
    loading,
    error,
    pagination,
    params,
    loadGames,
    changePage,
    changePageSize,
    changeSort,
    searchGames,
    resetFilters,
    deleteGame,
    clearError: () => setError(null)
  };
}