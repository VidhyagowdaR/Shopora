import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id }       = useParams()
  const navigate     = useNavigate()
  const dispatch     = useDispatch()

  const [product, setProduct]   = useState(null)
  const [related, setRelated]   = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('details')

  // ✅ Fetch single product from Django API
  useEffect(() => {
    setLoading(true)
    fetch(`http://127.0.0.1:8000/api/products/${id}/`)
      .then(res => {
        if (!res.ok) throw new Error('Product not found')
        return res.json()
      })
      .then(data => {
        setProduct(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  // ✅ Fetch related products
  useEffect(() => {
    if (product) {
      fetch(`http://127.0.0.1:8000/api/products/`)
        .then(res => res.json())
        .then(data => {
          const relatedProducts = data.filter(
            p => p.category === product.category && p.id !== product.id
          ).slice(0, 3)
          setRelated(relatedProducts)
        })
    }
  }, [product])

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }))
    navigate('/cart')
  }

  // ---- LOADING STATE ----
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading product...</p>
      </div>
    )
  }

  // ---- ERROR STATE ----
  if (error || !product) {
    return (
      <div className="not-found">
        <h2>😕 Product Not Found!</h2>
        <button onClick={() => navigate('/products')}>
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="product-detail">

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <span onClick={() => navigate('/')}>Home</span> &gt;
        <span onClick={() => navigate('/products')}> Products</span> &gt;
        <span className="active"> {product.name}</span>
      </div>

      {/* PRODUCT HERO */}
      <div className="detail-hero">

        {/* LEFT — Image */}
        <div className="detail-image-wrap">
          <img src={product.image} alt={product.name} className="detail-img"/>
        </div>

        {/* RIGHT — Info */}
        <div className="detail-info">
          <div className="detail-category">{product.category}</div>
          <h1 className="detail-name">{product.name}</h1>

          <div className="detail-rating">
            <span className="detail-stars">{renderStars(product.rating)}</span>
            <span className="rating-count">({product.rating}.0 — 120 Reviews)</span>
          </div>

          <div className="detail-price">₹{product.price}</div>

          <p className="detail-description">
            {product.description || `Premium quality ${product.name.toLowerCase()} crafted with the finest materials.`}
          </p>

          {/* STOCK STATUS */}
          <div className="stock-status">
            {product.stock > 0 ? (
              <span className="in-stock">✅ In Stock ({product.stock} left)</span>
            ) : (
              <span className="out-stock">❌ Out of Stock</span>
            )}
          </div>

          {/* QUANTITY SELECTOR */}
          <div className="detail-section">
            <div className="detail-label">Quantity:</div>
            <div className="qty-control">
              <button
                className="qty-btn"
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
              >−</button>
              <span className="qty-value">{quantity}</span>
              <button
                className="qty-btn"
                onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
              >+</button>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="detail-actions">
            <button
              className="btn-add-to-cart"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              🛒 Add to Cart
            </button>
            <button
              className="btn-buy-now"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              Buy Now →
            </button>
          </div>

          {/* TAGS */}
          <div className="detail-tags">
            <span className="tag">✅ Free Shipping</span>
            <span className="tag">🔄 Easy Returns</span>
            <span className="tag">🛡️ 1 Year Warranty</span>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="detail-tabs">
        {['details', 'reviews', 'shipping'].map(tab => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'details'  && 'Product Details'}
            {tab === 'reviews'  && 'Customer Reviews'}
            {tab === 'shipping' && 'Shipping Info'}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      <div className="tab-content">
        {activeTab === 'details' && (
          <div className="tab-panel">
            <h4>Product Description</h4>
            <p>{product.description || 'Premium quality product designed for style and comfort.'}</p>
            <ul>
              <li>✅ High quality material</li>
              <li>✅ Modern stylish design</li>
              <li>✅ Comfortable all day wear</li>
              <li>✅ Available in multiple sizes</li>
            </ul>
          </div>
        )}
        {activeTab === 'reviews' && (
          <div className="tab-panel">
            <h4>Customer Reviews</h4>
            {[
              { name: 'Priya S.',  rating: 5, comment: 'Absolutely love this product!' },
              { name: 'Rahul M.',  rating: 4, comment: 'Very good quality, fast delivery!' },
              { name: 'Anitha K.', rating: 5, comment: 'Best purchase I made this year!' },
            ].map((review, i) => (
              <div key={i} className="review-item">
                <div className="review-top">
                  <strong>{review.name}</strong>
                  <span className="review-stars">{renderStars(review.rating)}</span>
                </div>
                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'shipping' && (
          <div className="tab-panel">
            <h4>Shipping Information</h4>
            <ul>
              <li>🚚 Free shipping on orders above ₹500</li>
              <li>📦 Standard delivery: 3-5 business days</li>
              <li>⚡ Express delivery: 1-2 business days</li>
              <li>🔄 Free returns within 30 days</li>
            </ul>
          </div>
        )}
      </div>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <div className="related-section">
          <h3>You May Also Like</h3>
          <div className="related-grid">
            {related.map(p => (
              <div
                key={p.id}
                className="related-card"
                onClick={() => navigate(`/products/${p.id}`)}
              >
                <img src={p.image} alt={p.name}/>
                <div className="related-info">
                  <div className="related-name">{p.name}</div>
                  <div className="related-price">₹{p.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}

export default ProductDetail