import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { useShop } from '../context/ShopContext';
import { CATEGORIES, filterAndSortProducts, paginateItems } from '../utils/productUtils';

const PAGE_SIZE = 6;

const INITIAL_FILTERS = {
  search: '',
  category: 'all',
  sort: 'default',
  onlyAvailable: false,
  onlyFavorites: false
};

export default function CatalogPage() {
  const { categoryId } = useParams();
  const { favoriteIds, addToCart, toggleFavorite } = useShop();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [page, setPage] = useState(1);

  const validCategory = CATEGORIES.some((c) => c.value === categoryId) ? categoryId : 'all';
  const [filters, setFilters] = useState({ ...INITIAL_FILTERS, category: validCategory });

  useEffect(() => {
    setFilters((prev) => ({ ...prev, category: validCategory }));
    setPage(1);
  }, [validCategory]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    getProducts(controller.signal)
      .then((data) => setProducts(data))
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Ошибка при загрузке каталога.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, filters, favoriteIds),
    [products, filters, favoriteIds]
  );

  const { pageItems, totalPages, currentPage } = useMemo(
    () => paginateItems(filteredProducts, page, PAGE_SIZE),
    [filteredProducts, page]
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  };

  const handleReset = () => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  };

  const activeCategoryObj = CATEGORIES.find((c) => c.value === filters.category);

  return (
    <div className="container page-block">
      <header className="page-header">
        <h1>
          {filters.category === 'all'
            ? 'Каталог чая'
            : `Каталог: ${activeCategoryObj?.label || ''}`}
        </h1>
        <p className="section__subtitle">
          12 сортов китайского чая. Данные загружаются через API-слой из <code>public/products.json</code>.
        </p>
      </header>

      <CatalogControls
        filters={filters}
        onFilterChange={handleFilterChange}
        onReset={handleReset}
        totalFound={filteredProducts.length}
        favoritesCount={favoriteIds.length}
      />

      <ProductList
        products={pageItems}
        loading={loading}
        error={error}
        favoriteIds={favoriteIds}
        onRetry={() => setReloadKey((k) => k + 1)}
        onReset={handleReset}
        onAddToCart={addToCart}
        onToggleFavorite={toggleFavorite}
      />

      {!loading && !error && totalPages > 1 && (
        <nav className="pagination" aria-label="Пагинация каталога">
          <button
            type="button"
            className="button button--small button--secondary"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Назад
          </button>
          <span className="pagination__info">
            Страница {currentPage} из {totalPages}
          </span>
          <button
            type="button"
            className="button button--small button--secondary"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Вперёд →
          </button>
        </nav>
      )}
    </div>
  );
}
