type FieldProps = {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: "text" | "number" | "datetime-local"
  min?: number
  max?: number
}

export function Field({ label, value, onChange, placeholder, type = "text", min, max }: FieldProps) {
  return (
    <label className="hc-field">
      <div className="hc-field__label">{label}</div>
      <input
        className="hc-input"
        value={value}
        type={type}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        min={min}
        max={max}
      />
    </label>
  )
}

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <label className="hc-field">
      <div className="hc-field__label">{label}</div>
      <textarea
        className="hc-input hc-input--textarea"
        value={value}
        placeholder={placeholder}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}
