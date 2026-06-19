import { Link } from 'react-router-dom'
import StarRating from './StarRating.jsx'

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card"
      aria-label={`View details for ${product.title}`}
    >
      <div className="product-card__image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__price">${product.price}</p>
      <StarRating rating={product.rating} />
    </Link>
  )
}
 