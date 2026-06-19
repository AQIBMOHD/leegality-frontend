export default function Loader({ label = 'Loading products…' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader__spinner" />
      <p>{label}</p>
    </div>
  )
}
