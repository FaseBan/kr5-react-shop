const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateOrderForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = 'Введите имя и фамилию (минимум 2 символа).';
  }

  if (!values.email || !EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Введите корректный e-mail, например name@example.ru.';
  }

  if (!values.phone || !isValidPhone(values.phone)) {
    errors.phone = 'Введите корректный телефон (от 10 цифр).';
  }

  if (!values.product) {
    errors.product = 'Выберите сорт чая или тему заявки.';
  }

  if (!values.consent) {
    errors.consent = 'Необходимо согласие на обработку персональных данных.';
  }

  return errors;
}
