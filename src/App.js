import React, { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Showcase from './components/Showcase';
import Services from './components/Services';
import Contact from './components/Contact';
import CTA from './components/CTA';
import Particles from './components/Particles';
import './App.css';

function App() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Smooth scrolling for navigation
    const handleSmoothScroll = (e) => {
      e.preventDefault();
      const target = document.querySelector(e.target.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', handleSmoothScroll);
    });

    // Scroll-based animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.section').forEach(section => {
      observer.observe(section);
    });

    // Parallax effect for hero section
    const handleParallax = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      const hero = document.querySelector('.hero');
      if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleParallax);

    // Navbar background change on scroll
    const handleNavbarScroll = () => {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        if (window.scrollY > 100) {
          navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
          navbar.style.background = 'rgba(0, 0, 0, 0.8)';
        }
      }
    };

    window.addEventListener('scroll', handleNavbarScroll);

    // Micro-interactions for cards
    const handleCardHover = (e) => {
      if (e.type === 'mouseenter') {
        e.currentTarget.style.transform = 'scale(1.05)';
      } else {
        e.currentTarget.style.transform = 'scale(1)';
      }
    };

    document.querySelectorAll('.portfolio-item, .service-card').forEach(card => {
      card.addEventListener('mouseenter', handleCardHover);
      card.addEventListener('mouseleave', handleCardHover);
    });

    // Form submission
    const handleFormSubmit = (e) => {
      e.preventDefault();
      alert('Thank you for your message! We\'ll get back to you soon.');
    };

    const form = document.querySelector('.contact-form');
    if (form) {
      form.addEventListener('submit', handleFormSubmit);
    }

    return () => {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.removeEventListener('click', handleSmoothScroll);
      });
      window.removeEventListener('scroll', handleParallax);
      window.removeEventListener('scroll', handleNavbarScroll);
      document.querySelectorAll('.portfolio-item, .service-card').forEach(card => {
        card.removeEventListener('mouseenter', handleCardHover);
        card.removeEventListener('mouseleave', handleCardHover);
      });
      if (form) {
        form.removeEventListener('submit', handleFormSubmit);
      }
    };
  }, []);

  return (
    <div className="App">
      <Particles canvasRef={canvasRef} />
      <Navbar />
      <Hero />
      <About />
      <Showcase />
      <Services />
      <Contact />
    </div>
  );
}

export default App;
