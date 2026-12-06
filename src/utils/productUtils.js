export const CATEGORIES = [
  { value: 'all', label: 'Все категории' },
  { value: 'green', label: 'Зелёный чай' },
  { value: 'oolong', label: 'Улун' },
  { value: 'puer', label: 'Пуэр' },
  { value: 'red', label: 'Красный чай' },
  { value: 'white', label: 'Белый чай' }
];

export const PROMO_CODES = {
  TEA10: { percent: 10, label: 'Скидка 10% по промокоду TEA10' },
  LISTOK15: { percent: 15, label: 'Скидка 15% по промокоду LISTOK15' }
};

export function formatPrice(value) {
  return `${Number(value).toLocaleString('ru-RU')} ₽`;
}

export function filterAndSortProducts(products, filters, favoriteIds = []) {
  const query = (filters.search || '').trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category && filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    if (filters.onlyAvailable && !product.isAvailable) {
      return false;
    }
    if (filters.onlyFavorites && !favoriteIds.includes(product.id)) {
      return false;
    }
    if (query && !product.title.toLowerCase().includes(query)) {
      return false;
    }
    return true;
  });

  // Сортируем копию массива, не мутируя исходный список
  const sorted = [...filtered];
  if (filters.sort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (filters.sort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (filters.sort === 'title-asc') {
    sorted.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  } else if (filters.sort === 'rating-desc') {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}

export function paginateItems(items, currentPage, pageSize) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * pageSize;
  return {
    pageItems: items.slice(start, start + pageSize),
    totalPages,
    currentPage: safePage
  };
}
