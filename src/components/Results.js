import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Results.css';

const Results = () => {
  const navigate = useNavigate();
  const score = parseInt(localStorage.getItem('ztaAssessmentScore')) || 0;
  const responses = JSON.parse(localStorage.getItem('ztaAssessmentResponses')) || {};

  const getReadinessLevel = (score) => {
    if (score >= 80) return { level: 'High', color: '#4CAF50', description: 'Your organization is well-prepared for ZTA implementation.' };
    if (score >= 60) return { level: 'Medium', color: '#FF9800', description: 'Your organization has moderate readiness for ZTA.' };
    if (score >= 40) return { level: 'Low', color: '#FFC107', description: 'Your organization needs improvement before ZTA implementation.' };
    return { level: 'Very Low', color: '#F44336', description: 'Your organization requires significant preparation for ZTA.' };
  };

  const readiness = getReadinessLevel(score);

  const riskCategories = [
    { name: 'Financial', value: 25, fill: '#8884d8' },
    { name: 'Technical', value: 30, fill: '#82ca9d' },
    { name: 'Operational', value: 25, fill: '#ffc658' },
    { name: 'Supply Chain', value: 20, fill: '#ff7c7c' }
  ];

  const sectionScores = [
    { name: 'Security Infrastructure', score: 75 },
    { name: 'Risk Management', score: 60 },
    { name: 'Organizational Factors', score: 45 },
    { name: 'Supply Chain', score: 55 }
  ];

  const recommendations = [
    {
      category: 'Immediate Actions',
      items: [
        'Conduct a comprehensive security audit',
        'Implement multi-factor authentication (MFA)',
        'Develop an incident response plan',
        'Train employees on security best practices'
      ]
    },
    {
      category: 'Short-term Goals (1-3 months)',
      items: [
        'Deploy network segmentation',
        'Implement identity and access management (IAM)',
        'Establish continuous monitoring processes',
        'Review and update security policies'
      ]
    },
    {
      category: 'Medium-term Objectives (3-6 months)',
      items: [
        'Integrate advanced threat detection tools',
        'Implement zero-trust network architecture',
        'Conduct regular security awareness training',
        'Establish vendor risk management processes'
      ]
    },
    {
      category: 'Long-term Strategy (6-12 months)',
      items: [
        'Achieve full zero-trust implementation',
        'Implement automated security orchestration',
        'Establish comprehensive compliance monitoring',
        'Develop advanced threat hunting capabilities'
      ]
    }
  ];

  return (
    <div className="results">
      <div className="results-header">
        <h2>Assessment Results</h2>
        <div className="score-display">
          <div className="score-circle" style={{ borderColor: readiness.color }}>
            <span className="score-number">{score}%</span>
            <span className="score-label">Readiness</span>
          </div>
          <div className="readiness-info">
            <h3>{readiness.level} Readiness</h3>
            <p>{readiness.description}</p>
          </div>
        </div>
      </div>

      <div className="results-content">
        <div className="charts-section">
          <div className="chart-container">
            <h3>Risk Category Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={riskCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {riskCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-container">
            <h3>Section Scores</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sectionScores}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="recommendations-section">
          <h3>Implementation Roadmap</h3>
          {recommendations.map((category, index) => (
            <div key={index} className="recommendation-category">
              <h4>{category.category}</h4>
              <ul>
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="action-buttons">
          <button onClick={() => navigate('/cost-calculator')} className="action-button">
            Calculate Implementation Costs
          </button>
          <button onClick={() => navigate('/roadmap')} className="action-button">
            View Detailed Roadmap
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
