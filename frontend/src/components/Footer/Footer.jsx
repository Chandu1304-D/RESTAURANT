import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col about-col">
            <h3 className="footer-logo">
              Thrinethra<span className="logo-dot">.</span>
            </h3>
            <p className="footer-tagline">Taste That Brings Families Together</p>
            <p className="footer-desc">
              Experience the authentic flavors of multi-cuisine delicacies crafted with love and fresh ingredients.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon"><Facebook size={20} /></a>
              <a href="#" className="social-icon"><Twitter size={20} /></a>
              <a href="#" className="social-icon"><Instagram size={20} /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/menu">Our Menu</Link></li>
              <li><Link to="/reservation">Book a Table</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Menu</h4>
            <ul>
              <li><Link to="/menu?category=north-indian">North Indian</Link></li>
              <li><Link to="/menu?category=south-indian">South Indian</Link></li>
              <li><Link to="/menu?category=chinese">Chinese</Link></li>
              <li><Link to="/menu?category=tandoori">Tandoori Specials</Link></li>
              <li><Link to="/menu?category=biryani">Signature Biryanis</Link></li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>123 Food Street, Gachibowli, Hyderabad, 500032</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <Mail size={20} className="contact-icon" />
                <span>hello@thrinethra.com</span>
              </li>
              <li>
                <Clock size={20} className="contact-icon" />
                <span>Mon-Sun: 11:00 AM - 11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Thrinethra Multi Cuisine Family Restaurant. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
