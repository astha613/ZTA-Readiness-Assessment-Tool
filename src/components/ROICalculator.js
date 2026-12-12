import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './ROICalculator.css';

const ROICalculator = () => {
  const [inputs, setInputs] = useState({
    companySize: '',
    industry: '',
    currentSecurityBudget: 0,
    expectedBreachCost: 0,
    implementationTimeline: 12,
    employeeCount: 0,
    currentIncidents: 0,
    riskReductionTarget: 70
  });

  const [results, setResults] = useState(null);

  const industryMultipliers = {
    'healthcare': 1.8,
    'finance': 1.6,
    'retail': 1.3,
    'manufacturing': 1.4,
    'technology': 1.5,
    'education': 1.2,
    'other': 1.0
  };

  const companySizeMultipliers = {
    'startup': 0.8,
    'small': 1.0,
    'medium': 1.3,
    'large': 1.8,
    'enterprise': 2.2
  };

  const calculateROI = () => {
    const {
      companySize,
      industry,
      currentSecurityBudget,
      expectedBreachCost,
      implementationTimeline,
      employeeCount,
      currentIncidents,
      riskReductionTarget
    } = inputs;

    console.log('Calculating ROI with inputs:', inputs);

    if (!companySize || !industry || !currentSecurityBudget || !expectedBreachCost || !employeeCount) {
      alert('Please fill in all required fields marked with *');
      return;
    }

    if (currentSecurityBudget <= 0 || expectedBreachCost <= 0 || employeeCount <= 0) {
      alert('Please enter valid positive values for budget, incident cost, and employee count');
      return;
    }

    const sizeMultiplier = companySizeMultipliers[companySize] || 1.0;
    const industryMultiplier = industryMultipliers[industry] || 1.0;

    console.log('Multipliers:', { sizeMultiplier, industryMultiplier });

    // Calculate implementation costs
    const baseImplementationCost = 15000 * sizeMultiplier;
    const trainingCost = employeeCount * 150;
    const toolLicenses = employeeCount * 25 * 12; // Monthly per user cost
    const consultingCost = Math.min(employeeCount * 200, 25000); // Cap consulting costs

    const totalImplementationCost = baseImplementationCost + trainingCost + toolLicenses + consultingCost;

    // Calculate operational costs
    const ongoingMaintenance = totalImplementationCost * 0.15; // 15% annual maintenance
    const additionalStaff = employeeCount > 50 ? 60000 : 0; // Additional security staff for larger orgs

    // Calculate benefits
    const annualBreachCost = expectedBreachCost * currentIncidents;
    const riskReduction = riskReductionTarget / 100;
    const breachCostSavings = annualBreachCost * riskReduction;

    const productivitySavings = employeeCount * 500 * 0.1; // 10% productivity improvement
    const insuranceReduction = currentSecurityBudget * 0.15; // 15% insurance premium reduction
    const complianceSavings = industryMultiplier * 8000; // Compliance-related savings

    const totalAnnualBenefits = breachCostSavings + productivitySavings + insuranceReduction + complianceSavings;

    console.log('Calculated values:', {
      totalImplementationCost,
      totalAnnualBenefits,
      annualBreachCost,
      breachCostSavings
    });

    // Calculate ROI metrics
    const totalInvestment = totalImplementationCost + (ongoingMaintenance * 3); // 3-year period
    const totalBenefits = totalAnnualBenefits * 3;
    const netBenefit = totalBenefits - totalInvestment;
    const roiPercentage = totalInvestment > 0 ? (netBenefit / totalInvestment) * 100 : 0;

    const paybackPeriod = totalAnnualBenefits > 0 ? totalImplementationCost / totalAnnualBenefits : 0;

    const results = {
      totalInvestment,
      totalBenefits,
      netBenefit,
      roiPercentage,
      paybackPeriod,
      implementationCost: totalImplementationCost,
      annualBenefits: totalAnnualBenefits,
      threeYearBenefits: totalBenefits,
      breakdown: {
        baseImplementation: baseImplementationCost,
        training: trainingCost,
        licenses: toolLicenses,
        consulting: consultingCost,
        maintenance: ongoingMaintenance,
        staff: additionalStaff,
        breachSavings: breachCostSavings,
        productivitySavings,
        insuranceReduction,
        complianceSavings
      }
    };

    console.log('Final results:', results);
    setResults(results);
  };

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetCalculator = () => {
    setInputs({
      companySize: '',
      industry: '',
      currentSecurityBudget: 0,
      expectedBreachCost: 0,
      implementationTimeline: 12,
      employeeCount: 0,
      currentIncidents: 0,
      riskReductionTarget: 70
    });
    setResults(null);
  };

  const costBreakdownData = results ? [
    { name: 'Implementation', value: results.breakdown.baseImplementation || 0, fill: '#8884d8' },
    { name: 'Training', value: results.breakdown.training || 0, fill: '#82ca9d' },
    { name: 'Licenses', value: results.breakdown.licenses || 0, fill: '#ffc658' },
    { name: 'Consulting', value: results.breakdown.consulting || 0, fill: '#ff7c7c' },
    { name: 'Maintenance', value: results.breakdown.maintenance || 0, fill: '#8dd1e1' }
  ].filter(item => item.value > 0) : [];

  const benefitBreakdownData = results ? [
    { name: 'Breach Prevention', value: results.breakdown.breachSavings || 0, fill: '#4CAF50' },
    { name: 'Productivity', value: results.breakdown.productivitySavings || 0, fill: '#2196F3' },
    { name: 'Insurance Savings', value: results.breakdown.insuranceReduction || 0, fill: '#FF9800' },
    { name: 'Compliance', value: results.breakdown.complianceSavings || 0, fill: '#9C27B0' }
  ].filter(item => item.value > 0) : [];

  return (
    <div className="roi-calculator">
      <div className="calculator-header">
        <h2>Zero Trust Architecture ROI Calculator</h2>
        <p>Calculate the return on investment for ZTA implementation in your SME</p>
      </div>

      <div className="calculator-container">
        {!results ? (
          <div className="input-section">
            <div className="input-grid">
              <div className="input-group">
                <label>Company Size *</label>
                <select
                  value={inputs.companySize}
                  onChange={(e) => handleInputChange('companySize', e.target.value)}
                >
                  <option value="">Select company size</option>
                  <option value="startup">Startup (1-20 employees)</option>
                  <option value="small">Small (21-100 employees)</option>
                  <option value="medium">Medium (101-500 employees)</option>
                  <option value="large">Large (501-1000 employees)</option>
                  <option value="enterprise">Enterprise (1000+ employees)</option>
                </select>
              </div>

              <div className="input-group">
                <label>Industry *</label>
                <select
                  value={inputs.industry}
                  onChange={(e) => handleInputChange('industry', e.target.value)}
                >
                  <option value="">Select industry</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="finance">Finance</option>
                  <option value="retail">Retail/E-commerce</option>
                  <option value="manufacturing">Manufacturing</option>
                  <option value="technology">Technology</option>
                  <option value="education">Education</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="input-group">
                <label>Number of Employees *</label>
                <input
                  type="number"
                  value={inputs.employeeCount}
                  onChange={(e) => handleInputChange('employeeCount', parseInt(e.target.value) || 0)}
                  placeholder="Enter employee count"
                  min="1"
                  max="10000"
                />
              </div>

              <div className="input-group">
                <label>Current Annual Security Budget ($) *</label>
                <input
                  type="number"
                  value={inputs.currentSecurityBudget}
                  onChange={(e) => handleInputChange('currentSecurityBudget', parseInt(e.target.value) || 0)}
                  placeholder="Enter current budget"
                  min="0"
                />
              </div>

              <div className="input-group">
                <label>Average Cost per Security Incident ($) *</label>
                <input
                  type="number"
                  value={inputs.expectedBreachCost}
                  onChange={(e) => handleInputChange('expectedBreachCost', parseInt(e.target.value) || 0)}
                  placeholder="Cost per incident"
                  min="0"
                />
              </div>

              <div className="input-group">
                <label>Annual Security Incidents</label>
                <input
                  type="number"
                  value={inputs.currentIncidents}
                  onChange={(e) => handleInputChange('currentIncidents', parseInt(e.target.value) || 0)}
                  placeholder="Number of incidents per year"
                  min="0"
                />
              </div>

              <div className="input-group">
                <label>Target Risk Reduction (%)</label>
                <input
                  type="number"
                  value={inputs.riskReductionTarget}
                  onChange={(e) => handleInputChange('riskReductionTarget', parseInt(e.target.value) || 70)}
                  min="10"
                  max="95"
                />
              </div>

              <div className="input-group">
                <label>Implementation Timeline (months)</label>
                <input
                  type="number"
                  value={inputs.implementationTimeline}
                  onChange={(e) => handleInputChange('implementationTimeline', parseInt(e.target.value) || 12)}
                  min="6"
                  max="24"
                />
              </div>
            </div>

            <div className="calculate-section">
              <button onClick={calculateROI} className="calculate-button">
                Calculate ROI
              </button>
            </div>
          </div>
        ) : (
          <div className="results-section">
            <div className="roi-summary">
              <h3>ROI Summary (3-Year Period)</h3>
              <div className="summary-cards">
                <div className="summary-card">
                  <h4>Total Investment</h4>
                  <span className="amount">${results.totalInvestment.toLocaleString()}</span>
                </div>
                <div className="summary-card">
                  <h4>Total Benefits</h4>
                  <span className="amount positive">${results.totalBenefits.toLocaleString()}</span>
                </div>
                <div className="summary-card">
                  <h4>Net Benefit</h4>
                  <span className={`amount ${results.netBenefit > 0 ? 'positive' : 'negative'}`}>
                    ${results.netBenefit.toLocaleString()}
                  </span>
                </div>
                <div className="summary-card">
                  <h4>ROI</h4>
                  <span className={`amount ${results.roiPercentage > 0 ? 'positive' : 'negative'}`}>
                    {results.roiPercentage.toFixed(1)}%
                  </span>
                </div>
                <div className="summary-card">
                  <h4>Payback Period</h4>
                  <span className="amount">{results.paybackPeriod.toFixed(1)} months</span>
                </div>
              </div>
            </div>

            <div className="charts-section">
              <div className="chart-container">
                <h4>Investment Breakdown</h4>
                {costBreakdownData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={costBreakdownData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {costBreakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="no-data">No investment data to display</div>
                )}
              </div>

              <div className="chart-container">
                <h4>Benefits Breakdown</h4>
                {benefitBreakdownData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={benefitBreakdownData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {benefitBreakdownData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="no-data">No benefits data to display</div>
                )}
              </div>
            </div>

            <div className="detailed-breakdown">
              <h4>Detailed Cost Breakdown</h4>
              <div className="breakdown-grid">
                <div className="breakdown-item">
                  <span className="label">Base Implementation:</span>
                  <span className="value">${results.breakdown.baseImplementation.toLocaleString()}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">Employee Training:</span>
                  <span className="value">${results.breakdown.training.toLocaleString()}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">Software Licenses:</span>
                  <span className="value">${results.breakdown.licenses.toLocaleString()}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">Consulting Services:</span>
                  <span className="value">${results.breakdown.consulting.toLocaleString()}</span>
                </div>
                <div className="breakdown-item">
                  <span className="label">Annual Maintenance:</span>
                  <span className="value">${results.breakdown.maintenance.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="recommendations">
              <h4>SME-Specific Recommendations</h4>
              <div className="recommendations-grid">
                {results.roiPercentage > 100 && (
                  <div className="recommendation-card positive">
                    <h5>💰 Excellent ROI</h5>
                    <p>Your ZTA investment shows strong returns. Consider accelerating implementation to capture benefits sooner.</p>
                  </div>
                )}

                {results.roiPercentage > 50 && results.roiPercentage <= 100 && (
                  <div className="recommendation-card neutral">
                    <h5>📈 Good ROI</h5>
                    <p>Solid return on investment. Focus on high-impact, low-cost improvements first.</p>
                  </div>
                )}

                {results.roiPercentage <= 50 && (
                  <div className="recommendation-card caution">
                    <h5>⚠️ Consider Phased Approach</h5>
                    <p>ROI is moderate. Consider starting with pilot projects and scaling based on results.</p>
                  </div>
                )}

                <div className="recommendation-card">
                  <h5>🎯 Implementation Tips for SMEs</h5>
                  <ul>
                    <li>Start with identity and access management</li>
                    <li>Leverage cloud-based security tools for cost efficiency</li>
                    <li>Consider managed security service providers</li>
                    <li>Focus on employee training for maximum impact</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button onClick={resetCalculator} className="reset-button">
                Calculate New Scenario
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ROICalculator;
