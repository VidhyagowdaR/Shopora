import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart } from '../redux/cartSlice'
import './Checkout.css'

const Checkout = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const cartItems = useSelector(state => state.cart.items)

  const [step, setStep] = useState(1) // 1=Shipping, 2=Payment, 3=Success
  const [paymentMethod, setPaymentMethod] = useState('credit')
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', state: '',
    zipcode: '', country: 'India',
  })

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 10
  const total = subtotal + shipping

  // ---- VALIDATION ----
  const validate = () => {
    const err = {}
    if (!formData.name)    err.name    = 'Name is required'
    if (!formData.email)   err.email   = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) err.email = 'Invalid email'
    if (!formData.phone)   err.phone   = 'Phone is required'
    if (!formData.address) err.address = 'Address is required'
    if (!formData.city)    err.city    = 'City is required'
    if (!formData.zipcode) err.zipcode = 'Zipcode is required'
    return err
  }

  const handleNext = () => {
    const err = validate()
    if (Object.keys(err).length > 0) {
      setErrors(err)
      return
    }
    setErrors({})
    setStep(2)
    window.scrollTo(0, 0)
  }

  const handlePlaceOrder = () => {
    setStep(3)
    dispatch(clearCart())
    window.scrollTo(0, 0)
  }

  // ---- EMPTY CART ----
  if (cartItems.length === 0 && step !== 3) {
    return (
      <div className="checkout-empty">
        <div>🛒</div>
        <h2>Your cart is empty!</h2>
        <button onClick={() => navigate('/products')}>Shop Now →</button>
      </div>
    )
  }

  // ---- SUCCESS PAGE ----
  if (step === 3) {
    return (
      <div className="order-success">
        <div className="success-icon">🎉</div>
        <h2>Order Placed Successfully!</h2>
        <p>Thank you <strong>{formData.name}</strong>! Your order has been placed.</p>
        <p>A confirmation will be sent to <strong>{formData.email}</strong></p>
        <div className="success-details">
          <div className="success-row">
            <span>Order Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
          <div className="success-row">
            <span>Payment</span>
            <span>{paymentMethod === 'credit' ? '💳 Credit Card' : paymentMethod === 'paypal' ? '🅿️ PayPal' : '💰 Mastercard'}</span>
          </div>
          <div className="success-row">
            <span>Delivery</span>
            <span>3-5 Business Days</span>
          </div>
        </div>
        <button className="btn-success" onClick={() => navigate('/')}>
          Continue Shopping →
        </button>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <h2 className="checkout-title">Checkout</h2>

      {/* STEPS INDICATOR */}
      <div className="steps-indicator">
        <div className={`step-item ${step >= 1 ? 'active' : ''}`}>
          <div className="step-circle">1</div>
          <span>Shipping</span>
        </div>
        <div className="step-line"/>
        <div className={`step-item ${step >= 2 ? 'active' : ''}`}>
          <div className="step-circle">2</div>
          <span>Payment</span>
        </div>
        <div className="step-line"/>
        <div className={`step-item ${step >= 3 ? 'active' : ''}`}>
          <div className="step-circle">3</div>
          <span>Confirm</span>
        </div>
      </div>

      <div className="checkout-layout">

        {/* LEFT — FORMS */}
        <div className="checkout-left">

          {/* STEP 1 — SHIPPING */}
          {step === 1 && (
            <div className="checkout-form">
              <h3>📦 Shipping Address</h3>

              <div className="form-row">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text" placeholder="Your full name"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="error-msg">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email" placeholder="Your email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-msg">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel" placeholder="Your phone number"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-msg">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>Street Address</label>
                <input
                  type="text" placeholder="House no, Street name"
                  value={formData.address}
                  onChange={e => setFormData({ ...formData, address: e.target.value })}
                  className={errors.address ? 'error' : ''}
                />
                {errors.address && <span className="error-msg">{errors.address}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text" placeholder="City"
                    value={formData.city}
                    onChange={e => setFormData({ ...formData, city: e.target.value })}
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <span className="error-msg">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text" placeholder="State"
                    value={formData.state}
                    onChange={e => setFormData({ ...formData, state: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Zip Code</label>
                  <input
                    type="text" placeholder="ZIP / Postal code"
                    value={formData.zipcode}
                    onChange={e => setFormData({ ...formData, zipcode: e.target.value })}
                    className={errors.zipcode ? 'error' : ''}
                  />
                  {errors.zipcode && <span className="error-msg">{errors.zipcode}</span>}
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <select
                    value={formData.country}
                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                  >
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>Canada</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>

              <button className="btn-next" onClick={handleNext}>
                Continue to Payment →
              </button>
            </div>
          )}

          {/* STEP 2 — PAYMENT */}
          {step === 2 && (
            <div className="checkout-form">
              <h3>💳 Payment Method</h3>

              <div className="payment-options">
                {[
                  { id: 'credit', icon: '💳', label: 'Credit / Debit Card' },
                  { id: 'paypal', icon: '🅿️', label: 'PayPal' },
                  { id: 'master', icon: '💰', label: 'Mastercard' },
                ].map(method => (
                  <label
                    key={method.id}
                    className={`payment-option ${paymentMethod === method.id ? 'selected' : ''}`}
                  >
                    <input
                      type="radio" name="payment"
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                    />
                    <span className="payment-icon">{method.icon}</span>
                    <span>{method.label}</span>
                  </label>
                ))}
              </div>

              {paymentMethod === 'credit' && (
                <div className="card-form">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456"/>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input type="text" placeholder="MM / YY"/>
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input type="text" placeholder="***"/>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Name on Card</label>
                    <input type="text" placeholder="Full name on card"/>
                  </div>
                </div>
              )}

              <div className="checkout-btns">
                <button className="btn-back" onClick={() => setStep(1)}>
                  ← Back
                </button>
                <button className="btn-place-order" onClick={handlePlaceOrder}>
                  🎉 Place Order — ₹{total.toFixed(2)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — ORDER SUMMARY */}
        <div className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <img src={item.image} alt={item.name}/>
                <div className="summary-item-info">
                  <div className="summary-item-name">{item.name}</div>
                  <div className="summary-item-qty">Qty: {item.quantity}</div>
                </div>
                <div className="summary-item-price">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="summary-totals">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>₹{shipping.toFixed(2)}</span>
            </div>
            <div className="summary-divider"/>
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Checkout