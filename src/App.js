import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Assessment from './components/Assessment';
import Results from './components/Results';
import CostCalculator from './components/CostCalculator';
import Roadmap from './components/Roadmap';
import AdvancedRiskAssessment from './components/AdvancedRiskAssessment';
import SupplyChainRiskAssessment from './components/SupplyChainRiskAssessment';
import ROICalculator from './components/ROICalculator';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Assessment />} />
            <Route path="/results" element={<Results />} />
            <Route path="/cost-calculator" element={<CostCalculator />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/advanced-risk-assessment" element={<AdvancedRiskAssessment />} />
            <Route path="/supply-chain-risk" element={<SupplyChainRiskAssessment />} />
            <Route path="/roi-calculator" element={<ROICalculator />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
