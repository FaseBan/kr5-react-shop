import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../utils/productUtils';

export default function CartPage() {
  const { cartItems, totals, updateQuantity, removeFromCart, clearCart, applyPromoCode } = useShop();
  const [promoInput, setPromoInput] = useState(totals.promoCode || '');
  const [promoFeedback, setPromoFeedback] = useState({ text: totals.promoLabel || '', isError: false });

  const handlePromoSubmit = (event) => {
    event.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback({ text: res.message, isError: !res.ok });
  };

  return (
    <div className="container page-block">
      <header className="page-header">
        <h1>Корзина</h1>
        <p className="section__subtitle">
          Управление составом заказа. Попробуйте промокоды <code>TEA10</code> или <code>LISTOK15</code>.
        </p>
      </header>

      {cartItems.length === 0 ? (
        <section className="state-box">
          <span className="state-box__icon" aria-hidden="true">🛒</span>
          <h2>Корзина пуста</h2>
          <p>Добавьте понравившиеся сорта чая из каталога — состояние сохраняется в localStorage.</p>
          <Link className="button" to="/catalog">
            Перейти в каталог
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-list" aria-label="Товары в корзине">
            {cartItems.map((item) => (
              <article key={item.id} className="cart-item">
                <img className="cart-item__img" src={item.image} alt={item.title} width="90" height="62" />
                <div className="cart-item__info">
                  <Link className="cart-item__title" to={`/catalog/${item.id}`}>
                    {item.title}
                  </Link>
                  <p className="cart-item__meta">
                    {item.categoryLabel} · {item.unit} · {formatPrice(item.price)}
                  </p>
                </div>
                <div className="cart-item__qty">
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label={`Уменьшить количество «${item.title}»`}
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    −
                  </button>
                  <span className="qty-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    aria-label={`Увеличить количество «${item.title}»`}
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
                <strong className="cart-item__total">{formatPrice(item.price * item.quantity)}</strong>
                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={() => removeFromCart(item.id)}
                >
                  Удалить
                </button>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Итого</h2>
            <div className="summary-row">
              <span>Товары:</span>
              <strong>{totals.totalCount} шт.</strong>
            </div>
            <div className="summary-row">
              <span>Сумма:</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.discountAmount > 0 && (
              <div className="summary-row">
                <span>Скидка ({totals.discountPercent}%):</span>
                <strong>−{formatPrice(totals.discountAmount)}</strong>
              </div>
            )}
            <div className="summary-row summary-row--total">
              <span>К оплате:</span>
              <span>{formatPrice(totals.total)}</span>
            </div>

            <form className="promo-form" onSubmit={handlePromoSubmit} noValidate>
              <label className="sr-only" htmlFor="promo-code">Промокод</label>
              <input
                id="promo-code"
                className="form-input"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Промокод (TEA10)"
              />
              <button className="button button--small button--secondary" type="submit">
                Применить
              </button>
            </form>
            {promoFeedback.text && (
              <p className={promoFeedback.isError ? 'form-error' : 'form-success'} role="status">
                {promoFeedback.text}
              </p>
            )}

            <Link className="button button--wide" to="/order">
              Оформить заявку
            </Link>
            <button className="button button--wide button--secondary" type="button" onClick={clearCart}>
              Очистить корзину
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
