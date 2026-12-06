import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/productUtils';

export default function ProductCard({ product, isFavorite, onAddToCart, onToggleFavorite }) {
  return (
    <article
      className={`product-card ${!product.isAvailable ? 'product-card--sold-out' : ''}`}
      data-product-id={product.id}
    >
      {product.badge && (
        <span className={`product-card__badge product-card__badge--${product.badgeType || 'default'}`}>
          {product.badge}
        </span>
      )}

      <button
        type="button"
        className={`product-card__fav ${isFavorite ? 'product-card__fav--active' : ''}`}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Убрать «${product.title}» из избранного` : `Добавить «${product.title}» в избранное`}
        onClick={() => onToggleFavorite(product)}
      >
        {isFavorite ? '♥' : '♡'}
      </button>

      <Link className="product-card__image-wrap" to={`/catalog/${product.id}`} tabIndex={-1} aria-hidden="true">
        <img
          className="product-card__image"
          src={product.image}
          alt=""
          width="320"
          height="220"
          loading="lazy"
        />
      </Link>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.categoryLabel}</span>
          <span className="product-card__rating">★ {product.rating.toFixed(1)}</span>
        </div>

        <h3 className="product-card__title">
          <Link className="product-card__title-link" to={`/catalog/${product.id}`}>
            {product.title}
          </Link>
        </h3>

        <p className="product-card__desc">{product.description}</p>

        <p className="product-card__status">
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>

        <div className="product-card__footer">
          <p className="product-card__price">
            {product.oldPrice && (
              <del className="product-card__price-old">{formatPrice(product.oldPrice)}</del>
            )}{' '}
            {formatPrice(product.price)}{' '}
            <span className="product-card__unit">/ {product.unit}</span>
          </p>

          <div className="product-card__actions">
            <button
              type="button"
              className="button button--small"
              disabled={!product.isAvailable}
              onClick={() => onAddToCart(product)}
            >
              {product.isAvailable ? 'В корзину' : 'Нет в наличии'}
            </button>
            <Link className="button button--small button--secondary" to={`/catalog/${product.id}`}>
              Подробнее
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
