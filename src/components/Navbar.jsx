import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar fixed-top navbar-light-glass py-2 px-3">
      <div className="container-fluid justify-content-center">
        <span className="brand-font text-burgundy fw-bold fs-4 m-0" style={{ letterSpacing: '2px' }}>
          CAMOUR
        </span>
      </div>
    </nav>
  );
};

export default Navbar;