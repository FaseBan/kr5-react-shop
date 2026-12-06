import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../utils/productUtils';

export default function ProductPage() {
  const { productId } = useParams();
  const { favoriteIds, addToCart, toggleFavorite } = useShop();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setProduct(null);

    getProductById(productId, controller.signal)
      .then((found) => setProduct(found))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не удалось загрузить данные о товаре.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [productId, reloadKey]);

  if (loading) {
    return (
      <div className="container page-block">
        <div className="state-box" aria-busy="true">
          <p>Загрузка информации о товаре…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page-block">
        <section className="state-box state-box--error" role="alert">
          <h1>Ошибка загрузки</h1>
          <p>{error}</p>
          <button className="button" type="button" onClick={() => setReloadKey((k) => k + 1)}>
            Повторить загрузку
          </button>
        </section>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container page-block">
        <section className="state-box">
          <span className="state-box__icon" aria-hidden="true">🍵</span>
          <h1>Товар не найден</h1>
          <p>Товар с идентификатором «{productId}» отсутствует в каталоге.</p>
          <Link className="button" to="/catalog">
            Вернуться в каталог
          </Link>
        </section>
      </div>
    );
  }

  const isFav = favoriteIds.includes(product.id);

  return (
    <div className="container page-block">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / <Link to="/catalog">Каталог</Link> /{' '}
        <Link to={`/category/${product.category}`}>{product.categoryLabel}</Link> /{' '}
        <span aria-current="page">{product.title}</span>
      </nav>

      <article className="product-detail">
        <div className="product-detail__media">
          <img
            className="product-detail__image"
            src={product.image}
            alt={product.title}
            width="520"
            height="360"
          />
        </div>

        <div className="product-detail__info">
          <span className="product-card__category">
            {product.categoryLabel} · ★ {product.rating.toFixed(1)}
          </span>
          <h1>{product.title}</h1>
          <p className="product-detail__desc">{product.description}</p>

          <p className="product-detail__price">
            {product.oldPrice && (
              <del className="product-card__price-old">{formatPrice(product.oldPrice)}</del>
            )}{' '}
            {formatPrice(product.price)}{' '}
            <span className="product-card__unit">/ {product.unit}</span>
          </p>

          <p className={`product-detail__stock ${!product.isAvailable ? 'product-detail__stock--out' : ''}`}>
            {product.isAvailable ? '● В наличии — отправим сегодня' : '● Временно нет в наличии'}
          </p>

          <dl className="specs-list">
            <div><dt>Регион</dt><dd>{product.region}</dd></div>
            <div><dt>Урожай</dt><dd>{product.harvest}</dd></div>
            <div><dt>Ферментация</dt><dd>{product.fermentation}</dd></div>
            <div><dt>Фасовка</dt><dd>{product.unit}</dd></div>
          </dl>

          <div className="button-group">
            <button
              type="button"
              className="button"
              disabled={!product.isAvailable}
              onClick={() => addToCart(product)}
            >
              {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
            </button>
            <button
              type="button"
              className="button button--secondary"
              onClick={() => toggleFavorite(product)}
            >
              {isFav ? '♥ В избранном' : '♡ В избранное'}
            </button>
            <Link className="button button--secondary" to={`/order?product=${encodeURIComponent(product.title)}`}>
              Оформить заявку
            </Link>
          </div>

          <p className="back-link-wrap">
            <Link to="/catalog">← Назад в каталог</Link>
          </p>
        </div>
      </article>
    </div>
  );
}
