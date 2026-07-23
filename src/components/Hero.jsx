import React from 'react';

const Hero = () => {
  return (
    <section 
      className="min-vh-100 d-flex align-items-center justify-content-center text-center px-3"
      style={{
        /* Subtle overlay to make beige text readable while keeping the real image visible */
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url("https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container py-5 mt-5">
        <span 
          className="text-uppercase fw-semibold d-block mb-3" 
          style={{ color: 'var(--text-beige)', letterSpacing: '3px', fontSize: '0.75rem' }}
        >
          Wedding Photography & Films
        </span>
        
        <h1 
          className="display-4 fw-bold mb-4" 
          style={{ color: 'var(--bg-beige)', letterSpacing: '1px' }}
        >
          Capturing Emotional Elegance
        </h1>
        
        <p 
          className="mb-5 fs-6 mx-auto" 
          style={{ color: 'var(--text-beige)', maxWidth: '400px' }}
        >
          Timeless, candid wedding cinema tailored for luxury celebrations.
        </p>
        
        {/* Prominent Burgundy Button with Border */}
        <a 
          href="#contact" 
          className="btn btn-hero btn-lg w-100 py-3 rounded-0 text-uppercase shadow" 
          style={{ letterSpacing: '1px', fontSize: '0.85rem', maxWidth: '320px', margin: '0 auto', display: 'block',color:'#F8F3EA',backgroundColor:'#63222d' }}
        >
          Check Date Availability
        </a>
      </div>
    </section>
  );
};

export default Hero;