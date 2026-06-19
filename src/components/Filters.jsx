import { useState, useEffect } from 'react'

export default function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  availableBrands,
  selectedBrands,
  onBrandToggle,
  minPrice,
  maxPrice,
  onPriceApply,
  onClearAll,
}) {
  const [minInput, setMinInput] = useState(minPrice)
  const [maxInput, setMaxInput] = useState(maxPrice)

  useEffect(() => {
    setMinInput(minPrice)
    setMaxInput(maxPrice)
  }, [minPrice, maxPrice])

  function handleApply() {
    onPriceApply(minInput, maxInput)
  }

  return (
    <aside className="filters">
      <div className="filters__header">
        <h2>🔍 Filters</h2>
        <button type="button" className="filters__clear" onClick={onClearAll}>
          Clear all
        </button>
      </div>

      <section className="filters__section">
        <h3>Categories</h3>
        <ul className="filters__list">
          {categories.map((cat) => (
            <li key={cat.slug}>
              <label className="filters__checkbox">
                <input
                  type="checkbox"
                  checked={selectedCategory === cat.slug}
                  onChange={() => onCategoryChange(cat.slug)}
                />
                {cat.name}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="filters__section">
        <h3>Price Range</h3>
        <div className="filters__price-inputs">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={minInput}
            onChange={(e) => setMinInput(e.target.value)}
          />
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={maxInput}
            onChange={(e) => setMaxInput(e.target.value)}
          />
        </div>
        <button type="button" className="btn btn--primary btn--full" onClick={handleApply}>
          Apply
        </button>
      </section>

      <section className="filters__section">
        <h3>Brands</h3>
        {availableBrands.length === 0 ? (
          <p className="filters__empty">No brands for this selection</p>
        ) : (
          <ul className="filters__list">
            {availableBrands.map((brand) => (
              <li key={brand}>
                <label className="filters__checkbox">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => onBrandToggle(brand)}
                  />
                  {brand}
                </label>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  )
}
