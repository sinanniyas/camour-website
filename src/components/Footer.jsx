// eslint-disable-next-line no-unused-vars
import React from 'react';

const Footer = () => {
  return (
    <footer className="py-5 border-top" style={{ backgroundColor: '#F0F0F0' }}>
      <div className="container px-3 text-center">
        
        {/* Instagram Showcase Box - Now White to pop off the gray background */}
        <div 
          className="bg-white p-5 rounded-2 mb-5 mx-auto shadow-sm" 
          style={{ maxWidth: '450px', border: '1px solid rgba(58, 18, 25, 0.1)' }}
        >
          <h3 className="brand-font text-burgundy fs-4 mb-2">Follow Our Journey</h3>
          <p className="text-muted small mb-4">
            See our latest behind-the-scenes moments, cinematic reels, and featured weddings on Instagram.
          </p>
          <a 
            href="https://instagram.com/camour.production" 
            target="_blank" 
            rel="noreferrer" 
            className="btn btn-outline-burgundy px-4 py-3 text-uppercase w-100" 
            style={{ letterSpacing: '1px', fontSize: '0.8rem' }}
          >
            @camourproductions
          </a>
        </div>

        {/* Bottom Copyright Area */}
        <span 
          className="brand-font text-burgundy fw-bold fs-5 d-block mb-3" 
          style={{ letterSpacing: '2px' }}
        >
          CAMOUR PRODUCTIONS
        </span>
        <small className="text-muted d-block pb-3">
          © 2026 Camour Productions. All rights reserved.
        </small>
        
      </div>
    </footer>
  );
};

export default Footer;