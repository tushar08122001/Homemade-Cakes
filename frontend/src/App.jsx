import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="app">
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
}

export default App;
