import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <Link className="logo logo--light" to="/">
            <img className="logo__image" src="/images/logo.svg" alt="" width="36" height="36" />
            <span className="logo__text">Листок</span>
          </Link>
          <p className="site-footer__text">
            Чайная лавка китайского чая. SPA-приложение на React + Vite + React Router.
          </p>
        </div>
        <nav aria-label="Навигация в подвале">
          <h2 className="site-footer__title">Разделы</h2>
          <ul className="site-footer__list">
            <li><Link className="site-footer__link" to="/">Главная</Link></li>
            <li><Link className="site-footer__link" to="/catalog">Каталог</Link></li>
            <li><Link className="site-footer__link" to="/cart">Корзина</Link></li>
            <li><Link className="site-footer__link" to="/order">Оформить заявку</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="site-footer__title">Категории</h2>
          <ul className="site-footer__list">
            <li><Link className="site-footer__link" to="/category/green">Зелёный чай</Link></li>
            <li><Link className="site-footer__link" to="/category/oolong">Улун</Link></li>
            <li><Link className="site-footer__link" to="/category/puer">Пуэр</Link></li>
            <li><Link className="site-footer__link" to="/category/red">Красный и белый</Link></li>
          </ul>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>© 2026 Чайная лавка «Листок»</span>
        <span>Учебный проект · Контрольная работа №5 (React SPA)</span>
      </div>
    </footer>
  );
}
