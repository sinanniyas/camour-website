import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
       <ContactForm />
      <Services />
      <Gallery />
      
      
      <footer className="py-4 bg-dark text-center text-white-50 fs-7">
        <small>© 2026 Camour Productions. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;