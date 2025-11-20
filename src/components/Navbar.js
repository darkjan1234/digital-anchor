import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Digital Anchor</div>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#why-choose-us">Why Choose Us</a></li>
          <li><a href="#dashboard">Dashboard</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#testimonials">Testimonials</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
