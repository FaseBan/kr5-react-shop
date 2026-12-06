import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PROMO_CODES } from '../utils/productUtils';

const CART_KEY = 'kr5_listok_cart';
const FAV_KEY = 'kr5_listok_favorites';
const PROMO_KEY = 'kr5_listok_promo';
const THEME_KEY = 'kr5_listok_theme';

const ShopContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => readJson(CART_KEY, []));
  const [favoriteIds, setFavoriteIds] = useState(() => readJson(FAV_KEY, []));
  const [promoCode, setPromoCode] = useState(() => readJson(PROMO_KEY, ''));
  const [theme, setTheme] = useState(() => readJson(THEME_KEY, 'light'));
  const [toast, setToast] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
    } catch {}
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favoriteIds));
    } catch {}
  }, [favoriteIds]);

  useEffect(() => {
    try {
      localStorage.setItem(PROMO_KEY, JSON.stringify(promoCode));
    } catch {}
  }, [promoCode]);

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(theme));
    } catch {}
  }, [theme]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(''), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = (product) => {
    if (!product || !product.isAvailable) {
      setToast('Товар временно отсутствует в наличии.');
      return;
    }
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          unit: product.unit,
          categoryLabel: product.categoryLabel,
          image: product.image,
          quantity: 1
        }
      ];
    });
    setToast(`«${product.title}» добавлен в корзину.`);
  };

  const updateQuantity = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    setToast('Товар удалён из корзины.');
  };

  const clearCart = () => {
    setCartItems([]);
    setPromoCode('');
  };

  const toggleFavorite = (product) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(product.id);
      setToast(
        exists
          ? `«${product.title}» убран из избранного.`
          : `«${product.title}» добавлен в избранное.`
      );
      return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
    });
  };

  const applyPromoCode = (rawCode) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setPromoCode('');
      return { ok: true, message: 'Промокод сброшен.' };
    }
    const found = PROMO_CODES[normalized];
    if (!found) {
      return { ok: false, message: 'Промокод не найден. Попробуйте TEA10 или LISTOK15.' };
    }
    setPromoCode(normalized);
    return { ok: true, message: found.label };
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Вычисляемые итоги корзины через reduce()
  const totals = useMemo(() => {
    const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const promoInfo = promoCode ? PROMO_CODES[promoCode] : null;
    const discountPercent = promoInfo ? promoInfo.percent : 0;
    const discountAmount = Math.round((subtotal * discountPercent) / 100);
    const total = Math.max(0, subtotal - discountAmount);
    return {
      totalCount,
      subtotal,
      promoCode: promoInfo ? promoCode : '',
      promoLabel: promoInfo ? promoInfo.label : '',
      discountPercent,
      discountAmount,
      total
    };
  }, [cartItems, promoCode]);

  const value = {
    cartItems,
    favoriteIds,
    totals,
    theme,
    toast,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    applyPromoCode,
    toggleTheme
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
