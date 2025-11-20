import React from 'react';

const Services = () => {
  return (
    <section id="features" className="section features">
      <div className="container">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card feature-card-3d">
            <div className="feature-card-inner">
              <div className="feature-card-front">
                <div className="feature-icon">🎯</div>
                <h3>Goals</h3>
                <p>Set and track personal and professional goals with AI-driven insights.</p>
              </div>
              <div className="feature-card-back">
                <div className="feature-icon">🎯</div>
                <h3>Smart Goal Tracking</h3>
                <p>AI-powered progress analysis and milestone celebrations.</p>
              </div>
            </div>
          </div>
          <div className="feature-card feature-card-3d">
            <div className="feature-card-inner">
              <div className="feature-card-front">
                <div className="feature-icon">📋</div>
                <h3>Tasks</h3>
                <p>Manage daily tasks with smart prioritization and reminders.</p>
              </div>
              <div className="feature-card-back">
                <div className="feature-icon">📋</div>
                <h3>Intelligent Task Management</h3>
                <p>Automated scheduling and productivity optimization.</p>
              </div>
            </div>
          </div>
          <div className="feature-card feature-card-3d">
            <div className="feature-card-inner">
              <div className="feature-card-front">
                <div className="feature-icon">💰</div>
                <h3>Finance</h3>
                <p>Monitor budgets, expenses, and investments in real-time.</p>
              </div>
              <div className="feature-card-back">
                <div className="feature-icon">💰</div>
                <h3>Financial Intelligence</h3>
                <p>Predictive analytics and personalized saving strategies.</p>
              </div>
            </div>
          </div>
          <div className="feature-card feature-card-3d">
            <div className="feature-card-inner">
              <div className="feature-card-front">
                <div className="feature-icon">❤️</div>
                <h3>Health</h3>
                <p>Track wellness metrics, fitness goals, and health habits.</p>
              </div>
              <div className="feature-card-back">
                <div className="feature-icon">❤️</div>
                <h3>Holistic Health Monitoring</h3>
                <p>Comprehensive wellness tracking with AI health insights.</p>
              </div>
            </div>
          </div>
          <div className="feature-card feature-card-3d">
            <div className="feature-card-inner">
              <div className="feature-card-front">
                <div className="feature-icon">🤖</div>
                <h3>AI Assistant</h3>
                <p>Get personalized recommendations to optimize your life.</p>
              </div>
              <div className="feature-card-back">
                <div className="feature-icon">🤖</div>
                <h3>Advanced AI Companion</h3>
                <p>24/7 intelligent assistance for all aspects of your life.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
