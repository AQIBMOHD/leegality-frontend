import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import StarRating from '../components/StarRating.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { fetchProductById } from '../api/productApi.js'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    setProduct(null)

    fetchProductById(id)
      .then((data) => {
        if (!cancelled) setProduct(data)
      })
      .catch(() => {
        if (!cancelled) {
          setError('Could not load this product. Please try again.')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [id, retryKey])

  function handleBack() {
    navigate(-1)
  }

  return (
    <div className="page">
      <Navbar />
      <main className="content content--detail">
        <button type="button" className="btn back-btn" onClick={handleBack}>
          ← Back
        </button>

        {loading && <Loader label="Loading product…" />}

        {!loading && error && (
          <ErrorMessage message={error} onRetry={() => setRetryKey((k) => k + 1)} />
        )}

        {!loading && !error && product && (
          <div className="product-detail">
            <div className="product-detail__image-wrap">
              <img src={product.thumbnail} alt={product.title} />
            </div>

            <div className="product-detail__info">
              <h1>{product.title}</h1>
              <p className="product-detail__price">${product.price}</p>
              <StarRating rating={product.rating} />

              <dl className="product-detail__meta">
                <div>
                  <dt>Brand</dt>
                  <dd>{product.brand || 'N/A'}</dd>
                </div>
                <div>
                  <dt>Category</dt>
                  <dd>{product.category}</dd>
                </div>
              </dl>

              <h2>Description</h2>
              <p>{product.description}</p>

              {product.reviews && product.reviews.length > 0 && (
                <>
                  <h2>Reviews</h2>
                  <ul className="product-detail__reviews">
                    {product.reviews.map((review, idx) => (
                      <li key={idx}>
                        <div className="product-detail__review-header">
                          <strong>{review.reviewerName}</strong>
                          <StarRating rating={review.rating} />
                        </div>
                        <p>{review.comment}</p>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
