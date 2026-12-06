import { CATEGORIES } from '../utils/productUtils';

export default function CatalogControls({
  filters,
  onFilterChange,
  onReset,
  totalFound,
  favoritesCount
}) {
  return (
    <section className="catalog-controls" aria-label="Поиск, фильтрация и сортировка">
      <div className="controls-grid">
        <div className="form-field">
          <label className="form-field__label" htmlFor="search-input">
            Поиск по названию
          </label>
          <input
            id="search-input"
            className="form-input"
            type="search"
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
            placeholder="Например: Пуэр или Улун"
          />
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="category-select">
            Категория
          </label>
          <select
            id="category-select"
            className="form-input"
            value={filters.category}
            onChange={(e) => onFilterChange('category', e.target.value)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field">
          <label className="form-field__label" htmlFor="sort-select">
            Сортировка
          </label>
          <select
            id="sort-select"
            className="form-input"
            value={filters.sort}
            onChange={(e) => onFilterChange('sort', e.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="title-asc">По названию (А–Я)</option>
            <option value="rating-desc">По рейтингу</option>
          </select>
        </div>
      </div>

      <div className="controls-bar">
        <div className="controls-checks">
          <label className="check-label">
            <input
              type="checkbox"
              checked={filters.onlyAvailable}
              onChange={(e) => onFilterChange('onlyAvailable', e.target.checked)}
            />
            <span>Только в наличии</span>
          </label>
          <label className="check-label">
            <input
              type="checkbox"
              checked={filters.onlyFavorites}
              onChange={(e) => onFilterChange('onlyFavorites', e.target.checked)}
            />
            <span>Только избранное ({favoritesCount})</span>
          </label>
        </div>

        <div className="controls-meta">
          <span className="found-count" aria-live="polite">
            Найдено: <strong>{totalFound}</strong>
          </span>
          <button className="button button--small button--secondary" type="button" onClick={onReset}>
            Сбросить
          </button>
        </div>
      </div>
    </section>
  );
}
