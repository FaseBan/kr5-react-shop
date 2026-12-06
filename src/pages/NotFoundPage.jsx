import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container page-block">
      <section className="state-box">
        <span className="state-box__code">404</span>
        <h1>Страница не найдена</h1>
        <p>Запрошенный маршрут не существует. Возможно, ссылка устарела или введена с опечаткой.</p>
        <div className="button-group">
          <Link className="button" to="/">
            На главную
          </Link>
          <Link className="button button--secondary" to="/catalog">
            Открыть каталог
          </Link>
        </div>
      </section>
    </div>
  );
}
