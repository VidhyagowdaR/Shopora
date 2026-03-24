import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h3 className="footer-logo">Shopora</h3>
          <p>Your one-stop destination for the latest fashion trends and best deals.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/">About Us</Link>
          <Link to="/">Contact</Link>
        </div>
        <div className="footer-col">
          <h4>Categories</h4>
          <Link to="/products">Men's Fashion</Link>
          <Link to="/products">Women's Fashion</Link>
          <Link to="/products">Accessories</Link>
          <Link to="/products">New Arrivals</Link>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <Link to="/">FAQ</Link>
          <Link to="/">Shipping Policy</Link>
          <Link to="/">Returns</Link>
          <Link to="/">Track Order</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 Shopora. All rights reserved.</span>
        <span>Privacy Policy | Terms of Service</span>
      </div>
    </footer>
  )
}

export default Footer