export default function FormField({
  id,
  label,
  required = false,
  error = '',
  hint = '',
  children
}) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label} {required && <span className="form-required" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <span className="form-hint">{hint}</span>}
      {error && (
        <span className="form-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
