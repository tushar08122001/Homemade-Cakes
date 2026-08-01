import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, ShieldCheck, ArrowLeft } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('customer'); // 'customer' or 'admin'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    // Simulate API call based on role
    try {
      const endpoint = role === 'admin' 
        ? 'http://localhost:5000/api/auth/admin/login' 
        : 'http://localhost:5000/api/auth/customer/login';
        
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (data.status === 'success') {
        // Store mock token
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
        
        // Redirect
        if (data.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/app');
        }
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Network error. Please make sure the backend is running.');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} /> Back to Home
        </Link>
        
        <h2 className="section-title" style={{ marginBottom: '1rem', marginTop: '1rem' }}>Welcome Back</h2>
        
        <div className="role-toggle">
          <button 
            className={`role-btn ${role === 'customer' ? 'active' : ''}`}
            onClick={() => { setRole('customer'); setError(''); }}
            type="button"
          >
            <User size={18} /> Customer
          </button>
          <button 
            className={`role-btn ${role === 'admin' ? 'active' : ''}`}
            onClick={() => { setRole('admin'); setError(''); }}
            type="button"
          >
            <ShieldCheck size={18} /> Admin
          </button>
        </div>
        
        <form className="login-form" onSubmit={handleLogin}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder={role === 'admin' ? "admin@rashmicakes.com" : "your@email.com"}
              required 
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder={role === 'admin' ? "admin123" : "Enter password"}
              required 
            />
          </div>
          
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            Login as {role === 'admin' ? 'Admin' : 'Customer'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
