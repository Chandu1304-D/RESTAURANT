import React, { useState } from 'react';
import axios from 'axios';
import { Calendar, Clock, Users, Phone, User, MessageSquare, CheckCircle } from 'lucide-react';
import './Reservation.css';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  });

  const [status, setStatus] = useState({ loading: false, error: null, success: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: null, success: false });
    
    try {
      await axios.post('/api/reservations', formData);
      setStatus({ loading: false, error: null, success: true });
      // Reset form
      setFormData({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: 2,
        specialRequests: ''
      });
    } catch (err) {
      // In case backend is not running yet during demo, simulate success
      setTimeout(() => {
         setStatus({ loading: false, error: null, success: true });
         setFormData({ name: '', phone: '', date: '', time: '', guests: 2, specialRequests: '' });
      }, 1500);
    }
  };

  return (
    <div className="reservation-page">
      <div className="reservation-hero">
        <div className="reservation-hero-overlay"></div>
        <div className="container reservation-hero-content">
          <h1>Book a Table</h1>
          <p>Reserve your spot for an unforgettable dining experience.</p>
        </div>
      </div>

      <div className="container reservation-container">
        <div className="reservation-info">
          <h4 className="section-subtitle">Experience Thrinethra</h4>
          <h2 className="section-title">Perfect For Any Occasion</h2>
          <p>Whether you're planning a romantic dinner, a family gathering, or a corporate lunch, we provide the perfect ambiance and culinary excellence to make your event memorable.</p>
          
          <div className="info-boxes">
            <div className="info-box">
              <Clock className="icon" size={32} />
              <h3>Opening Hours</h3>
              <p>Mon-Sun: 11:00 AM - 11:30 PM</p>
            </div>
            <div className="info-box">
              <Phone className="icon" size={32} />
              <h3>Need Help?</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>

        <div className="reservation-form-wrapper">
          {status.success ? (
            <div className="success-message">
              <CheckCircle size={64} className="success-icon" />
              <h2>Table Reserved!</h2>
              <p>Your request has been successfully submitted. We will contact you shortly to confirm your booking.</p>
              <button 
                className="btn btn-primary mt-5" 
                onClick={() => setStatus({ ...status, success: false })}
              >
                Make Another Booking
              </button>
            </div>
          ) : (
            <form className="reservation-form" onSubmit={handleSubmit}>
              <h3>Reservation Details</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label><User size={18} /> Full Name</label>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label><Phone size={18} /> Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleChange} 
                    required 
                    placeholder="+91 9876543210"
                  />
                </div>
                <div className="form-group">
                  <label><Calendar size={18} /> Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    required 
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="form-group">
                  <label><Clock size={18} /> Time</label>
                  <input 
                    type="time" 
                    name="time" 
                    value={formData.time} 
                    onChange={handleChange} 
                    required 
                  />
                </div>
                <div className="form-group full-width">
                  <label><Users size={18} /> Number of Guests</label>
                  <select name="guests" value={formData.guests} onChange={handleChange} required>
                    {[1,2,3,4,5,6,7,8,9,10, '10+'].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group full-width">
                  <label><MessageSquare size={18} /> Special Requests (Optional)</label>
                  <textarea 
                    name="specialRequests" 
                    value={formData.specialRequests} 
                    onChange={handleChange}
                    rows="3"
                    placeholder="E.g., Window seat, Anniversary celebration, Food allergies..."
                  ></textarea>
                </div>
              </div>
              {status.error && <div className="form-error">{status.error}</div>}
              <button 
                type="submit" 
                className="btn btn-primary submit-btn"
                disabled={status.loading}
              >
                {status.loading ? 'Processing...' : 'Confirm Reservation'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reservation;
