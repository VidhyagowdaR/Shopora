import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/cartSlice'
import { useNavigate } from 'react-router-dom'
import './ProductCard.css'

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product.id}`)}>
      <div className="product-img">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="product-info">
        <div className="product-name">{product.name}</div>
        <div className="product-price">₹{product.price}</div>
        <div className="stars">{renderStars(product.rating)}</div>
        <button
          className="btn-add-cart"
          onClick={(e) => {
            e.stopPropagation()
            dispatch(addToCart(product))
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard