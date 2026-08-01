import React from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerApp = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Customer Portal</h2>
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem', borderColor: 'white', color: 'white' }}>Logout</button>
        </div>
      </header>
      <main className="container" style={{ padding: '2rem' }}>
        <h3>Welcome!</h3>
        <p>This is where you will be able to browse cakes and raise orders.</p>
        <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--white)', borderRadius: '10px', boxShadow: 'var(--shadow-sm)' }}>
          <p><em>Order functionality coming soon...</em></p>
        </div>
      </main>
    </div>
  );
};

export default CustomerApp;
