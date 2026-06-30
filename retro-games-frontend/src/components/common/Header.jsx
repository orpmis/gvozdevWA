import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header>
      <nav className="navbar is-dark" role="navigation">
        <div className="container">
          <div className="navbar-brand">
            <Link to="/" className="navbar-item">
              <span className="icon"><i className="fas fa-gamepad"></i></span>
              <span className="title is-5 has-text-white">🎮 RetroGames</span>
            </Link>
            <button className="navbar-burger" aria-label="menu">
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </button>
          </div>
          <div className="navbar-menu">
            <div className="navbar-end">
              <Link to="/add" className="navbar-item">
                <span className="icon"><i className="fas fa-plus"></i></span>
                <span>Добавить игру</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}