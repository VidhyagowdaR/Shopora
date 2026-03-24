import { useNavigate } from 'react-router-dom'
import './About.css'

const About = () => {
  const navigate = useNavigate()

  return (
    <div className="about-page">

      {/* HEADER */}
      <section className="about-header">
        <h1>About Shopora</h1>
        <p className="about-tagline">Fashion That Speaks For You</p>
        <p className="about-intro">
          Welcome to Shopora, your one-stop destination for quality products
          and a seamless online shopping experience.
        </p>
        <button className="btn-shop" onClick={() => navigate('/products')}>
          Start Shopping →
        </button>
      </section>

      {/* STATS */}
      <section className="about-stats">
        {[
          { number: "2022",  label: "Founded"           },
          { number: "25+",   label: "Products Available" },
          { number: "4.8⭐", label: "Customer Rating"    },
          { number: "100%",  label: "Secure Payments"    },
        ].map((stat, i) => (
          <div key={i} className="stat-card">
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* MISSION & VISION */}
      <section className="about-section">
        <div className="about-container">
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>To make online shopping easy, affordable, and accessible for customers everywhere.</p>
            </div>
            <div className="mission-card">
              <div className="mission-icon">⭐</div>
              <h3>Our Vision</h3>
              <p>To become a trusted global e-commerce platform known for innovation and customer satisfaction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="about-section">
        <div className="about-container">
          <h2 className="section-title">Why Choose Shopora?</h2>
          <div className="why-grid">
            {[
              { icon: "🛍️", title: "Wide Variety",      desc: "Wide variety of products in one place"          },
              { icon: "😊", title: "Customer Support",  desc: "Dedicated customer support"                     },
              { icon: "💰", title: "Affordable Prices", desc: "Affordable prices & regular discounts"          },
              { icon: "⭐", title: "Trusted Suppliers", desc: "Carefully selected items from trusted suppliers" },
            ].map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <div className="why-text">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="about-section">
        <div className="about-container">
          <h2 className="section-title">How Shopora Works</h2>
          <div className="steps-grid">
            {[
              { step: "01", title: "Browse Products", desc: "Explore products across all categories",  img: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?w=300" },
              { step: "02", title: "Add to Cart",     desc: "Select your favorite items",              img: "https://images.pexels.com/photos/6567607/pexels-photo-6567607.jpeg?w=300" },
              { step: "03", title: "Secure Checkout", desc: "Login and complete your order",           img: "https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?w=300" },
              { step: "04", title: "Get Delivered",   desc: "Receive your order at your doorstep",     img: "https://images.pexels.com/photos/4393668/pexels-photo-4393668.jpeg?w=300" },
            ].map((item, i) => (
              <div key={i} className="step-card">
                <div className="step-number">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
                <img src={item.img} alt={item.title}/>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready to Start Shopping?</h2>
        <p>Explore our latest collection and find your perfect products at the best prices!</p>
        <div className="cta-buttons">
          <button className="btn-shop" onClick={() => navigate('/products')}>
            Shop Now →
          </button>
          <button className="btn-shop-outline" onClick={() => navigate('/login')}>
            Create Account
          </button>
        </div>
      </section>

    </div>
  )
}

export default About