import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <div className="home">
      <Header />
      <main>
        <Hero />
        <About />
        <Contact />
      </main>
      <footer>
        <p>&copy; {new Date().getFullYear()} Rashmi Homemade Cakes. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
