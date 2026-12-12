import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Assessment.css';

const Assessment = () => {
  const navigate = useNavigate();
  const [responses, setResponses] = useState({});
  const [currentSection, setCurrentSection] = useState(0);

  const sections = [
    {
      title: "Current Security Infrastructure",
      questions: [
        {
          id: "current_security_tools",
          question: "What security tools does your organization currently use?",
          options: [
            "Basic antivirus software only",
            "Firewall and antivirus",
            "Multi-factor authentication (MFA)",
            "Advanced security tools (SIEM, EDR, etc.)",
            "Comprehensive security framework"
          ]
        },
        {
          id: "network_segmentation",
          question: "How is your network currently segmented?",
          options: [
            "No segmentation - flat network",
            "Basic VLANs",
            "Department-based segmentation",
            "Role-based access controls",
            "Advanced micro-segmentation"
          ]
        },
        {
          id: "identity_management",
          question: "How do you currently manage user identities and access?",
          options: [
            "No formal identity management",
            "Basic username/password",
            "Active Directory/LDAP",
            "Cloud-based identity provider",
            "Advanced IAM with MFA and SSO"
          ]
        }
      ]
    },
    {
      title: "Risk Management Practices",
      questions: [
        {
          id: "risk_assessment_frequency",
          question: "How often do you conduct security risk assessments?",
          options: [
            "Never or rarely",
            "Annually",
            "Quarterly",
            "Monthly",
            "Continuous monitoring"
          ]
        },
        {
          id: "incident_response",
          question: "Do you have an incident response plan?",
          options: [
            "No plan in place",
            "Basic plan exists but not tested",
            "Plan tested occasionally",
            "Regular testing and updates",
            "Comprehensive IR with automation"
          ]
        },
        {
          id: "compliance_requirements",
          question: "What compliance requirements does your organization need to meet?",
          options: [
            "No specific compliance requirements",
            "Basic data protection standards",
            "Industry-specific regulations",
            "Multiple compliance frameworks",
            "Advanced compliance with regular audits"
          ]
        }
      ]
    },
    {
      title: "Organizational Factors",
      questions: [
        {
          id: "security_team_size",
          question: "How many dedicated security personnel do you have?",
          options: [
            "0 (IT generalist handles security)",
            "1 part-time security person",
            "1-2 full-time security staff",
            "3-5 security team members",
            "6+ dedicated security professionals"
          ]
        },
        {
          id: "security_budget",
          question: "What percentage of your IT budget is allocated to security?",
          options: [
            "Less than 5%",
            "5-10%",
            "10-15%",
            "15-20%",
            "More than 20%"
          ]
        },
        {
          id: "employee_training",
          question: "How often do employees receive security awareness training?",
          options: [
            "Never",
            "Once a year",
            "Quarterly",
            "Monthly",
            "Ongoing training with regular assessments"
          ]
        }
      ]
    },
    {
      title: "Supply Chain and Third-Party Risks",
      questions: [
        {
          id: "third_party_vendors",
          question: "How many third-party vendors have access to your systems?",
          options: [
            "0-2 vendors",
            "3-5 vendors",
            "6-10 vendors",
            "11-20 vendors",
            "More than 20 vendors"
          ]
        },
        {
          id: "vendor_security_assessment",
          question: "How do you assess third-party vendor security?",
          options: [
            "No assessment process",
            "Basic questionnaire",
            "Contractual requirements only",
            "Regular security audits",
            "Comprehensive risk management program"
          ]
        },
        {
          id: "data_sharing",
          question: "How much sensitive data do you share with external parties?",
          options: [
            "Minimal data sharing",
            "Limited data with trusted partners",
            "Regular data exchange with multiple parties",
            "Extensive data sharing across supply chain",
            "Complex data ecosystem with many stakeholders"
          ]
        }
      ]
    }
  ];

  const handleResponseChange = (questionId, value) => {
    setResponses({
      ...responses,
      [questionId]: value
    });
  };

  const calculateScore = () => {
    let totalScore = 0;
    const maxScore = sections.length * 5; // 5 sections, each worth up to 5 points

    Object.keys(responses).forEach(questionId => {
      const sectionIndex = sections.findIndex(section => 
        section.questions.some(q => q.id === questionId)
      );
      if (sectionIndex !== -1) {
        totalScore += parseInt(responses[questionId]) + 1; // Convert to 1-5 scale
      }
    });

    return Math.round((totalScore / maxScore) * 100);
  };

  const handleSubmit = () => {
    const score = calculateScore();
    localStorage.setItem('ztaAssessmentScore', score);
    localStorage.setItem('ztaAssessmentResponses', JSON.stringify(responses));
    navigate('/results');
  };

  const nextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const currentSectionData = sections[currentSection];
  const progress = ((currentSection + 1) / sections.length) * 100;

  return (
    <div className="assessment">
      <div className="assessment-header">
        <h2>ZTA Readiness Assessment</h2>
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>
        <p>Section {currentSection + 1} of {sections.length}: {currentSectionData.title}</p>
      </div>

      <div className="assessment-content">
        {currentSectionData.questions.map((question, index) => (
          <div key={question.id} className="question-card">
            <h3>{index + 1}. {question.question}</h3>
            <div className="options">
              {question.options.map((option, optionIndex) => (
                <label key={optionIndex} className="option">
                  <input
                    type="radio"
                    name={question.id}
                    value={optionIndex}
                    checked={responses[question.id] === optionIndex.toString()}
                    onChange={(e) => handleResponseChange(question.id, e.target.value)}
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="assessment-navigation">
        <button 
          onClick={prevSection} 
          disabled={currentSection === 0}
          className="nav-button"
        >
          Previous
        </button>
        
        {currentSection === sections.length - 1 ? (
          <button onClick={handleSubmit} className="submit-button">
            View Results
          </button>
        ) : (
          <button onClick={nextSection} className="nav-button">
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default Assessment;
