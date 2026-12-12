import React, { useState } from 'react';
import './SupplyChainRiskAssessment.css';

const SupplyChainRiskAssessment = () => {
  const [responses, setResponses] = useState({});
  const [currentSection, setCurrentSection] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const sections = [
    {
      title: "Vendor Landscape Assessment",
      description: "Understanding your vendor ecosystem",
      questions: [
        {
          id: "vendor_count",
          question: "How many critical vendors do you rely on for business operations?",
          options: [
            "1-5 vendors",
            "6-15 vendors",
            "16-30 vendors",
            "31-50 vendors",
            "More than 50 vendors"
          ],
          weight: 1.2
        },
        {
          id: "vendor_criticality",
          question: "What percentage of your vendors provide critical business functions?",
          options: [
            "Less than 25%",
            "25-50%",
            "50-75%",
            "75-90%",
            "More than 90%"
          ],
          weight: 1.4
        },
        {
          id: "vendor_concentration",
          question: "How concentrated are your vendor relationships?",
          options: [
            "Diversified across many vendors",
            "Moderate concentration (top 3 = 30-50%)",
            "High concentration (top 3 = 50-70%)",
            "Very high concentration (top 3 > 70%)",
            "Single vendor dependency"
          ],
          weight: 1.3
        }
      ]
    },
    {
      title: "Vendor Security Posture",
      description: "Evaluating vendor security capabilities",
      questions: [
        {
          id: "vendor_assessments",
          question: "How do you currently assess vendor security?",
          options: [
            "No formal assessment process",
            "Basic questionnaire only",
            "Periodic security audits",
            "Continuous monitoring",
            "Third-party security ratings"
          ],
          weight: 1.3
        },
        {
          id: "contractual_security",
          question: "Do your vendor contracts include security requirements?",
          options: [
            "No security clauses",
            "Basic security requirements",
            "Detailed security standards",
            "Right to audit clauses",
            "Continuous compliance monitoring"
          ],
          weight: 1.2
        },
        {
          id: "vendor_incidents",
          question: "How many security incidents have your vendors reported in the last year?",
          options: [
            "No incidents reported",
            "1-2 minor incidents",
            "3-5 incidents",
            "6-10 incidents",
            "More than 10 incidents"
          ],
          weight: 1.5
        }
      ]
    },
    {
      title: "Supply Chain Dependencies",
      description: "Understanding operational dependencies",
      questions: [
        {
          id: "data_sharing",
          question: "What type of data do you share with vendors?",
          options: [
            "No data sharing",
            "Basic operational data only",
            "Customer data (non-sensitive)",
            "Sensitive business data",
            "Highly sensitive customer/PII data"
          ],
          weight: 1.4
        },
        {
          id: "backup_plans",
          question: "Do you have backup plans if a critical vendor fails?",
          options: [
            "No backup plans",
            "Basic contingency planning",
            "Identified alternative vendors",
            "Formal business continuity plan",
            "Automated failover capabilities"
          ],
          weight: 1.3
        },
        {
          id: "geographic_risk",
          question: "Where are your critical vendors located?",
          options: [
            "All in low-risk countries",
            "Mostly in moderate-risk areas",
            "Mix of locations",
            "Some in high-risk countries",
            "Critical vendors in high-risk areas"
          ],
          weight: 1.1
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
          const score = (response + 1) * question.weight;
          totalScore += score;
          maxScore += 5 * question.weight;
        }
      });
    });

    return Math.round((totalScore / maxScore) * 100);
  };

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Low Risk', color: '#4CAF50', description: 'Well-managed supply chain security' };
    if (score >= 60) return { level: 'Medium Risk', color: '#FF9800', description: 'Moderate supply chain risks identified' };
    if (score >= 40) return { level: 'High Risk', color: '#FFC107', description: 'Significant supply chain vulnerabilities' };
    return { level: 'Critical Risk', color: '#F44336', description: 'Immediate supply chain security actions required' };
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
      <div className="supply-chain-assessment">
        <div className="assessment-header">
          <h2>Supply Chain Risk Assessment Results</h2>
          <p>Comprehensive analysis of third-party vendor risks for SMEs</p>
        </div>

        <div className="results-container">
          <div className="risk-score-card">
            <h3>Your Supply Chain Risk Score</h3>
            <div className="score-display" style={{ color: riskLevel.color }}>
              <span className="score-number">{score}%</span>
              <span className="risk-level">{riskLevel.level}</span>
            </div>
            <p className="risk-description">{riskLevel.description}</p>
          </div>

          <div className="vendor-analysis">
            <h3>Vendor Risk Analysis</h3>
            <div className="analysis-grid">
              <div className="analysis-card">
                <h4>🏢 Vendor Concentration Risk</h4>
                <p>Based on your responses, your vendor concentration level indicates:</p>
                <div className="risk-indicator" data-risk={
                  responses.vendor_concentration >= 3 ? 'high' :
                  responses.vendor_concentration >= 2 ? 'medium' : 'low'
                }>
                  {responses.vendor_concentration >= 3 ? 'High concentration risk - consider diversification' :
                   responses.vendor_concentration >= 2 ? 'Moderate concentration - monitor closely' :
                   'Good diversification - maintain current strategy'}
                </div>
              </div>

              <div className="analysis-card">
                <h4>🔒 Security Assessment Maturity</h4>
                <p>Your vendor security assessment process indicates:</p>
                <div className="risk-indicator" data-risk={
                  responses.vendor_assessments >= 3 ? 'mature' :
                  responses.vendor_assessments >= 2 ? 'developing' : 'basic'
                }>
                  {responses.vendor_assessments >= 3 ? 'Mature assessment process - continue improvement' :
                   responses.vendor_assessments >= 2 ? 'Developing process - enhance with monitoring' :
                   'Basic process - implement formal assessments'}
                </div>
              </div>

              <div className="analysis-card">
                <h4>📊 Data Exposure Risk</h4>
                <p>Your data sharing practices indicate:</p>
                <div className="risk-indicator" data-risk={
                  responses.data_sharing >= 3 ? 'high' :
                  responses.data_sharing >= 2 ? 'medium' : 'low'
                }>
                  {responses.data_sharing >= 3 ? 'High data exposure - implement data classification' :
                   responses.data_sharing >= 2 ? 'Moderate exposure - enhance data protection' :
                   'Low exposure - maintain current practices'}
                </div>
              </div>
            </div>
          </div>

          <div className="action-plan">
            <h3>SME Supply Chain Security Action Plan</h3>
            <div className="action-grid">
              {score < 40 && (
                <div className="action-card priority-critical">
                  <h4>🚨 Critical Actions (Immediate)</h4>
                  <ul>
                    <li>Map all critical vendors and their access</li>
                    <li>Implement basic vendor security requirements</li>
                    <li>Develop incident response for vendor breaches</li>
                    <li>Identify single points of failure</li>
                  </ul>
                </div>
              )}

              <div className="action-card priority-high">
                <h4>🔴 High Priority (1-3 months)</h4>
                <ul>
                  <li>Conduct security assessments of top 5 vendors</li>
                  <li>Implement vendor risk scoring system</li>
                  <li>Update contracts with security clauses</li>
                  <li>Develop vendor monitoring process</li>
                </ul>
              </div>

              <div className="action-card priority-medium">
                <h4>🟡 Medium Priority (3-6 months)</h4>
                <ul>
                  <li>Implement continuous vendor monitoring</li>
                  <li>Develop alternative vendor strategies</li>
                  <li>Create vendor security playbook</li>
                  <li>Train staff on vendor risk management</li>
                </ul>
              </div>

              <div className="action-card priority-low">
                <h4>🟢 Long-term Goals (6-12 months)</h4>
                <ul>
                  <li>Automate vendor risk assessments</li>
                  <li>Implement supply chain visibility tools</li>
                  <li>Establish vendor security certification program</li>
                  <li>Integrate with threat intelligence feeds</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="vendor-recommendations">
            <h3>Vendor-Specific Recommendations</h3>
            <div className="recommendations-list">
              <div className="recommendation-item">
                <strong>For High-Risk Vendors:</strong>
                <ul>
                  <li>Require SOC 2 Type II or ISO 27001 certification</li>
                  <li>Implement quarterly security reviews</li>
                  <li>Limit data access to essential functions only</li>
                  <li>Consider alternative vendors for critical functions</li>
                </ul>
              </div>

              <div className="recommendation-item">
                <strong>For Cloud Service Providers:</strong>
                <ul>
                  <li>Enable advanced security features (WAF, DDoS protection)</li>
                  <li>Implement shared responsibility model correctly</li>
                  <li>Use encryption for data at rest and in transit</li>
                  <li>Regularly audit cloud configurations</li>
                </ul>
              </div>

              <div className="recommendation-item">
                <strong>For Software Vendors:</strong>
                <ul>
                  <li>Implement software bill of materials (SBOM)</li>
                  <li>Regular vulnerability scanning and patching</li>
                  <li>Use code signing and integrity checks</li>
                  <li>Monitor for supply chain attacks</li>
                </ul>
              </div>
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
    <div className="supply-chain-assessment">
      <div className="assessment-header">
        <h2>Supply Chain Risk Assessment</h2>
        <p>Evaluate third-party vendor risks and supply chain vulnerabilities for SMEs</p>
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

export default SupplyChainRiskAssessment;
