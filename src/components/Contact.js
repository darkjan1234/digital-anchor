import React from 'react';

const Contact = () => {
  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <h2>Testimonials</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>"Life OS has transformed how I manage my day. Everything in one place, powered by AI!"</p>
            <cite>- Alex Johnson, Entrepreneur</cite>
          </div>
          <div className="testimonial-card">
            <p>"The dashboard is stunning and intuitive. My productivity has skyrocketed."</p>
            <cite>- Sarah Lee, Designer</cite>
          </div>
          <div className="testimonial-card">
            <p>"Finally, a platform that understands my needs. Secure, smart, and seamless."</p>
            <cite>- Michael Chen, Developer</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
