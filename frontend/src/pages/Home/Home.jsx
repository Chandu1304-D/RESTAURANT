import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, Phone, CheckCircle } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content animate-fade-in">
          <div className="hero-badge">Est. 2015</div>
          <h1 className="hero-title">
            Taste That Brings <span className="highlight">Families Together</span>
          </h1>
          <p className="hero-subtitle">
            Experience an authentic culinary journey with our wide range of South Indian, North Indian, Chinese, and Tandoori specialties.
          </p>
          <div className="hero-cta">
            <Link to="/menu" className="btn btn-primary">Order Now</Link>
            <Link to="/reservation" className="btn btn-outline">Book a Table</Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-image">
            {/* Using an external high quality image placeholder for now */}
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" alt="Restaurant Interior" />
            <div className="experience-badge">
              <span className="years">10+</span>
              <span className="text">Years of Excellence</span>
            </div>
          </div>
          <div className="about-content">
            <h4 className="section-subtitle">Our Story</h4>
            <h2 className="section-title">A Family Dining Experience Like No Other</h2>
            <p>
              At Thrinethra, we believe that food is not just about sustenance; it's an experience meant to be shared with loved ones. We take pride in mixing authentic recipes with fresh, hand-picked ingredients to serve you a memorable feast.
            </p>
            <p>
              Whether it's our rich authentic spices or the delicate flavors of Chinese stir-fries, our diverse menu caters to every unique family palate.
            </p>
            <ul className="about-features">
              <li><CheckCircle className="icon" /> Multi-Cuisine Specialties</li>
              <li><CheckCircle className="icon" /> Family Friendly Ambience</li>
              <li><CheckCircle className="icon" /> Hygiene Kitchen Standards</li>
            </ul>
            <Link to="/about" className="btn btn-secondary">Discover More</Link>
          </div>
        </div>
      </section>

      {/* Featured Menu Section */}
      <section className="featured-menu">
        <div className="container">
          <div className="section-header text-center">
            <h4 className="section-subtitle">Chef's Recommendations</h4>
            <h2 className="section-title">Our Signature Dishes</h2>
            <div className="title-underline"></div>
          </div>
          
          <div className="menu-grid">
            <div className="menu-card">
              <div className="card-img-wrapper">
                <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop" alt="Chicken Biryani" />
                <span className="food-type non-veg"></span>
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3>Hyderabadi Chicken Biryani</h3>
                  <span className="price">₹320</span>
                </div>
                <p>Aromatic basmati rice cooked with tender chicken and secret traditional spices.</p>
                <div className="card-footer">
                  <span className="rating"><Star size={16} className="star filled" /> 4.9 (120+)</span>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-img-wrapper">
                <img src="https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800&auto=format&fit=crop" alt="Paneer Tikka" />
                <span className="food-type veg"></span>
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3>Paneer Tikka Masala</h3>
                  <span className="price">₹280</span>
                </div>
                <p>Grilled cottage cheese cubes in a rich, creamy, and mildly spiced tomato gravy.</p>
                <div className="card-footer">
                  <span className="rating"><Star size={16} className="star filled" /> 4.8 (95+)</span>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>

            <div className="menu-card">
              <div className="card-img-wrapper">
                <img src="https://images.unsplash.com/photo-1599487405270-8b01a24d7d13?w=800&auto=format&fit=crop" alt="Tandoori Chicken" />
                <span className="food-type non-veg"></span>
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3>Tandoori Chicken</h3>
                  <span className="price">₹350</span>
                </div>
                <p>Whole chicken marinated in yogurt and spices, roasted to perfection in a clay oven.</p>
                <div className="card-footer">
                  <span className="rating"><Star size={16} className="star filled" /> 4.9 (150+)</span>
                  <button className="add-to-cart-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-5">
            <Link to="/menu" className="btn btn-primary">View Full Menu</Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
