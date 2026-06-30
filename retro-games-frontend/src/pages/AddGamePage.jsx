import { useState } from 'react';
import { gamesApi } from '../api/gamesApi';
import { Link, useNavigate } from 'react-router-dom';

export function AddGamePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    platform: '',
    genre: '',
    releaseYear: '',
    rating: '',
    coverImageUrl: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Валидация
      const required = ['title', 'platform', 'genre', 'releaseYear', 'rating'];
      for (const field of required) {
        if (!formData[field]) {
          throw new Error(`Поле "${field}" обязательно для заполнения`);
        }
      }

      const rating = parseFloat(formData.rating);
      if (isNaN(rating) || rating < 0 || rating > 10) {
        throw new Error('Рейтинг должен быть от 0 до 10');
      }

      const data = {
        ...formData,
        releaseYear: parseInt(formData.releaseYear),
        rating: rating,
        coverImageUrl: formData.coverImageUrl || null,
        description: formData.description || null
      };

      await gamesApi.createGame(data);
      setSuccess(true);
      
      // Сброс формы
      setFormData({
        title: '',
        platform: '',
        genre: '',
        releaseYear: '',
        rating: '',
        coverImageUrl: '',
        description: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="columns is-centered">
          <div className="column is-half">
            <h1 className="title is-2 has-text-centered">➕ Добавить новую игру</h1>

            {error && (
              <div className="notification is-danger">
                <button className="delete" onClick={() => setError(null)}></button>
                {error}
              </div>
            )}

            {success && (
              <div className="notification is-success">
                <button className="delete" onClick={() => setSuccess(false)}></button>
                <p>✅ Игра успешно добавлена! <a href="/">Вернуться к списку</a></p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="field">
                <label className="label">Название *</label>
                <div className="control">
                  <input 
                    className="input" 
                    name="title"
                    type="text" 
                    placeholder="The Legend of Zelda"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Платформа *</label>
                <div className="control">
                  <input 
                    className="input" 
                    name="platform"
                    type="text" 
                    placeholder="Nintendo 64"
                    value={formData.platform}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Жанр *</label>
                <div className="control">
                  <input 
                    className="input" 
                    name="genre"
                    type="text" 
                    placeholder="Action-Adventure"
                    value={formData.genre}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Год выпуска *</label>
                <div className="control">
                  <input 
                    className="input" 
                    name="releaseYear"
                    type="number" 
                    placeholder="1998"
                    value={formData.releaseYear}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Рейтинг (0-10) *</label>
                <div className="control">
                  <input 
                    className="input" 
                    name="rating"
                    type="number" 
                    step="0.1"
                    min="0"
                    max="10"
                    placeholder="9.5"
                    value={formData.rating}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Ссылка на обложку</label>
                <div className="control">
                  <input 
                    className="input" 
                    name="coverImageUrl"
                    type="url" 
                    placeholder="https://example.com/cover.jpg"
                    value={formData.coverImageUrl}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="field">
                <label className="label">Описание</label>
                <div className="control">
                  <textarea 
                    className="textarea" 
                    name="description"
                    placeholder="Краткое описание игры..."
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                  ></textarea>
                </div>
              </div>

              <div className="field is-grouped">
                <div className="control">
                  <button 
                    type="submit" 
                    className="button is-primary"
                    disabled={loading}
                  >
                    {loading ? 'Сохранение...' : <><i className="fas fa-save"></i> Сохранить</>}
                  </button>
                </div>
                <div className="control">
                  <Link to="/" className="button is-light">
                    <i className="fas fa-times"></i> Отмена
                  </Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}