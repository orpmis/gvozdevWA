import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчик.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const message = error.response.data?.message || error.response.statusText;
      console.error('API Error:', error.response.status, message);
    } else if (error.request) {
      console.error('No response from server');
    } else {
      console.error('Request error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Работа с API.
export const gamesApi = {
  getGames: (params = {}) => {
    const {
      page = 1,
      pageSize = 10,
      sortBy = 'title',
      sortOrder = 'asc',
      search = ''
    } = params;

    return apiClient.get('/Game', {
      params: { page, pageSize, sortBy, sortOrder, search }
    });
  },

  getGameById: (id) => apiClient.get(`/Game/${id}`),

  createGame: (data) => apiClient.post('/Game', data),

  updateGame: (id, data) => apiClient.put(`/Game/${id}`, data),

  deleteGame: (id) => apiClient.delete(`/Game/${id}`)
};