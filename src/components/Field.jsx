// Label + input. Any other props (type, minLength, ...) go to the input.
export default function Field({ label, name, ...inputProps }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} required {...inputProps} />
    </div>
  )
}
