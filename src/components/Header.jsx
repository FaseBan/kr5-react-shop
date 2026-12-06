import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function Header() {
  const { totals, theme, toggleTheme } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link';

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${menuOpen ? 'site-header--menu-open' : ''}`}>
      <div className="container site-header__inner">
        <Link className="logo" to="/" onClick={closeMenu}>
          <img className="logo__image" src="/images/logo.svg" alt="" width="38" height="38" />
          <span className="logo__text">Листок</span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? '✕ Закрыть' : '☰ Меню'}
        </button>

        <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} id="main-nav" aria-label="Основное меню">
          <ul className="site-nav__list">
            <li>
              <NavLink className={navClass} to="/" end onClick={closeMenu}>
                Главная
              </NavLink>
            </li>
            <li>
              <NavLink className={navClass} to="/catalog" onClick={closeMenu}>
                Каталог
              </NavLink>
            </li>
            <li>
              <NavLink className={navClass} to="/order" onClick={closeMenu}>
                Оформить заявку
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? '☀ Светлая' : '☾ Тёмная'}
          </button>
          <NavLink className="button button--small cart-btn" to="/cart" onClick={closeMenu}>
            Корзина <span className="badge-count">{totals.totalCount}</span>
          </NavLink>
        </div>
      </div>
    </header>
  );
}
