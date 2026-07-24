import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar fixed-top navbar-light-glass py-3 px-md-4 px-2 shadow-sm">
      <div className="container-fluid">
        {/* Wrapping in an <a> tag so users can click it to scroll to the top */}
        <a className="navbar-brand d-flex align-items-center gap-3" href="#" style={{ textDecoration: 'none' }}>
          
          {/* The clean, transparent logo you just made */}
          <img 
            src="/logo-modified.png" 
            alt="Camour Logo" 
            width="45" 
            height="45" 
          />
          
          {/* Brand Text Stack */}
          <div className="d-flex flex-column justify-content-center">
            <span 
              className="brand-font text-burgundy fw-bold m-0" 
              style={{ fontSize: '1.75rem', letterSpacing: '3px', lineHeight: '1' }}
            >
              CAMOUR
            </span>
            <span 
              className="text-muted text-uppercase" 
              style={{ fontSize: '0.65rem', letterSpacing: '5px', fontWeight: '600', marginTop: '2px' }}
            >
              Productions
            </span>
          </div>
          
        </a>
      </div>
    </nav>
  );
};

export default Navbar;