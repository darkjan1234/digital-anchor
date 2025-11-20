import React from 'react';

const About = () => {
  return (
    <section id="why-choose-us" className="section why-choose-us">
      <div className="container">
        <h2>Why Choose Us</h2>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">⚡</div>
            <h3>All-in-One Platform</h3>
            <p>Integrate all aspects of your life into a single, intelligent system.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>Your data is protected with enterprise-grade security and privacy.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🚀</div>
            <h3>AI-Powered Insights</h3>
            <p>Leverage advanced AI to gain personalized insights and recommendations.</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🌟</div>
            <h3>Premium Experience</h3>
            <p>Enjoy a sleek, futuristic interface designed for peak productivity.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
