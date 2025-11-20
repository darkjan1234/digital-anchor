import React from 'react';

const Showcase = () => {
  return (
    <section id="dashboard" className="section dashboard">
      <div className="container">
        <h2>Dashboard Preview</h2>
        <div className="dashboard-grid">
          <div className="dashboard-item">
            <div className="item-content">
              <h3>Goals Overview</h3>
              <p>Track progress on your life goals with visual charts and AI insights.</p>
            </div>
          </div>
          <div className="dashboard-item">
            <div className="item-content">
              <h3>Task Management</h3>
              <p>Organize tasks with smart prioritization and deadline tracking.</p>
            </div>
          </div>
          <div className="dashboard-item">
            <div className="item-content">
              <h3>Financial Dashboard</h3>
              <p>Monitor expenses, savings, and investments in one unified view.</p>
            </div>
          </div>
          <div className="dashboard-item">
            <div className="item-content">
              <h3>Health Metrics</h3>
              <p>View wellness data, fitness goals, and personalized health tips.</p>
            </div>
          </div>
          <div className="dashboard-item">
            <div className="item-content">
              <h3>AI Recommendations</h3>
              <p>Get tailored suggestions to improve productivity and well-being.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
