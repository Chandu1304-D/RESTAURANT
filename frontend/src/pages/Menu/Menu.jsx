import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, Star, Heart } from 'lucide-react';
import './Menu.css';

const Menu = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters state
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('All');
  const [isVeg, setIsVeg] = useState('All');

  const categories = ['All', 'South Indian', 'North Indian', 'Chinese', 'Tandoori Specials', 'Biryani', 'Beverages', 'Desserts'];

  // Dummy fallback data just in case backend is empty
  const dummyFoods = [
    { _id: '1', name: 'Hyderabadi Chicken Biryani', category: 'Biryani', price: 320, isVeg: false, rating: 4.9, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&auto=format&fit=crop', description: 'Authentic dum biryani.' },
    { _id: '2', name: 'Paneer Butter Masala', category: 'North Indian', price: 260, isVeg: true, rating: 4.8, image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc0?w=800&auto=format&fit=crop', description: 'Rich tomato gravy with paneer.' },
    { _id: '3', name: 'Gongura Mutton', category: 'South Indian', price: 380, isVeg: false, rating: 4.7, image: 'https://images.unsplash.com/photo-1599487405270-8b01a24d7d13?w=800&auto=format&fit=crop', description: 'Spicy mutton curry with gongura leaves.' },
    { _id: '4', name: 'Veg Manchurian', category: 'Chinese', price: 220, isVeg: true, rating: 4.5, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=800&auto=format&fit=crop', description: 'Crispy veggie balls in soy sauce.' },
  ];

  useEffect(() => {
    const fetchFoods = async () => {
      setLoading(true);
      try {
        let url = `/api/foods?keyword=${keyword}`;
        if (category !== 'All') url += `&category=${category}`;
        if (isVeg !== 'All') url += `&isVeg=${isVeg === 'Veg' ? 'true' : 'false'}`;

        // Attempt to fetch from API, if fails or empty, use fallback
        const { data } = await axios.get(url).catch(() => ({ data: [] }));
        
        if (data.length > 0) {
          setFoods(data);
        } else {
          // Fallback static filtering
          let filtered = dummyFoods;
          if (keyword) filtered = filtered.filter(f => f.name.toLowerCase().includes(keyword.toLowerCase()));
          if (category !== 'All') filtered = filtered.filter(f => f.category === category);
          if (isVeg !== 'All') filtered = filtered.filter(f => f.isVeg === (isVeg === 'Veg'));
          setFoods(filtered);
        }
      } catch (err) {
        setError('Failed to fetch menu');
      } finally {
        setLoading(false);
      }
    };

    // Debounce search slightly
    const delayDebounceFn = setTimeout(() => {
      fetchFoods();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [keyword, category, isVeg]);

  return (
    <div className="menu-page">
      {/* Menu Header */}
      <div className="menu-hero">
        <div className="menu-hero-overlay"></div>
        <div className="container menu-hero-content">
          <h1>Explore Our Menu</h1>
          <p>Discover a world of flavors tailored to your cravings.</p>
        </div>
      </div>

      <div className="container menu-container">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search dishes..." 
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <h3>Dietary Preference</h3>
            <div className="toggle-group">
              <button 
                className={`toggle-btn ${isVeg === 'All' ? 'active' : ''}`}
                onClick={() => setIsVeg('All')}
              >All</button>
              <button 
                className={`toggle-btn veg-btn ${isVeg === 'Veg' ? 'active' : ''}`}
                onClick={() => setIsVeg('Veg')}
              >Veg</button>
              <button 
                className={`toggle-btn non-veg-btn ${isVeg === 'Non-Veg' ? 'active' : ''}`}
                onClick={() => setIsVeg('Non-Veg')}
              >Non-Veg</button>
            </div>
          </div>

          <div className="filter-group">
            <h3>Categories</h3>
            <ul className="category-list">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <button 
                    className={`category-btn ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Menu Grid */}
        <main className="menu-content">
          {loading ? (
            <div className="loading-spinner">Loading...</div>
          ) : error && foods.length === 0 ? (
            <div className="error-message">{error}</div>
          ) : foods.length === 0 ? (
            <div className="no-foods-message">No dishes found matching your criteria.</div>
          ) : (
            <div className="menu-grid">
              {foods.map((food) => (
                <div key={food._id} className="menu-card">
                  <button className="wishlist-btn"><Heart size={20} /></button>
                  <div className="card-img-wrapper">
                    <img src={food.image} alt={food.name} />
                    <span className={`food-type ${food.isVeg ? 'veg' : 'non-veg'}`}></span>
                  </div>
                  <div className="card-content">
                    <div className="card-header">
                      <h3>{food.name}</h3>
                      <span className="price">₹{food.price}</span>
                    </div>
                    <p>{food.description}</p>
                    <div className="card-footer">
                      <span className="rating"><Star size={16} className="star filled" /> {food.rating}</span>
                      <button className="btn btn-primary add-to-cart-btn">Add</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Menu;
