import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { FiUser, FiShoppingCart, FiLogOut } from 'react-icons/fi'
import './Navbar.css'

const Navbar = () => {
  const navigate  = useNavigate()
  const cartItems = useSelector(state => state.cart.items)
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  // ✅ Check if user is logged in
  const user = JSON.parse(localStorage.getItem('user'))

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo" onClick={() => navigate('/')}>
        Shopora
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Best Selling</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>

      <div className="navbar-right">

        {/* Show username if logged in */}
        {user && (
          <span className="navbar-username">
            👋 {user.name}
          </span>
        )}

        {/* Login or Logout icon */}
        {user ? (
          <div className="nav-icon" onClick={handleLogout} title="Logout">
            <FiLogOut size={20} />
          </div>
        ) : (
          <div className="nav-icon" onClick={() => navigate('/login')}>
            <FiUser size={20} />
          </div>
        )}

        <div className="nav-icon cart-icon" onClick={() => navigate('/cart')}>
          <FiShoppingCart size={20} />
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </div>

        <button className="btn-shop-now" onClick={() => navigate('/products')}>
          🛍️ Shop Now
        </button>
      </div>
    </nav>
  )
}

export default Navbar