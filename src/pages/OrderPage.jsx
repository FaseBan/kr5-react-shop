import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import FormField from '../components/FormField';
import { useShop } from '../context/ShopContext';
import { validateOrderForm } from '../utils/formValidation';
import { formatPrice } from '../utils/productUtils';

const DRAFT_KEY = 'kr5_listok_order_draft';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  product: '',
  comment: '',
  consent: false
};

function readDraft(prefillProduct) {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...EMPTY_FORM,
        ...parsed,
        product: prefillProduct || parsed.product || ''
      };
    }
  } catch {}
  return { ...EMPTY_FORM, product: prefillProduct || '' };
}

export default function OrderPage() {
  const [searchParams] = useSearchParams();
  const prefillProduct = searchParams.get('product') || '';
  const { totals, clearCart } = useShop();

  const [values, setValues] = useState(() => readDraft(prefillProduct));
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });
  const [productOptions, setProductOptions] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    getProducts(controller.signal)
      .then((list) => setProductOptions(list))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(values));
    } catch {}
  }, [values]);

  const handleChange = (field, nextVal) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateOrderForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: `Проверьте заполнение формы: найдено ошибок — ${Object.keys(validationErrors).length}.`
      });
      return;
    }

    const orderNumber = `LST-${Math.floor(1000 + Math.random() * 9000)}`;
    const customerName = values.name.trim();
    setStatusMessage({
      type: 'success',
      text: `Заявка № ${orderNumber} успешно подготовлена! Спасибо, ${customerName}. Менеджер свяжется с вами в ближайшее время.`
    });

    setValues(EMPTY_FORM);
    setErrors({});
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
    if (totals.totalCount > 0) {
      clearCart();
    }
  };

  const handleReset = () => {
    setValues(EMPTY_FORM);
    setErrors({});
    setStatusMessage({ type: '', text: '' });
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {}
  };

  return (
    <div className="container page-block">
      <header className="page-header">
        <h1>Оформление заявки</h1>
        <p className="section__subtitle">
          Controlled-форма с клиентской валидацией и автосохранением черновика в <code>localStorage</code>.
        </p>
      </header>

      {totals.totalCount > 0 && (
        <div className="status-banner status-banner--info" role="status">
          В корзине сейчас {totals.totalCount} шт. на сумму {formatPrice(totals.total)}. После отправки заявки корзина будет очищена.
        </div>
      )}

      {statusMessage.text && (
        <div
          className={`status-banner ${
            statusMessage.type === 'error' ? 'status-banner--error' : 'status-banner--success'
          }`}
          role="status"
          aria-live="polite"
        >
          {statusMessage.text}
        </div>
      )}

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <div className="order-form__grid">
          <FormField id="order-name" label="Имя и фамилия" required error={errors.name}>
            <input
              id="order-name"
              className={`form-input ${errors.name ? 'form-input--error' : ''}`}
              type="text"
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Иван Иванов"
              aria-invalid={Boolean(errors.name)}
            />
          </FormField>

          <FormField
            id="order-email"
            label="E-mail"
            required
            error={errors.email}
            hint="Пришлём подтверждение заявки"
          >
            <input
              id="order-email"
              className={`form-input ${errors.email ? 'form-input--error' : ''}`}
              type="email"
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="name@example.ru"
              aria-invalid={Boolean(errors.email)}
            />
          </FormField>

          <FormField
            id="order-phone"
            label="Телефон"
            required
            error={errors.phone}
            hint="Формат: +7 (900) 000-00-00"
          >
            <input
              id="order-phone"
              className={`form-input ${errors.phone ? 'form-input--error' : ''}`}
              type="tel"
              value={values.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+7 (900) 000-00-00"
              aria-invalid={Boolean(errors.phone)}
            />
          </FormField>

          <FormField id="order-product" label="Выбранный товар / тема" required error={errors.product}>
            <select
              id="order-product"
              className={`form-input ${errors.product ? 'form-input--error' : ''}`}
              value={values.product}
              onChange={(e) => handleChange('product', e.target.value)}
              aria-invalid={Boolean(errors.product)}
            >
              <option value="">— Выберите сорт чая —</option>
              <option value="Заказ по корзине">Заказ по корзине</option>
              <option value="Подбор чая по вкусу">Консультация и подбор чая</option>
              {productOptions.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title} — {formatPrice(item.price)}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField id="order-comment" label="Комментарий к заявке" error={errors.comment}>
          <textarea
            id="order-comment"
            className="form-input form-textarea"
            rows="4"
            value={values.comment}
            onChange={(e) => handleChange('comment', e.target.value)}
            placeholder="Удобное время звонка, пожелания по доставке или фасовке"
          />
        </FormField>

        <div className="form-field">
          <label className="check-label">
            <input
              id="order-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => handleChange('consent', e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
            />
            <span>Я согласен на обработку персональных данных *</span>
          </label>
          {errors.consent && (
            <span className="form-error" role="alert">
              {errors.consent}
            </span>
          )}
        </div>

        <div className="button-group">
          <button className="button" type="submit">
            Отправить заявку
          </button>
          <button className="button button--secondary" type="button" onClick={handleReset}>
            Очистить форму
          </button>
        </div>
      </form>
    </div>
  );
}
