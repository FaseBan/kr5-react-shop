import ProductCard from './ProductCard';

export default function ProductList({
  products,
  loading,
  error,
  favoriteIds,
  onRetry,
  onReset,
  onAddToCart,
  onToggleFavorite
}) {
  if (loading) {
    return (
      <div className="product-grid" aria-busy="true" aria-label="Загрузка каталога">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div key={idx} className="skeleton-card" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <section className="state-box state-box--error" role="alert">
        <h2>Не удалось загрузить каталог</h2>
        <p>{error}</p>
        <button className="button" type="button" onClick={onRetry}>
          Повторить загрузку
        </button>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="state-box" aria-live="polite">
        <span className="state-box__icon" aria-hidden="true">🔍</span>
        <h2>Товары не найдены</h2>
        <p>По выбранному запросу и фильтрам ничего не найдено.</p>
        {onReset && (
          <button className="button" type="button" onClick={onReset}>
            Сбросить фильтры
          </button>
        )}
      </section>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
