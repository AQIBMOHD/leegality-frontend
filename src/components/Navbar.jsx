import { Link } from 'react-router-dom'

export default function Navbar({ searchValue, onSearchChange }) {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <button type="button" className="navbar__menu-btn" aria-label="Menu">
          ☰
        </button>

        <Link to="/" className="navbar__logo">
          ShopEase
        </Link>

        <div className="navbar__search-wrapper">
          {onSearchChange && (
            <>
              <span className="navbar__search-icon">🔍</span>
              <input
                type="search"
                className="navbar__search"
                placeholder="Search products..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </>
          )}
        </div>

        <div className="navbar__icons" aria-hidden="true">
          <span className="navbar__icon">🛒</span>
          <span className="navbar__icon">🕒</span>
          <span className="navbar__icon">👤</span>
        </div>
      </div>
    </header>
  )
}

