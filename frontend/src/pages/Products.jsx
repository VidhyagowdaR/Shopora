import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import './Products.css'

const categories = ['All', "Mens Fashion", "Womens Fashion", "Accessories", "New Arrivals"]
const priceRanges = [
  { label: 'Under ₹500',      min: 0,    max: 500  },
  { label: '₹500 - ₹1000',   min: 500,  max: 1000 },
  { label: '₹1000 - ₹2000',  min: 1000, max: 2000 },
  { label: 'Above ₹2000',     min: 2000, max: 99999 },
]
const ratings = [5, 4, 3]  

const Products = () => {
  const [products, setProducts]               = useState([])
  const [loading, setLoading]                 = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery]         = useState('')
  const [sortBy, setSortBy]                   = useState('default')
  const [selectedPrices, setSelectedPrices] = useState([])
  const [selectedRatings, setSelectedRatings] = useState([])

  // ✅ Fetch from Django API
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/products/')
      .then(res => res.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  // ✅ Toggle price range checkbox
  const togglePrice = (label) => {
    setSelectedPrices(prev =>
      prev.includes(label)
        ? prev.filter(p => p !== label)
        : [...prev, label]
    )
  }

   // ✅ Toggle rating checkbox
  const toggleRating = (rating) => {
    setSelectedRatings(prev =>
      prev.includes(rating)
        ? prev.filter(r => r !== rating)
        : [...prev, rating]
    )
  }

  // ✅ Clear all filters
  const clearFilters = () => {
    setSelectedCategory('All')
    setSearchQuery('')
    setSortBy('default')
    setSelectedPrices([])
    setSelectedRatings([])
  }
  

   // ✅ Filter logic
  const filtered = products
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(p => {
      if (selectedPrices.length === 0) return true
      return selectedPrices.some(label => {
        const range = priceRanges.find(r => r.label === label)
        return p.price >= range.min && p.price < range.max
      })
    })
    .filter(p => {
      if (selectedRatings.length === 0) return true
      return selectedRatings.includes(p.rating)
    })
    .sort((a, b) => {
      if (sortBy === 'low-high') return a.price - b.price
      if (sortBy === 'high-low') return b.price - a.price
      if (sortBy === 'rating')   return b.rating - a.rating
      return 0
    })

  return (
    <div className="products-page">

      {/* TOP BAR */}
      <div className="products-topbar">
        <h2>All Products</h2>
        <div className="topbar-right">
          <input
            type="text"
            placeholder="🔍 Search products..."
            className="search-input"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          <select
            className="sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="default">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="products-layout">

        {/* SIDEBAR */}
        <aside className="filter-sidebar">

          {/* CATEGORY */}
          <div className="filter-section">
            <h4>Category</h4>
            {categories.map(cat => (
              <label key={cat} className="filter-item">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat}
                  onChange={() => setSelectedCategory(cat)}
                />
                {cat}
              </label>
            ))}
          </div>

          {/* PRICE RANGE */}
          <div className="filter-section">
            <h4>Price Range</h4>
            {priceRanges.map(range => (
              <label key={range.label} className="filter-item">
                <input
                  type="checkbox"
                  checked={selectedPrices.includes(range.label)}
                  onChange={() => togglePrice(range.label)}
                />
                {range.label}
              </label>
            ))}
          </div>

          {/* RATING */}
          <div className="filter-section">
            <h4>Rating</h4>
            {ratings.map(r => (
              <label key={r} className="filter-item">
                <input
                  type="checkbox"
                  checked={selectedRatings.includes(r)}
                  onChange={() => toggleRating(r)}
                />
                {'★'.repeat(r)}{'☆'.repeat(5 - r)} {r} Star
              </label>
            ))}
          </div>

          {/* CLEAR FILTERS */}
          <button className="btn-clear-filter" onClick={clearFilters}>
            Clear Filters
          </button>

        </aside>

        {/* PRODUCTS GRID */}
        <div className="products-content">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading products...</p>
            </div>
          ) : (
            <>
              <p className="results-count">
                Showing <strong>{filtered.length}</strong> products
              </p>
              {filtered.length === 0 ? (
                <div className="no-products">
                  <p>😕 No products found!</p>
                  <p>Try a different search or filter.</p>
                  <button className="btn-clear-filter" onClick={clearFilters}>
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="products-grid">
                  {filtered.map(product => (
                    <ProductCard key={product.id} product={product}/>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  )
}

export default Products