import React from 'react';
import { MapPin, Phone, MessageCircle } from 'lucide-react';

const Contact = () => {
  const phoneNumber = "919958166583"; // Primary number for WhatsApp
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi%20Rashmi%20Homemade%20Cakes,%20I%20would%20like%20to%20order%20a%20cake!`;

  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        
        <div className="contact-card">
          <div className="contact-info">
            <div className="contact-item">
              <MapPin className="contact-icon" size={48} />
              <div>
                <strong>Address:</strong>
                <p>11/7, Gulmohar Road, Shipra Suncity,<br/>Indirapuram, Ghaziabad 201014</p>
              </div>
            </div>
            
            <div className="contact-item">
              <Phone className="contact-icon" size={48} />
              <div>
                <strong>Call Us:</strong>
                <p>9958166583 / 9315236905</p>
              </div>
            </div>
          </div>
          
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn whatsapp-btn">
            <MessageCircle size={24} />
            ORDER NOW ON WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
