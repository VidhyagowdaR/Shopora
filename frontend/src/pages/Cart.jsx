import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity, clearCart } from '../redux/cartSlice'
import './Cart.css'

const Cart = () => {
  const navigate   = useNavigate()
  const dispatch   = useDispatch()
  const cartItems  = useSelector(state => state.cart.items)

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  // ✅ Check login before checkout
  const handleCheckout = () => {
    const user = localStorage.getItem('user')
    if (!user) {
      alert('⚠️ Please login first to place an order!')
      navigate('/login')
      return
    }
    navigate('/checkout')
  }

  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty!</h3>
          <p>Looks like you haven't added anything yet.</p>
          <button className="btn-continue" onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">

          {/* CART ITEMS */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img"/>
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p className="cart-item-category">{item.category}</p>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>
                <div className="cart-item-qty">
                  <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
                </div>
                <div className="cart-item-total">
                  ₹{item.price * item.quantity}
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >✕</button>
              </div>
            ))}

            <button
              className="btn-clear-cart"
              onClick={() => dispatch(clearCart())}
            >
              🗑️ Clear Cart
            </button>
          </div>

          {/* ORDER SUMMARY */}
          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({totalItems})</span>
              <span>₹{totalPrice}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-row">
              <span>Discount</span>
              <span className="discount">-₹0</span>
            </div>
            <div className="summary-divider"/>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            {/* ✅ Protected Checkout Button */}
            <button className="btn-checkout" onClick={handleCheckout}>
              Proceed to Checkout →
            </button>

            <button
              className="btn-continue-shop"
              onClick={() => navigate('/products')}
            >
              ← Continue Shopping
            </button>
          </div>

        </div>
      )}
    </div>
  )
}

export default Cart