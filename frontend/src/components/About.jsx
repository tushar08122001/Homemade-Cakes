import React from 'react';
import { Cake, Sparkles, Utensils, Star } from 'lucide-react';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <h2 className="section-title">Our Story</h2>
        
        <div className="about-grid">
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1557925923-33b251d59084?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Baking with love" 
              style={{ borderRadius: '20px', boxShadow: 'var(--shadow-lg)' }}
            />
          </div>
          
          <div className="about-text">
            <p>
              Welcome to <strong>Rashmi Homemade Cakes</strong>, where every slice tells a story of passion, quality, and love. We believe that a cake is not just a dessert; it's a centerpiece of your most cherished celebrations.
            </p>
            <p>
              Located in the heart of Indirapuram, we bake all our cakes from scratch in our home kitchen. We use only the finest, freshest ingredients to ensure that every bite is as delicious as it looks. 
            </p>
            
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">
                  <Cake size={24} />
                </div>
                <div className="feature-title">100% Homemade</div>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <Sparkles size={24} />
                </div>
                <div className="feature-title">Fresh Ingredients</div>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <Utensils size={24} />
                </div>
                <div className="feature-title">Custom Designs</div>
              </div>
              <div className="feature">
                <div className="feature-icon">
                  <Star size={24} />
                </div>
                <div className="feature-title">Made with Love</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
