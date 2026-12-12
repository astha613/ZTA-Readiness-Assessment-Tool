import React, { useState } from 'react';
import './AdvancedRiskAssessment.css';

const AdvancedRiskAssessment = () => {
  const [responses, setResponses] = useState({});
  const [currentSection, setCurrentSection] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const sections = [
    {
      title: "Financial Risk Factors",
      description: "Assess financial implications for SMEs",
      questions: [
        {
          id: "budget_constraints",
          question: "What is your annual IT security budget?",
          options: [
            "Less than $10,000",
            "$10,000 - $50,000",
            "$50,000 - $100,000",
            "$100,000 - $250,000",
            "More than $250,000"
          ],
          weight: 1.2
        },
        {
          id: "resource_availability",
          question: "How many dedicated IT security staff do you have?",
          options: [
            "None - outsourced or shared",
            "1 part-time person",
            "1-2 full-time staff",
            "3-5 staff members",
            "Dedicated security team (6+)"
          ],
          weight: 1.1
        },
        {
          id: "business_impact",
          question: "What would be the financial impact of a major security breach?",
          options: [
            "Minimal - under $50K",
            "Moderate - $50K-$200K",
            "Significant - $200K-$500K",
            "Severe - $500K-$1M",
            "Catastrophic - over $1M"
          ],
          weight: 1.3
        }
      ]
    },
    {
      title: "Technical Risk Factors",
      description: "Evaluate technical capabilities and gaps",
      questions: [
        {
          id: "legacy_systems",
          question: "What percentage of your systems are legacy/unsupported?",
          options: [
            "Less than 10%",
            "10-25%",
            "25-50%",
            "50-75%",
            "More than 75%"
          ],
          weight: 1.4
        },
        {
          id: "cloud_adoption",
          question: "What is your current cloud adoption level?",
          options: [
            "No cloud usage",
            "Experimental/Pilot projects",
            "Partial adoption (some workloads)",
            "Hybrid environment",
            "Cloud-first strategy"
          ],
          weight: 1.1
        },
        {
          id: "automation_level",
          question: "How automated are your security processes?",
          options: [
            "Fully manual",
            "Some basic automation",
            "Moderate automation",
            "Highly automated",
            "AI/ML driven security"
          ],
          weight: 1.2
        }
      ]
    },
    {
      title: "Operational Risk Factors",
      description: "Assess operational readiness and culture",
      questions: [
        {
          id: "security_culture",
          question: "How would you rate your organization's security culture?",
          options: [
            "Security is not a priority",
            "Basic awareness only",
            "Some security training",
            "Security-first mindset",
            "Security embedded in culture"
          ],
          weight: 1.3
        },
        {
          id: "incident_response",
          question: "Do you have a formal incident response plan?",
          options: [
            "No plan exists",
            "Basic plan, not tested",
            "Formal plan, tested occasionally",
            "Comprehensive plan with regular testing",
            "Automated response capabilities"
          ],
          weight: 1.4
        },
        {
          id: "vendor_management",
          question: "How do you manage third-party vendor risks?",
          options: [
            "No vendor risk management",
            "Basic contract reviews",
            "Some vendor assessments",
            "Formal vendor risk program",
            "Continuous vendor monitoring"
          ],
          weight: 1.2
        }
      ]
    }
  ];

  const handleResponse = (questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const calculateRiskScore = () => {
    let totalScore = 0;
    let maxScore = 0;

    sections.forEach(section => {
      section.questions.forEach(question => {
        const response = responses[question.id];
        if (response !== undefined) {
          const score = (response + 1) * question.weight; // +1 because array is 0-indexed
          totalScore += score;
          maxScore += 5 * question.weight; // Max score is 5 (0-4 options)
        }
      });
    });

    return Math.round((totalScore / maxScore) * 100);
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low Risk', color: '#4CAF50', description: 'Well-prepared for ZTA implementation' };
    if (score >= 60) return { level: 'Medium Risk', color: '#FF9800', description: 'Moderate preparation needed' };
    if (score >= 40) return { level: 'High Risk', color: '#FFC107', description: 'Significant preparation required' };
    return { level: 'Critical Risk', color: '#F44336', description: 'Immediate action required' };
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const resetAssessment = () => {
    setResponses({});
    setShowResults(false);
    setCurrentSection(0);
  };

  if (showResults) {
    const score = calculateRiskScore();
    const riskLevel = getRiskLevel(score);

    return (
      <div className="advanced-risk-assessment">
        <div className="assessment-header">
          <h2>Advanced Risk Assessment Results</h2>
          <p>Detailed risk analysis for SMEs implementing Zero Trust Architecture</p>
        </div>

        <div className="results-container">
          <div className="risk-score-card">
            <h3>Your Risk Score</h3>
            <div className="score-display" style={{ color: riskLevel.color }}>
              <span className="score-number">{score}%</span>
              <span className="risk-level">{riskLevel.level}</span>
            </div>
            <p className="risk-description">{riskLevel.description}</p>
          </div>

          <div className="risk-breakdown">
            <h3>Risk Category Breakdown</h3>
            {sections.map((section, index) => {
              const sectionResponses = section.questions.filter(q => responses[q.id] !== undefined);
              const sectionScore = sectionResponses.reduce((acc, q) => {
                return acc + ((responses[q.id] + 1) * q.weight);
              }, 0);
              const sectionMax = sectionResponses.reduce((acc, q) => acc + (5 * q.weight), 0);
              const sectionPercentage = Math.round((sectionScore / sectionMax) * 100);

              return (
                <div key={index} className="risk-category">
                  <h4>{section.title}</h4>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${sectionPercentage}%`,
                        backgroundColor: sectionPercentage >= 80 ? '#4CAF50' :
                                       sectionPercentage >= 60 ? '#FF9800' :
                                       sectionPercentage >= 40 ? '#FFC107' : '#F44336'
                      }}
                    ></div>
                  </div>
                  <span className="percentage">{sectionPercentage}%</span>
                </div>
              );
            })}
          </div>

          <div className="sme-recommendations">
            <h3>SME-Specific Recommendations</h3>
            <div className="recommendations-grid">
              {score < 40 && (
                <div className="recommendation-card priority-high">
                  <h4>🚨 Critical Actions Required</h4>
                  <ul>
                    <li>Conduct immediate security audit</li>
                    <li>Implement basic access controls</li>
                    <li>Develop incident response plan</li>
                    <li>Consider managed security services</li>
                  </ul>
                </div>
              )}

              {score >= 40 && score < 60 && (
                <div className="recommendation-card priority-medium">
                  <h4>⚠️ Preparation Phase</h4>
                  <ul>
                    <li>Assess current security tools</li>
                    <li>Plan network segmentation</li>
                    <li>Implement multi-factor authentication</li>
                    <li>Start security awareness training</li>
                  </ul>
                </div>
              )}

              {score >= 60 && (
                <div className="recommendation-card priority-low">
                  <h4>✅ Implementation Ready</h4>
                  <ul>
                    <li>Deploy Zero Trust pilot project</li>
                    <li>Scale security automation</li>
                    <li>Implement continuous monitoring</li>
                    <li>Establish security governance</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          <button onClick={resetAssessment} className="reset-button">
            Take Assessment Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="advanced-risk-assessment">
      <div className="assessment-header">
        <h2>Advanced Risk Assessment</h2>
        <p>Comprehensive risk analysis tailored for SMEs implementing Zero Trust Architecture</p>
        <div className="progress-indicator">
          Section {currentSection + 1} of {sections.length}
        </div>
      </div>

      <div className="assessment-container">
        <div className="section-card">
          <h3>{sections[currentSection].title}</h3>
          <p className="section-description">{sections[currentSection].description}</p>

          {sections[currentSection].questions.map((question, index) => (
            <div key={question.id} className="question-card">
              <h4>Question {index + 1}</h4>
              <p>{question.question}</p>
              <div className="options-grid">
                {question.options.map((option, optionIndex) => (
                  <label key={optionIndex} className="option-label">
                    <input
                      type="radio"
                      name={question.id}
                      value={optionIndex}
                      checked={responses[question.id] === optionIndex}
                      onChange={(e) => handleResponse(question.id, parseInt(e.target.value))}
                    />
                    <span className="option-text">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <div className="navigation-buttons">
            {currentSection > 0 && (
              <button
                onClick={() => setCurrentSection(currentSection - 1)}
                className="nav-button prev"
              >
                Previous
              </button>
            )}

            {currentSection < sections.length - 1 ? (
              <button
                onClick={() => setCurrentSection(currentSection + 1)}
                className="nav-button next"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="submit-button"
                disabled={sections[currentSection].questions.some(q => responses[q.id] === undefined)}
              >
                View Results
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedRiskAssessment;
