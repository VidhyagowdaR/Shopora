import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

const Login = () => {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)

  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // ---- VALIDATION ----
  const validateLogin = () => {
    const err = {}
    if (!loginData.email) err.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(loginData.email)) err.email = 'Invalid email'
    if (!loginData.password) err.password = 'Password is required'
    else if (loginData.password.length < 6) err.password = 'Min 6 characters'
    return err
  }

  const validateRegister = () => {
    const err = {}
    if (!registerData.name) err.name = 'Name is required'
    if (!registerData.email) err.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(registerData.email)) err.email = 'Invalid email'
    if (!registerData.password) err.password = 'Password is required'
    else if (registerData.password.length < 6) err.password = 'Min 6 characters'
    if (!registerData.confirm) err.confirm = 'Please confirm password'
    else if (registerData.password !== registerData.confirm) err.confirm = 'Passwords do not match'
    return err
  }

  // ---- LOGIN SUBMIT ----
  const handleLoginSubmit = async () => {
    const err = validateLogin()
    if (Object.keys(err).length > 0) { setErrors(err); return }
    setErrors({})
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email:    loginData.email,
          password: loginData.password
        })
      })
      const data = await response.json()

      if (response.ok) {
        // ✅ Save token and user to localStorage
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        setSuccess('✅ Login Successful! Redirecting...')
        setTimeout(() => navigate('/'), 1500)
      } else {
        setErrors({ email: data.message || 'Login failed!' })
      }
    } catch (err) {
      setErrors({ email: '❌ Server error! Make sure backend is running.' })
    } finally {
      setLoading(false)
    }
  }

  // ---- REGISTER SUBMIT ----
  const handleRegisterSubmit = async () => {
    const err = validateRegister()
    if (Object.keys(err).length > 0) { setErrors(err); return }
    setErrors({})
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/api/auth/register/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name:     registerData.name,
          email:    registerData.email,
          password: registerData.password
        })
      })
      const data = await response.json()

      if (response.ok) {
        setSuccess('✅ Account Created Successfully! Please Login.')
        setTimeout(() => {
          setIsLogin(true)
          setSuccess('')
        }, 1500)
      } else {
        setErrors({ email: data.message || 'Registration failed!' })
      }
    } catch (err) {
      setErrors({ email: '❌ Server error! Make sure backend is running.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* LEFT PANEL */}
        <div className="login-left">
          <div className="login-brand">Shopora</div>
          <h2>Welcome to<br/>Shopora 🛍️</h2>
          <p>Your one-stop destination for the latest fashion trends and best deals.</p>
          <div className="login-features">
            <div className="login-feature">✅ Exclusive Deals</div>
            <div className="login-feature">🚚 Free Shipping</div>
            <div className="login-feature">🔄 Easy Returns</div>
            <div className="login-feature">🔒 Secure Payments</div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="login-right">

          {/* TOGGLE */}
          <div className="toggle-tabs">
            <button
              className={`toggle-btn ${isLogin ? 'active' : ''}`}
              onClick={() => { setIsLogin(true); setErrors({}); setSuccess('') }}
            >Login</button>
            <button
              className={`toggle-btn ${!isLogin ? 'active' : ''}`}
              onClick={() => { setIsLogin(false); setErrors({}); setSuccess('') }}
            >Register</button>
          </div>

          {/* SUCCESS MESSAGE */}
          {success && <div className="success-msg">{success}</div>}

          {/* LOGIN FORM */}
          {isLogin ? (
            <div className="form">
              <h3>Login to your account</h3>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-msg">{errors.password}</span>}
              </div>

              <div className="form-options">
                <label className="remember">
                  <input type="checkbox"/> Remember me
                </label>
                <span className="forgot">Forgot Password?</span>
              </div>

              <button
                className="btn-submit"
                onClick={handleLoginSubmit}
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login →'}
              </button>

              <p className="switch-text">
                Don't have an account?{' '}
                <span onClick={() => { setIsLogin(false); setErrors({}) }}>
                  Register here
                </span>
              </p>
            </div>

          ) : (

            /* REGISTER FORM */
            <div className="form">
              <h3>Create an account</h3>

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={registerData.name}
                  onChange={e => setRegisterData({ ...registerData, name: e.target.value })}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-msg">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={registerData.email}
                  onChange={e => setRegisterData({ ...registerData, email: e.target.value })}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-msg">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  placeholder="Create a password"
                  value={registerData.password}
                  onChange={e => setRegisterData({ ...registerData, password: e.target.value })}
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-msg">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  value={registerData.confirm}
                  onChange={e => setRegisterData({ ...registerData, confirm: e.target.value })}
                  className={errors.confirm ? 'error' : ''}
                />
                {errors.confirm && <span className="error-msg">{errors.confirm}</span>}
              </div>

              <button
                className="btn-submit"
                onClick={handleRegisterSubmit}
                disabled={loading}
              >
                {loading ? 'Creating account...' : 'Create Account →'}
              </button>

              <p className="switch-text">
                Already have an account?{' '}
                <span onClick={() => { setIsLogin(true); setErrors({}) }}>
                  Login here
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login