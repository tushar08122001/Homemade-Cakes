import React from 'react';
import { Link } from 'react-router-dom';
import { CakeSlice } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <CakeSlice size={28} color="var(--primary-color)" />
          <span className="brand-name">Rashmi</span>
        </Link>
        <nav>
          <Link to="/login" className="btn btn-outline">Login</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
