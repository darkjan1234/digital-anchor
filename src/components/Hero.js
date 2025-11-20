import React from 'react';
import Particles from './Particles';
import ThreeDScene from './ThreeDScene';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <ThreeDScene />
      <Particles />
      <div className="hero-content">
        <h1 className="hero-title">Your Life. Digital Anchor.</h1>
        <p className="hero-subtitle">Manage goals, tasks, finances, wellness, learning, and productivity in a single super-app.</p>
        <a href="#features" className="cta-button">Start Your Digital Life</a>
      </div>
      <div className="floating-shapes">
        <div className="shape shape1"></div>
        <div className="shape shape2"></div>
        <div className="shape shape3"></div>
      </div>
    </section>
  );
};

export default Hero;
