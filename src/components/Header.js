import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>ZTA Readiness Assessment Tool</h1>
        <p>for Small and Medium Businesses</p>
        <nav className="nav">
          <Link to="/" className="nav-link">Assessment</Link>
          <Link to="/results" className="nav-link">Results</Link>
          <Link to="/cost-calculator" className="nav-link">Cost Calculator</Link>
          <Link to="/roadmap" className="nav-link">Implementation Roadmap</Link>
          <Link to="/advanced-risk-assessment" className="nav-link">Advanced Risk Assessment</Link>
          <Link to="/supply-chain-risk" className="nav-link">Supply Chain Risk</Link>
          <Link to="/roi-calculator" className="nav-link">ROI Calculator</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
