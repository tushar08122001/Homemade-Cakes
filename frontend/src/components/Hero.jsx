import React from 'react';
import { Heart } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap' }}>
        <div className="hero-content animate-fade-in-down">
          <div className="brand-title">Rashmi</div>
          <div className="brand-subtitle">Homemade Cakes</div>
          <p className="tagline">
            <Heart size={20} color="var(--primary-color)" />
            Made with love, just for you!
            <Heart size={20} color="var(--primary-color)" />
          </p>
          <a href="#contact" className="btn btn-primary">
            Order Now
          </a>
        </div>
        <div className="hero-image-container animate-fade-in-up">
          {/* Using a placeholder image since no actual cake image was provided in files. */}
          <img 
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Delicious Homemade Cake" 
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
