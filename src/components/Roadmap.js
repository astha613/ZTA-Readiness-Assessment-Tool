import React from 'react';
import './Roadmap.css';

const Roadmap = () => {
  const phases = [
    {
      phase: 'Phase 1: Assessment and Planning',
      duration: '1-2 months',
      tasks: [
        'Conduct comprehensive security audit',
        'Identify critical assets and data',
        'Assess current security posture',
        'Define ZTA requirements and objectives',
        'Develop project timeline and budget'
      ],
      deliverables: [
        'Security assessment report',
        'Asset inventory',
        'Risk assessment',
        'ZTA implementation plan'
      ]
    },
    {
      phase: 'Phase 2: Foundation Setup',
      duration: '2-3 months',
      tasks: [
        'Implement identity and access management (IAM)',
        'Deploy multi-factor authentication (MFA)',
        'Set up network segmentation',
        'Establish basic monitoring and logging',
        'Develop security policies and procedures'
      ],
      deliverables: [
        'IAM system',
        'MFA implementation',
        'Network segmentation',
        'Security policies'
      ]
    },
    {
      phase: 'Phase 3: Core Implementation',
      duration: '3-4 months',
      tasks: [
        'Deploy zero-trust network architecture',
        'Implement endpoint detection and response (EDR)',
        'Set up security information and event management (SIEM)',
        'Integrate threat intelligence feeds',
        'Establish automated response capabilities'
      ],
      deliverables: [
        'ZTA infrastructure',
        'EDR system',
        'SIEM platform',
        'Automated response workflows'
      ]
    },
    {
      phase: 'Phase 4: Optimization and Monitoring',
      duration: '2-3 months',
      tasks: [
        'Fine-tune security controls',
        'Implement advanced analytics',
        'Conduct penetration testing',
        'Train staff on new systems',
        'Establish continuous improvement processes'
      ],
      deliverables: [
        'Optimized security controls',
        'Performance reports',
        'Training documentation',
        'Continuous monitoring dashboard'
      ]
    },
    {
      phase: 'Phase 5: Full Operation',
      duration: 'Ongoing',
      tasks: [
        'Monitor and maintain ZTA systems',
        'Regular security assessments',
        'Update policies and procedures',
        'Conduct regular training',
        'Plan for technology refreshes'
      ],
      deliverables: [
        'Operational ZTA environment',
        'Regular assessment reports',
        'Updated documentation',
        'Trained staff'
      ]
    }
  ];

  const riskMitigations = [
    {
      risk: 'Financial Risks',
      mitigations: [
        'Start with pilot projects to demonstrate ROI',
        'Leverage existing security investments',
        'Consider cloud-based solutions for cost savings',
        'Implement in phases to spread costs over time'
      ]
    },
    {
      risk: 'Technical Risks',
      mitigations: [
        'Use managed service providers for expertise',
        'Implement comprehensive testing before deployment',
        'Have rollback plans for critical failures',
        'Provide adequate training for IT staff'
      ]
    },
    {
      risk: 'Operational Risks',
      mitigations: [
        'Develop detailed change management plans',
        'Communicate changes to all stakeholders',
        'Implement gradually to minimize disruption',
        'Establish clear escalation procedures'
      ]
    },
    {
      risk: 'Supply Chain Risks',
      mitigations: [
        'Assess third-party vendor security posture',
        'Include ZTA requirements in vendor contracts',
        'Implement fourth-party risk management',
        'Establish vendor risk monitoring processes'
      ]
    }
  ];

  return (
    <div className="roadmap">
      <div className="roadmap-header">
        <h2>ZTA Implementation Roadmap</h2>
        <p>A phased approach to implementing Zero Trust Architecture for SMBs</p>
      </div>

      <div className="roadmap-content">
        <div className="phases-section">
          <h3>Implementation Phases</h3>
          {phases.map((phase, index) => (
            <div key={index} className="phase-card">
              <div className="phase-header">
                <div className="phase-number">{index + 1}</div>
                <div className="phase-info">
                  <h4>{phase.phase}</h4>
                  <span className="phase-duration">{phase.duration}</span>
                </div>
              </div>
              
              <div className="phase-content">
                <div className="phase-tasks">
                  <h5>Key Tasks:</h5>
                  <ul>
                    {phase.tasks.map((task, taskIndex) => (
                      <li key={taskIndex}>{task}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="phase-deliverables">
                  <h5>Deliverables:</h5>
                  <ul>
                    {phase.deliverables.map((deliverable, deliverableIndex) => (
                      <li key={deliverableIndex}>{deliverable}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="risk-mitigation-section">
          <h3>Risk Mitigation Strategies</h3>
          <div className="risk-grid">
            {riskMitigations.map((risk, index) => (
              <div key={index} className="risk-card">
                <h4>{risk.risk}</h4>
                <ul>
                  {risk.mitigations.map((mitigation, mitigationIndex) => (
                    <li key={mitigationIndex}>{mitigation}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="key-considerations">
          <h3>Key Considerations for SMBs</h3>
          <div className="considerations-grid">
            <div className="consideration-card">
              <h4>Resource Constraints</h4>
              <p>SMBs typically have limited IT staff and budgets. Consider managed services and cloud-based solutions to reduce the burden on internal resources.</p>
            </div>
            
            <div className="consideration-card">
              <h4>Legacy Systems</h4>
              <p>Many SMBs have older systems that may not support modern ZTA components. Plan for gradual migration and compatibility testing.</p>
            </div>
            
            <div className="consideration-card">
              <h4>Change Management</h4>
              <p>Implementing ZTA requires significant changes to processes and user behaviors. Develop comprehensive change management and training programs.</p>
            </div>
            
            <div className="consideration-card">
              <h4>Vendor Relationships</h4>
              <p>Work closely with vendors and partners to ensure ZTA requirements are met. Include security requirements in all contracts and service agreements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
