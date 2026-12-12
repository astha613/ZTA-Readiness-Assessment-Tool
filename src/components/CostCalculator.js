import React, { useState } from 'react';
import './CostCalculator.css';

const CostCalculator = () => {
  const [inputs, setInputs] = useState({
    companySize: 'small',
    currentSecurityBudget: 50000,
    implementationTimeline: '6',
    trainingCosts: 10000,
    hardwareCosts: 25000,
    softwareCosts: 75000,
    consultingCosts: 30000
  });

  const [costs, setCosts] = useState({
    totalCost: 0,
    yearlyCost: 0,
    roi: 0,
    paybackPeriod: 0
  });

  const companySizes = {
    small: { employees: 50, multiplier: 1 },
    medium: { employees: 200, multiplier: 2.5 },
    large: { employees: 500, multiplier: 5 }
  };

  const calculateCosts = () => {
    const size = companySizes[inputs.companySize];
    
    // Base costs adjusted by company size
    const adjustedTraining = inputs.trainingCosts * size.multiplier;
    const adjustedHardware = inputs.hardwareCosts * size.multiplier;
    const adjustedSoftware = inputs.softwareCosts * size.multiplier;
    const adjustedConsulting = inputs.consultingCosts * size.multiplier;
    
    const totalCost = adjustedTraining + adjustedHardware + adjustedSoftware + adjustedConsulting;
    
    // Estimate yearly operational costs (15% of total implementation cost)
    const yearlyCost = totalCost * 0.15;
    
    // Estimate benefits (based on research findings)
    const estimatedSavings = size.employees * 2500; // Average savings per employee from reduced breaches
    const productivityGains = size.employees * 1200; // Productivity improvements
    const totalBenefits = estimatedSavings + productivityGains;
    
    // ROI calculation
    const roi = ((totalBenefits - totalCost) / totalCost) * 100;
    const paybackPeriod = totalCost / totalBenefits;
    
    setCosts({
      totalCost: Math.round(totalCost),
      yearlyCost: Math.round(yearlyCost),
      roi: Math.round(roi * 100) / 100,
      paybackPeriod: Math.round(paybackPeriod * 100) / 100
    });
  };

  const handleInputChange = (field, value) => {
    setInputs({
      ...inputs,
      [field]: value
    });
  };

  React.useEffect(() => {
    calculateCosts();
  }, [inputs]);

  return (
    <div className="cost-calculator">
      <div className="calculator-header">
        <h2>ZTA Implementation Cost Calculator</h2>
        <p>Estimate the costs and ROI of implementing Zero Trust Architecture</p>
      </div>

      <div className="calculator-content">
        <div className="input-section">
          <div className="input-group">
            <label>Company Size:</label>
            <select 
              value={inputs.companySize}
              onChange={(e) => handleInputChange('companySize', e.target.value)}
            >
              <option value="small">Small (1-50 employees)</option>
              <option value="medium">Medium (51-200 employees)</option>
              <option value="large">Large (200+ employees)</option>
            </select>
          </div>

          <div className="input-group">
            <label>Current Annual Security Budget ($):</label>
            <input
              type="number"
              value={inputs.currentSecurityBudget}
              onChange={(e) => handleInputChange('currentSecurityBudget', parseInt(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Implementation Timeline (months):</label>
            <select
              value={inputs.implementationTimeline}
              onChange={(e) => handleInputChange('implementationTimeline', e.target.value)}
            >
              <option value="3">3 months</option>
              <option value="6">6 months</option>
              <option value="9">9 months</option>
              <option value="12">12 months</option>
            </select>
          </div>

          <div className="input-group">
            <label>Training Costs ($):</label>
            <input
              type="number"
              value={inputs.trainingCosts}
              onChange={(e) => handleInputChange('trainingCosts', parseInt(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Hardware Costs ($):</label>
            <input
              type="number"
              value={inputs.hardwareCosts}
              onChange={(e) => handleInputChange('hardwareCosts', parseInt(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Software Costs ($):</label>
            <input
              type="number"
              value={inputs.softwareCosts}
              onChange={(e) => handleInputChange('softwareCosts', parseInt(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>Consulting Costs ($):</label>
            <input
              type="number"
              value={inputs.consultingCosts}
              onChange={(e) => handleInputChange('consultingCosts', parseInt(e.target.value))}
            />
          </div>
        </div>

        <div className="results-section">
          <h3>Cost Analysis Results</h3>
          
          <div className="cost-summary">
            <div className="cost-item">
              <span className="cost-label">Total Implementation Cost:</span>
              <span className="cost-value">${costs.totalCost.toLocaleString()}</span>
            </div>
            
            <div className="cost-item">
              <span className="cost-label">Annual Operational Cost:</span>
              <span className="cost-value">${costs.yearlyCost.toLocaleString()}</span>
            </div>
            
            <div className="cost-item">
              <span className="cost-label">Estimated Annual Benefits:</span>
              <span className="cost-value">${Math.round(costs.totalCost * (costs.roi / 100 + 1)).toLocaleString()}</span>
            </div>
            
            <div className="cost-item">
              <span className="cost-label">Return on Investment (ROI):</span>
              <span className={`cost-value ${costs.roi > 0 ? 'positive' : 'negative'}`}>
                {costs.roi > 0 ? '+' : ''}{costs.roi}%
              </span>
            </div>
            
            <div className="cost-item">
              <span className="cost-label">Payback Period:</span>
              <span className="cost-value">{costs.paybackPeriod} years</span>
            </div>
          </div>

          <div className="cost-breakdown">
            <h4>Cost Breakdown</h4>
            <div className="breakdown-chart">
              <div className="breakdown-item">
                <span className="breakdown-label">Training</span>
                <div className="breakdown-bar">
                  <div className="breakdown-fill training" style={{ width: '20%' }}></div>
                </div>
                <span className="breakdown-value">${Math.round(inputs.trainingCosts * companySizes[inputs.companySize].multiplier).toLocaleString()}</span>
              </div>
              
              <div className="breakdown-item">
                <span className="breakdown-label">Hardware</span>
                <div className="breakdown-bar">
                  <div className="breakdown-fill hardware" style={{ width: '30%' }}></div>
                </div>
                <span className="breakdown-value">${Math.round(inputs.hardwareCosts * companySizes[inputs.companySize].multiplier).toLocaleString()}</span>
              </div>
              
              <div className="breakdown-item">
                <span className="breakdown-label">Software</span>
                <div className="breakdown-bar">
                  <div className="breakdown-fill software" style={{ width: '35%' }}></div>
                </div>
                <span className="breakdown-value">${Math.round(inputs.softwareCosts * companySizes[inputs.companySize].multiplier).toLocaleString()}</span>
              </div>
              
              <div className="breakdown-item">
                <span className="breakdown-label">Consulting</span>
                <div className="breakdown-bar">
                  <div className="breakdown-fill consulting" style={{ width: '15%' }}></div>
                </div>
                <span className="breakdown-value">${Math.round(inputs.consultingCosts * companySizes[inputs.companySize].multiplier).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostCalculator;
