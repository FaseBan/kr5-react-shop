import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';
import { useShop } from '../context/ShopContext';

export default function HomePage() {
  const { favoriteIds, addToCart, toggleFavorite } = useShop();
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    getProducts(controller.signal)
      .then((list) => {
        setPopular(list.filter((item) => item.isPopular));
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не удалось загрузить популярные сорта.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <div className="container">
      <section className="hero">
        <div className="hero__content">
          <span className="eyebrow">Свежий урожай весны 2026 · React SPA</span>
          <h1 className="hero__title">Настоящий китайский чай — от плантации до вашей чашки</h1>
          <p className="hero__text">
            Прямые поставки из Фуцзяни и Юньнани. Выбирайте сорта в интерактивном каталоге,
            добавляйте в корзину и оформляйте заявку онлайн.
          </p>
          <div className="button-group">
            <Link className="button" to="/catalog">
              Перейти в каталог
            </Link>
            <Link className="button button--secondary" to="/order">
              Оформить заявку
            </Link>
          </div>
        </div>
        <div className="hero__media">
          <img
            className="hero__image"
            src="/images/hero-640.webp"
            alt="Чашка ароматного китайского чая с листьями"
            width="520"
            height="420"
          />
        </div>
      </section>

      <section className="section">
        <div className="section__header">
          <div>
            <h2>Популярные сорта</h2>
            <p className="section__subtitle">Выбор наших постоянных покупателей.</p>
          </div>
          <Link className="button button--small button--secondary" to="/catalog">
            Весь каталог →
          </Link>
        </div>

        <ProductList
          products={popular}
          loading={loading}
          error={error}
          favoriteIds={favoriteIds}
          onRetry={() => setReloadKey((k) => k + 1)}
          onAddToCart={addToCart}
          onToggleFavorite={toggleFavorite}
        />
      </section>

      <section className="section">
        <h2>Категории чая</h2>
        <div className="category-cards">
          <Link className="cat-card" to="/category/green">Зелёный чай</Link>
          <Link className="cat-card" to="/category/oolong">Улун</Link>
          <Link className="cat-card" to="/category/puer">Пуэр</Link>
          <Link className="cat-card" to="/category/red">Красный чай</Link>
          <Link className="cat-card" to="/category/white">Белый чай</Link>
        </div>
      </section>
    </div>
  );
}
