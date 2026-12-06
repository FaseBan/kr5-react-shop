/*
 * API/mock-слой для загрузки товаров.
 * На текущем этапе данные загружаются из /products.json через fetch().
 * При подключении backend API достаточно заменить API_URL на эндпоинт сервера.
 */
const API_URL = '/products.json';

export async function getProducts(signal) {
  const response = await fetch(API_URL, { signal });
  if (!response.ok) {
    throw new Error(`Ошибка загрузки каталога (HTTP ${response.status})`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Некорректный формат данных каталога');
  }
  return data;
}

export async function getProductById(productId, signal) {
  const numId = Number(productId);
  if (!Number.isInteger(numId) || numId <= 0) {
    return null;
  }
  const list = await getProducts(signal);
  return list.find((item) => item.id === numId) || null;
}
