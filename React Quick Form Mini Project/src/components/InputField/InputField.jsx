import styles from './InputField.module.css'

function InputField({
  id,
  label,
  type = 'text',
  placeholder,
  value,
  required = false,
  multiline = false,
  onChange,
}) {
  const InputTag = multiline ? 'textarea' : 'input'

  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required && <span className={styles.required} aria-hidden="true"> *</span>}
      </label>
      <InputTag
        id={id}
        name={id}
        type={multiline ? undefined : type}
        className={multiline ? styles.textarea : styles.input}
        placeholder={placeholder}
        value={value}
        required={required}
        onChange={onChange}
        rows={multiline ? 4 : undefined}
      />
    </div>
  )
}

export default InputField
