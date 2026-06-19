import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Filters from '../components/Filters.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import Pagination from '../components/Pagination.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { fetchCategories, fetchAllProducts, fetchProductsByCategory } from '../api/productApi.js'

const PAGE_SIZE = 8

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') || ''
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''
  const brandsParam = searchParams.get('brands') || ''
  const selectedBrands = brandsParam ? brandsParam.split(',') : []
  const search = searchParams.get('q') || ''
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10))

  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => {})
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    const request = category ? fetchProductsByCategory(category) : fetchAllProducts()

    request
      .then((data) => {
        if (!cancelled) setProducts(data)
      })
      .catch(() => {
        if (!cancelled) {
          setError('Could not load products. Please check your connection and try again.')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [category, retryKey])

  function updateParams(updates, resetPage = true) {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([key, value]) => {
      if (value === '' || value === null || value === undefined) {
        next.delete(key)
      } else {
        next.set(key, value)
      }
    })
    if (resetPage) next.delete('page')
    setSearchParams(next)
  }

  function handleCategoryChange(slug) {
    const newCategory = category === slug ? '' : slug
    updateParams({ category: newCategory, brands: '' })
  }

  function handleBrandToggle(brand) {
    const next = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand]
    updateParams({ brands: next.join(',') })
  }

  function handlePriceApply(min, max) {
    updateParams({ minPrice: min, maxPrice: max })
  }

  function handleSearchChange(value) {
    updateParams({ q: value })
  }

  function handleClearAll() {
    setSearchParams({})
  }

  function handlePageChange(newPage) {
    updateParams({ page: newPage }, false)
  }

  const availableBrands = useMemo(() => {
    const unique = new Set()
    products.forEach((p) => {
      if (p.brand) unique.add(p.brand)
    })
    return Array.from(unique).sort()
  }, [products])

  const filteredProducts = useMemo(() => {
    const min = minPrice !== '' ? Number(minPrice) : null
    const max = maxPrice !== '' ? Number(maxPrice) : null
    const query = search.trim().toLowerCase()

    return products.filter((p) => {
      if (min !== null && p.price < min) return false
      if (max !== null && p.price > max) return false
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false
      if (query && !p.title.toLowerCase().includes(query)) return false
      return true
    })
  }, [products, minPrice, maxPrice, selectedBrands, search])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  )

  return (
    <div className="page">
      <Navbar searchValue={search} onSearchChange={handleSearchChange} />
      <div className="layout">
        <Filters
          categories={categories}
          selectedCategory={category}
          onCategoryChange={handleCategoryChange}
          availableBrands={availableBrands}
          selectedBrands={selectedBrands}
          onBrandToggle={handleBrandToggle}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onPriceApply={handlePriceApply}
          onClearAll={handleClearAll}
        />

        <main className="content">
          {loading && <Loader />}

          {!loading && error && (
            <ErrorMessage message={error} onRetry={() => setRetryKey((k) => k + 1)} />
          )}

          {!loading && !error && (
            <>
              <p className="content__count">
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
              </p>
              <ProductGrid products={paginatedProducts} />
              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </main>
      </div>
    </div>
  )
}
