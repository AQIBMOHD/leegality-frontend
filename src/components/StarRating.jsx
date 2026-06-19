/**
 * Renders a 5-star visual for a numeric rating (e.g. 4.3),
 * plus the numeric value in parentheses — matches the mockup.
 */
export default function StarRating({ rating }) {
  const rounded = Math.round(rating)
  const stars = Array.from({ length: 5 }, (_, i) => (i < rounded ? '★' : '☆'))

  return (
    <span className="star-rating" aria-label={`Rated ${rating} out of 5`}>
      <span className="star-rating__stars">{stars.join('')}</span>
      <span className="star-rating__value">({rating.toFixed(1)})</span>
    </span>
  )
}
