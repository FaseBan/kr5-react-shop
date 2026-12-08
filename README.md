# Чайная лавка «Листок» (`kr5-react-shop`)

Контрольная работа №5 по дисциплине «Фронтенд и бэкенд разработка» (3 семестр, 2026/2027).  
Тема: «React или Vue SPA интернет-магазина».

Студент: Липецкий Алексей  
Группа: ЭФБО-06-25

Вариант: **React 19 + Vite 6 + React Router 7**

Репозиторий: https://github.com/FaseBan/kr5-react-shop  
GitHub Pages: https://faseban.github.io/kr5-react-shop/

## О проекте

SPA-версия интернет-магазина китайского чая «Листок» на React. Приложение разбито на компоненты и страницы с клиентской маршрутизацией, общим состоянием через Context (корзина, избранное, промокоды, тема), controlled-формой заявки с валидацией и загрузкой данных через `fetch()` из `public/products.json`.

## Запуск проекта

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173/`.

Сборка и предпросмотр:

```bash
npm run build
npm run preview
```

## Структура проекта

```
kr5-react-shop/
├── public/
│   ├── products.json
│   └── images/
├── src/
│   ├── api/productsApi.js
│   ├── context/ShopContext.jsx
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── CatalogControls.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductList.jsx
│   │   └── FormField.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── CartPage.jsx
│   │   ├── OrderPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── utils/
│   │   ├── formValidation.js
│   │   └── productUtils.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Маршруты

| Маршрут | Страница | Описание |
|---|---|---|
| `/` | `HomePage` | Главная, популярные сорта, категории |
| `/catalog` | `CatalogPage` | Каталог с поиском, фильтрами, сортировкой и пагинацией |
| `/category/:categoryId` | `CatalogPage` | Каталог выбранной категории |
| `/catalog/:productId` | `ProductPage` | Карточка товара (`/catalog/999` показывает «Товар не найден») |
| `/order` | `OrderPage` | Форма заявки с валидацией и сохранением черновика |
| `/cart` | `CartPage` | Корзина с количеством, суммой и промокодами |
| `*` | `NotFoundPage` | Страница 404 |

## Данные, поиск и форма

- Данные (12 сортов чая) лежат в `public/products.json` и загружаются через `getProducts` / `getProductById` в `src/api/productsApi.js` с поддержкой `AbortController`. Во время загрузки показываются skeleton-карточки, при ошибке — кнопка повтора.
- Поиск, фильтрация по категории / наличию / избранному и сортировка копии массива (`[...filtered].sort(...)`) вынесены в `src/utils/productUtils.js`.
- Все поля в `OrderPage.jsx` управляемые (controlled inputs), проверка вынесена в `src/utils/formValidation.js`, ошибки показываются под полями без `alert()`, черновик сохраняется в `localStorage`.

## Что доработано самостоятельно

- Сделал полноценную корзину (`CartPage.jsx` + `ShopContext.jsx`) с изменением количества, удалением, очисткой, подсчётом суммы через `reduce()` и промокодами `TEA10` (−10%) и `LISTOK15` (−15%).
- Добавил сохранение корзины, избранного, промокода, темы и черновика формы в `localStorage`.
- Добавил избранное (`♡`/`♥` на карточках и фильтр «Только избранное»).
- Сделал пагинацию в каталоге (по 6 товаров на страницу) и отдельный маршрут категорий `/category/:categoryId`.
- Добавил skeleton-загрузку, обработку ошибок загрузки с повтором, тост-уведомления и тёмную тему.

## Как проверить

1. Открыть маршруты `/`, `/catalog`, `/catalog/1`, `/catalog/999`, `/order`, `/cart`, `/unknown-page`.
2. В каталоге проверить поиск «Пуэр», фильтр «Улун», сортировку, пагинацию и сброс фильтров на пустом результате.
3. Добавить товар в корзину, перейти в `/cart`, применить промокод `TEA10` и обновить страницу — данные должны сохраниться.
4. На `/order` проверить валидацию на пустой форме и успешную отправку заполненной формы.
5. Проверить в DevTools → Console отсутствие ошибок.
