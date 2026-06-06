import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LayoutDashboard, ShoppingBag, Calendar, Users, Settings, LogOut, TrendingUp, DollarSign } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  // Dummy Admin Analytics State
  const [analytics, setAnalytics] = useState({
    totalOrders: 145,
    totalRevenue: 45000,
    activeReservations: 12
  });

  useEffect(() => {
    // Check if user is logged in
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login');
    } else {
      setUser(JSON.parse(userInfo));
    }
  }, [navigate]);

  const logoutHandler = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  if (!user) return <div className="loading-spinner">Loading...</div>;

  const isAdmin = user.role === 'admin';

  return (
    <div className="dashboard-page">
      <div className="container dashboard-container">
        
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <div className="user-profile-summary">
            <div className="avatar">{user.name.charAt(0)}</div>
            <div>
              <h3>{user.name}</h3>
              <p className="role-badge">{isAdmin ? 'Administrator' : 'Customer'}</p>
            </div>
          </div>

          <nav className="dashboard-nav">
            {isAdmin ? (
              <>
                <button className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
                  <LayoutDashboard size={20} /> Overview
                </button>
                <button className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                  <ShoppingBag size={20} /> Manage Orders
                </button>
                <button className={`nav-btn ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
                  <Calendar size={20} /> Reservations
                </button>
                <button className={`nav-btn ${activeTab === 'menu' ? 'active' : ''}`} onClick={() => setActiveTab('menu')}>
                  <Settings size={20} /> Menu Items
                </button>
              </>
            ) : (
              <>
                <button className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
                  <LayoutDashboard size={20} /> My Profile
                </button>
                <button className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
                  <ShoppingBag size={20} /> Order History
                </button>
                <button className={`nav-btn ${activeTab === 'reservations' ? 'active' : ''}`} onClick={() => setActiveTab('reservations')}>
                  <Calendar size={20} /> My Reservations
                </button>
              </>
            )}
            
            <button className="nav-btn logout-btn" onClick={logoutHandler}>
              <LogOut size={20} /> Logout
            </button>
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="dashboard-content">
          <div className="dashboard-header">
            <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
            <p>Welcome back, {user.name}!</p>
          </div>

          {/* Render Active Tab */}
          <div className="tab-content">
            {activeTab === 'overview' && isAdmin && (
              <div className="analytics-grid">
                <div className="stat-card">
                  <div className="stat-icon"><TrendingUp size={24} /></div>
                  <div className="stat-details">
                    <h3>Total Orders</h3>
                    <p className="stat-value">{analytics.totalOrders}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon revenue"><DollarSign size={24} /></div>
                  <div className="stat-details">
                    <h3>Total Revenue</h3>
                    <p className="stat-value">₹{analytics.totalRevenue}</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon reservations"><Calendar size={24} /></div>
                  <div className="stat-details">
                    <h3>Active Reservations</h3>
                    <p className="stat-value">{analytics.activeReservations}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'overview' && !isAdmin && (
              <div className="profile-details">
                <div className="info-group">
                  <label>Full Name</label>
                  <p>{user.name}</p>
                </div>
                <div className="info-group">
                  <label>Email Address</label>
                  <p>{user.email}</p>
                </div>
                <div className="info-group">
                  <label>Phone Number</label>
                  <p>{user.phone}</p>
                </div>
                <button className="btn btn-outline mt-3">Edit Profile</button>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="empty-state">
                <ShoppingBag size={48} className="empty-icon" />
                <h3>No Orders Yet</h3>
                <p>{isAdmin ? "You don't have any incoming orders right now." : "You haven't placed any orders yet."}</p>
                {!isAdmin && <button className="btn btn-primary mt-3" onClick={() => navigate('/menu')}>Start Ordering</button>}
              </div>
            )}

            {activeTab === 'reservations' && (
              <div className="empty-state">
                <Calendar size={48} className="empty-icon" />
                <h3>No Reservations</h3>
                <p>No table bookings found.</p>
                {!isAdmin && <button className="btn btn-primary mt-3" onClick={() => navigate('/reservation')}>Book a Table</button>}
              </div>
            )}
            
            {activeTab === 'menu' && isAdmin && (
              <div className="admin-menu-manager">
                 <div className="manager-header">
                    <h3>Menu Management</h3>
                    <button className="btn btn-primary">+ Add New Item</button>
                 </div>
                 <p className="mt-3">Menu item list will appear here.</p>
              </div>
            )}
          </div>
        </main>

      </div>
    </div>
  );
};

export default Dashboard;
