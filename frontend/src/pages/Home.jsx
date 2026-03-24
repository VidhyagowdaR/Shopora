import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import './Home.css'

const heroSlides = [
  {
    image: "https://images.pexels.com/photos/972995/pexels-photo-972995.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: "Upgrade Your Style",
    subtitle: "Latest Trends & Best Deals",
    btn: "Shop Women's →"
  },
  {
    image: "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: "Men's Collection",
    subtitle: "Premium Quality Fashion",
    btn: "Shop Men's →"
  },
  {
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: "New Arrivals",
    subtitle: "Fresh Styles Every Week",
    btn: "Shop Now →"
  },
  {
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=1400",
    title: "Top Accessories",
    subtitle: "Complete Your Look",
    btn: "Explore →"
  },
]

const categories = [
  { name: "New Arrivals",    image: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?w=400" },
  { name: "Men's Fashion",   image: "https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?w=400" },
  { name: "Women's Fashion", image: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?w=400" },
  { name: "Accessories",     image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?w=400" },
]

const Home = () => {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [current, setCurrent]   = useState(0)

  // ✅ Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroSlides.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  // ✅ Fetch products from Django
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/products/')
      .then(res => res.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  return (
    <div className="home">

      {/* ✅ HERO SLIDER */}
      <section className="hero">

        {/* SLIDES */}
        {heroSlides.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide ${i === current ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-overlay"/>
            <div className="hero-content">
              <h1>{slide.title}</h1>
              <p>{slide.subtitle}</p>
              <button className="btn-hero" onClick={() => navigate('/products')}>
                {slide.btn}
              </button>
            </div>
          </div>
        ))}

        {/* ARROWS */}
        <button
          className="hero-arrow left"
          onClick={() => setCurrent(prev => (prev - 1 + heroSlides.length) % heroSlides.length)}
        >
          ‹
        </button>
        <button
          className="hero-arrow right"
          onClick={() => setCurrent(prev => (prev + 1) % heroSlides.length)}
        >
          ›
        </button>

        {/* DOTS */}
        <div className="hero-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              className={`hero-dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>

      </section>

      {/* CATEGORIES */}
      <div className="categories">
        {categories.map((cat, i) => (
          <div key={i} className="cat-tile" onClick={() => navigate('/products')}>
            <img src={cat.image} alt={cat.name}/>
            <div className="cat-label">{cat.name}</div>
          </div>
        ))}
      </div>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section">
        <div className="featured-header">
          <h2>Featured Products</h2>
          <button className="btn-view-all" onClick={() => navigate('/products')}>
            View All →
          </button>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product}/>
            ))}
          </div>
        )}
      </section>

    </div>
  )
} 

export default Home