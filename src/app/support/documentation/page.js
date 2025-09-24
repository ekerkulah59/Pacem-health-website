'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function DocumentationSupportPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [statNumbers, setStatNumbers] = useState({
    documentation: 0,
    products: 0,
    languages: 0,
    accuracy: 0
  });

  // Counter animation effect
  useEffect(() => {
    const targets = {
      documentation: 1000,
      products: 50,
      languages: 25,
      accuracy: 99
    };

    const animateCounters = () => {
      Object.keys(targets).forEach(key => {
        const target = targets[key];
        const increment = target / 100;
        let current = 0;

        const updateCounter = () => {
          if (current < target) {
            current += increment;
            setStatNumbers(prev => ({
              ...prev,
              [key]: Math.ceil(current)
            }));
          } else {
            setStatNumbers(prev => ({
              ...prev,
              [key]: target
            }));
          }
        };

        const interval = setInterval(() => {
          updateCounter();
          if (current >= target) {
            clearInterval(interval);
          }
        }, 20);
      });
    };

    animateCounters();
  }, []);

  const showDocumentationModal = (title, description) => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>
        </div>
        <div class="modal-body">
          <p>${description}</p>
          <div class="documentation-actions">
            <button class="btn-primary" onclick="handleDocumentationAction('${title}')">Access ${title}</button>
            <button class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  };

  const showSupportModal = (title, description) => {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">&times;</button>
        </div>
        <div class="modal-body">
          <p>${description}</p>
          <div class="support-form">
            <textarea placeholder="Enter your request details..." rows="4" style="width: 100%; padding: 0.75rem; border: 2px solid #e2e8f0; border-radius: 12px; margin-bottom: 1rem;"></textarea>
            <div class="form-actions">
              <button class="btn-primary" onclick="submitRequest('${title}')">Submit Request</button>
              <button class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  };

  const handleDocumentationAction = (docType) => {
    showNotification(`Accessing ${docType}...`, 'success');
    setTimeout(() => {
      const modal = document.querySelector('.modal-overlay');
      if (modal) modal.remove();
    }, 1000);
  };

  const submitRequest = (type) => {
    showNotification('Request submitted successfully!', 'success');
    setTimeout(() => {
      const modal = document.querySelector('.modal-overlay');
      if (modal) modal.remove();
    }, 1500);
  };

  const showNotification = (message, type = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span>${message}</span>
        <button onclick="this.parentElement.parentElement.remove()">&times;</button>
      </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 5000);
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <main id="main-content">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <div className="container">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/support">Support</Link>
            <span>/</span>
            <span>Product & Equipment Documentation</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <h1>Product & Equipment Documentation</h1>
              <p>Complete documentation library including manuals, safety protocols, compatibility guides, and quick start resources for all Pacem Health products and equipment.</p>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">{statNumbers.documentation}+</span>
                  <span className="stat-label">Documentation Available</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{statNumbers.products}+</span>
                  <span className="stat-label">Product Solutions</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{statNumbers.languages}+</span>
                  <span className="stat-label">Languages Available</span>
                </div>
                <div className="stat">
                  <span className="stat-number">{statNumbers.accuracy}%</span>
                  <span className="stat-label">Documentation Accuracy</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Navigation */}
        <div className="quick-nav">
          <div className="container">
            <div className="quick-nav-links">
              <button 
                className={`quick-nav-link ${activeSection === 'overview' ? 'active' : ''}`}
                onClick={() => scrollToSection('overview')}
              >
                Overview
              </button>
              <button 
                className={`quick-nav-link ${activeSection === 'all-documentation' ? 'active' : ''}`}
                onClick={() => scrollToSection('all-documentation')}
              >
                All Documentation
              </button>
              <button 
                className={`quick-nav-link ${activeSection === 'manuals-guides' ? 'active' : ''}`}
                onClick={() => scrollToSection('manuals-guides')}
              >
                Manuals & Guides
              </button>
              <button 
                className={`quick-nav-link ${activeSection === 'cleaning-compatibility' ? 'active' : ''}`}
                onClick={() => scrollToSection('cleaning-compatibility')}
              >
                Cleaning & Compatibility
              </button>
              <button 
                className={`quick-nav-link ${activeSection === 'safety-protocols' ? 'active' : ''}`}
                onClick={() => scrollToSection('safety-protocols')}
              >
                Safety Protocols
              </button>
              <button 
                className={`quick-nav-link ${activeSection === 'interoperability' ? 'active' : ''}`}
                onClick={() => scrollToSection('interoperability')}
              >
                Interoperability
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <section className="support-content">
          <div className="container">
            {/* Overview Section */}
            <section id="overview" className="support-section">
              <h2>What Is Product & Equipment Documentation?</h2>
              <p>Our comprehensive documentation library provides healthcare professionals with instant access to detailed product information, operational guidelines, safety protocols, and compatibility specifications for all Pacem Health equipment and systems.</p>
              
              <h3>Why Product Documentation Matters</h3>
              <p>Proper documentation is critical for safe equipment operation, regulatory compliance, and optimal patient outcomes. Our documentation ensures healthcare providers have the information they need to operate equipment safely, maintain compliance with international standards, and troubleshoot issues effectively.</p>
            </section>

            {/* All Documentation Section */}
            <section id="all-documentation" className="support-section">
              <h2>All Documentation Library</h2>
              <p>Access our complete documentation library organized by product category, document type, and language for easy navigation and quick reference.</p>
              
              <div className="documentation-search">
                <div className="search-bar">
                  <input type="text" placeholder="Search documentation..." className="search-input" />
                  <button className="search-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.35-4.35"></path>
                    </svg>
                  </button>
                </div>
                <div className="search-filters">
                  <select className="filter-select">
                    <option value="">All Categories</option>
                    <option value="medical-equipment">Medical Equipment</option>
                    <option value="digital-platforms">Digital Platforms</option>
                    <option value="diagnostic-tools">Diagnostic Tools</option>
                    <option value="surgical-instruments">Surgical Instruments</option>
                  </select>
                  <select className="filter-select">
                    <option value="">All Languages</option>
                    <option value="english">English</option>
                    <option value="french">French</option>
                    <option value="swahili">Swahili</option>
                    <option value="arabic">Arabic</option>
                  </select>
                </div>
              </div>
              
              <div className="support-resources">
                <div className="resource-card">
                  <div className="resource-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14,2 14,8 20,8"></polyline>
                    </svg>
                  </div>
                  <h3>User Manuals</h3>
                  <p>Comprehensive user manuals for all equipment with step-by-step instructions and troubleshooting guides.</p>
                  <button 
                    className="resource-link" 
                    onClick={() => showDocumentationModal('User Manuals', 'Access comprehensive user manuals for all Pacem Health equipment.')}
                  >
                    Browse User Manuals →
                  </button>
                </div>
                <div className="resource-card">
                  <div className="resource-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 12l2 2 4-4"></path>
                      <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"></path>
                      <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"></path>
                      <path d="M3 12c0 5.5 4.5 10 10 10s10-4.5 10-10"></path>
                    </svg>
                  </div>
                  <h3>Technical Specifications</h3>
                  <p>Detailed technical specifications, performance parameters, and compatibility requirements.</p>
                  <button 
                    className="resource-link"
                    onClick={() => showDocumentationModal('Technical Specifications', 'View detailed technical specifications and compatibility requirements.')}
                  >
                    View Specifications →
                  </button>
                </div>
                <div className="resource-card">
                  <div className="resource-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 9V5a3 3 0 0 0-6 0v4"></path>
                      <rect x="2" y="9" width="20" height="11" rx="2" ry="2"></rect>
                    </svg>
                  </div>
                  <h3>Safety Documentation</h3>
                  <p>Safety protocols, risk assessments, and compliance documentation for regulatory requirements.</p>
                  <button 
                    className="resource-link"
                    onClick={() => showDocumentationModal('Safety Documentation', 'Access safety protocols and compliance documentation.')}
                  >
                    Access Safety Docs →
                  </button>
                </div>
                <div className="resource-card">
                  <div className="resource-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                  <h3>Training Materials</h3>
                  <p>Training documentation, certification requirements, and educational resources.</p>
                  <button 
                    className="resource-link"
                    onClick={() => showDocumentationModal('Training Materials', 'Download training materials and certification requirements.')}
                  >
                    Download Training Materials →
                  </button>
                </div>
              </div>
            </section>

            {/* Manuals & Quick Start Guides Section */}
            <section id="manuals-guides" className="support-section">
              <h2>Manuals & Quick Start Guides</h2>
              <p>Comprehensive manuals and quick start guides designed to get your team operational quickly while ensuring proper equipment usage and maintenance.</p>
              
              <div className="manual-categories">
                <div className="category-card">
                  <h3>Quick Start Guides</h3>
                  <p>Essential setup and operation instructions for immediate deployment.</p>
                  <ul className="category-features">
                    <li>15-minute setup procedures</li>
                    <li>Essential safety checks</li>
                    <li>Basic operation instructions</li>
                    <li>Emergency shutdown procedures</li>
                  </ul>
                  <button 
                    className="category-link"
                    onClick={() => showDocumentationModal('Quick Start Guides', 'Download quick start guides for immediate equipment deployment.')}
                  >
                    Download Quick Start Guides
                  </button>
                </div>
                <div className="category-card">
                  <h3>Complete User Manuals</h3>
                  <p>Detailed operational manuals covering all features and advanced functionality.</p>
                  <ul className="category-features">
                    <li>Complete feature documentation</li>
                    <li>Advanced configuration options</li>
                    <li>Troubleshooting procedures</li>
                    <li>Maintenance schedules</li>
                  </ul>
                  <button 
                    className="category-link"
                    onClick={() => showDocumentationModal('Complete Manuals', 'Access complete operational manuals with advanced features.')}
                  >
                    Access Complete Manuals
                  </button>
                </div>
                <div className="category-card">
                  <h3>Installation Guides</h3>
                  <p>Step-by-step installation procedures for proper equipment deployment.</p>
                  <ul className="category-features">
                    <li>Site preparation requirements</li>
                    <li>Installation procedures</li>
                    <li>Commissioning checklists</li>
                    <li>Performance verification</li>
                  </ul>
                  <button 
                    className="category-link"
                    onClick={() => showDocumentationModal('Installation Guides', 'View step-by-step installation and commissioning procedures.')}
                  >
                    View Installation Guides
                  </button>
                </div>
              </div>
            </section>

            {/* Cleaning & Disinfection Compatibility Section */}
            <section id="cleaning-compatibility" className="support-section">
              <h2>Cleaning & Disinfection Compatibility</h2>
              <p>Critical information about approved cleaning agents, disinfection procedures, and material compatibility to ensure equipment longevity and patient safety.</p>
              
              <div className="compatibility-grid">
                <div className="compatibility-item">
                  <div className="compatibility-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 19a3 3 0 0 1-3-3V8a2 2 0 0 1 2-2h4l2 2h4a2 2 0 0 1 2 2v1M7 19l5-5 5 5M7 19l5-5"></path>
                    </svg>
                  </div>
                  <h3>Approved Cleaning Agents</h3>
                  <p>Comprehensive list of approved cleaning and disinfection agents for each equipment type.</p>
                </div>
                <div className="compatibility-item">
                  <div className="compatibility-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                      <path d="M2 17l10 5 10-5"></path>
                      <path d="M2 12l10 5 10-5"></path>
                    </svg>
                  </div>
                  <h3>Material Compatibility Charts</h3>
                  <p>Detailed compatibility charts showing which cleaning agents are safe for specific materials.</p>
                </div>
                <div className="compatibility-item">
                  <div className="compatibility-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12,6 12,12 16,14"></polyline>
                    </svg>
                  </div>
                  <h3>Cleaning Procedures</h3>
                  <p>Step-by-step cleaning and disinfection procedures with recommended frequencies.</p>
                </div>
                <div className="compatibility-item">
                  <div className="compatibility-icon">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 9V5a3 3 0 0 0-6 0v4"></path>
                      <rect x="2" y="9" width="20" height="11" rx="2" ry="2"></rect>
                    </svg>
                  </div>
                  <h3>Safety Precautions</h3>
                  <p>Important safety precautions and personal protective equipment requirements.</p>
                </div>
              </div>
            </section>

            {/* Equipment Use & Safety Protocols Section */}
            <section id="safety-protocols" className="support-section">
              <h2>Equipment Use & Safety Protocols</h2>
              <p>Comprehensive safety protocols and operational procedures designed to ensure safe equipment operation and optimal patient outcomes.</p>
              
              <div className="protocol-sections">
                <div className="protocol-section">
                  <h3>Pre-Operation Safety Checks</h3>
                  <div className="protocol-content">
                    <ul className="protocol-list">
                      <li>Visual inspection procedures</li>
                      <li>Electrical safety verification</li>
                      <li>Calibration status confirmation</li>
                      <li>Environmental condition checks</li>
                      <li>Personal protective equipment requirements</li>
                    </ul>
                  </div>
                </div>
                <div className="protocol-section">
                  <h3>Operational Safety Guidelines</h3>
                  <div className="protocol-content">
                    <ul className="protocol-list">
                      <li>Safe operating procedures</li>
                      <li>Patient positioning and safety</li>
                      <li>Emergency stop procedures</li>
                      <li>Alarm response protocols</li>
                      <li>Incident reporting procedures</li>
                    </ul>
                  </div>
                </div>
                <div className="protocol-section">
                  <h3>Post-Operation Procedures</h3>
                  <div className="protocol-content">
                    <ul className="protocol-list">
                      <li>Equipment shutdown procedures</li>
                      <li>Cleaning and disinfection protocols</li>
                      <li>Data backup and storage</li>
                      <li>Maintenance log updates</li>
                      <li>Quality assurance checks</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Interoperability & Systems Compatibility Section */}
            <section id="interoperability" className="support-section">
              <h2>Interoperability & Systems Compatibility</h2>
              <p>Technical documentation covering system integration, data exchange protocols, and compatibility requirements for seamless healthcare system interoperability.</p>
              
              <div className="interoperability-areas">
                <div className="interop-area">
                  <div className="interop-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                      <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
                      <line x1="12" y1="22.08" x2="12" y2="12"></line>
                    </svg>
                  </div>
                  <h3>System Integration Guides</h3>
                  <p>Comprehensive guides for integrating Pacem Health equipment with existing healthcare systems and third-party platforms.</p>
                  <ul className="interop-features">
                    <li>API documentation and endpoints</li>
                    <li>Data format specifications</li>
                    <li>Authentication and security protocols</li>
                    <li>Integration testing procedures</li>
                  </ul>
                </div>
                <div className="interop-area">
                  <div className="interop-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                  </div>
                  <h3>Data Exchange Standards</h3>
                  <p>Documentation on supported data exchange standards including HL7, FHIR, and DICOM for seamless data interoperability.</p>
                  <ul className="interop-features">
                    <li>HL7 message specifications</li>
                    <li>FHIR resource definitions</li>
                    <li>DICOM compliance documentation</li>
                    <li>Custom data mapping guides</li>
                  </ul>
                </div>
                <div className="interop-area">
                  <div className="interop-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 9V5a3 3 0 0 0-6 0v4"></path>
                      <rect x="2" y="9" width="20" height="11" rx="2" ry="2"></rect>
                    </svg>
                  </div>
                  <h3>Security & Compliance</h3>
                  <p>Security protocols, compliance requirements, and data protection measures for healthcare system integration.</p>
                  <ul className="interop-features">
                    <li>HIPAA compliance guidelines</li>
                    <li>Data encryption standards</li>
                    <li>Access control protocols</li>
                    <li>Audit trail requirements</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="support-quick-actions">
              <div className="quick-actions-content">
                <h2>Need Specific Documentation?</h2>
                <p>Can&apos;t find what you&apos;re looking for? Contact our documentation team for assistance</p>
                <div className="quick-actions-buttons">
                  <button 
                    className="quick-action-btn primary"
                    onClick={() => showSupportModal('Request Documentation', 'Request specific documentation not available in our library.')}
                  >
                    Request Documentation
                  </button>
                  <button 
                    className="quick-action-btn secondary"
                    onClick={() => showSupportModal('Submit Feedback', 'Share your feedback to help us improve our documentation.')}
                  >
                    Submit Feedback
                  </button>
                  <Link href="/support/contact-support" className="quick-action-btn tertiary">
                    Contact Documentation Team
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </section>
      </main>

      <style jsx global>{`
        /* Global styles for the documentation page */
        .breadcrumb {
          background: #f8fafc;
          padding: 1rem 0;
          border-bottom: 1px solid #e2e8f0;
          margin-top: 80px;
        }
        .breadcrumb .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .breadcrumb a {
          color: #2563eb;
          text-decoration: none;
        }
        .breadcrumb a:hover {
          text-decoration: underline;
        }
        .breadcrumb span {
          margin: 0 0.5rem;
          color: #64748b;
        }

        .hero-section {
          background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%);
          color: white;
          padding: 4rem 0;
          text-align: center;
        }
        .hero-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .hero-content h1 {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
        }
        .hero-content p {
          font-size: 1.25rem;
          line-height: 1.7;
          opacity: 0.9;
          margin-bottom: 3rem;
        }
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }
        .stat {
          text-align: center;
        }
        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: bold;
          color: white;
          margin-bottom: 0.5rem;
        }
        .stat-label {
          font-size: 1rem;
          opacity: 0.8;
        }

        .quick-nav {
          background: white;
          border-bottom: 1px solid #e2e8f0;
          padding: 1rem 0;
          position: sticky;
          top: 80px;
          z-index: 100;
        }
        .quick-nav-links {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          justify-content: center;
        }
        .quick-nav-link {
          padding: 0.75rem 1.5rem;
          border: none;
          background: none;
          color: #64748b;
          font-weight: 500;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.3s ease;
        }
        .quick-nav-link:hover {
          background: #f1f5f9;
          color: #1e293b;
        }
        .quick-nav-link.active {
          background: #3b82f6;
          color: white;
        }

        .support-content {
          padding: 4rem 0;
          background: white;
        }
        .support-section {
          margin-bottom: 5rem;
        }
        .support-section h2 {
          font-size: 2.5rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1.5rem;
        }
        .support-section h3 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
          margin-top: 2rem;
        }
        .support-section p {
          font-size: 1.125rem;
          color: #64748b;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .documentation-search {
          background: #f8fafc;
          border-radius: 15px;
          padding: 2rem;
          margin-bottom: 3rem;
        }
        .search-bar {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .search-input {
          flex: 1;
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
        }
        .search-input:focus {
          outline: none;
          border-color: #3b82f6;
        }
        .search-btn {
          padding: 1rem 1.5rem;
          background: #3b82f6;
          color: white;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .search-btn:hover {
          background: #2563eb;
        }
        .search-filters {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .filter-select {
          padding: 0.75rem;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          background: white;
          min-width: 200px;
        }

        .support-resources {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .resource-card {
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
        }
        .resource-card:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.1);
        }
        .resource-icon {
          color: #3b82f6;
          margin-bottom: 1.5rem;
        }
        .resource-card h3 {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .resource-card p {
          color: #64748b;
          margin-bottom: 1.5rem;
        }
        .resource-link {
          color: #3b82f6;
          text-decoration: none;
          font-weight: 600;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.3s ease;
        }
        .resource-link:hover {
          color: #2563eb;
          text-decoration: underline;
        }

        .manual-categories {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .category-card {
          background: #f8fafc;
          border-radius: 15px;
          padding: 2rem;
          border: 2px solid #e2e8f0;
        }
        .category-card h3 {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .category-card p {
          color: #64748b;
          margin-bottom: 1.5rem;
        }
        .category-features {
          list-style: none;
          padding: 0;
          margin-bottom: 2rem;
        }
        .category-features li {
          padding: 0.5rem 0;
          color: #475569;
          border-bottom: 1px solid #e2e8f0;
        }
        .category-features li:before {
          content: '✓';
          color: #10b981;
          font-weight: bold;
          margin-right: 0.5rem;
        }
        .category-link {
          background: #3b82f6;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .category-link:hover {
          background: #2563eb;
          transform: translateY(-2px);
        }

        .compatibility-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .compatibility-item {
          text-align: center;
          padding: 2rem;
          background: #f8fafc;
          border-radius: 15px;
          border: 2px solid #e2e8f0;
          transition: all 0.3s ease;
        }
        .compatibility-item:hover {
          border-color: #3b82f6;
          transform: translateY(-3px);
        }
        .compatibility-icon {
          color: #3b82f6;
          margin-bottom: 1.5rem;
        }
        .compatibility-item h3 {
          font-size: 1.125rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .compatibility-item p {
          color: #64748b;
          font-size: 0.95rem;
        }

        .protocol-sections {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .protocol-section {
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 15px;
          padding: 2rem;
        }
        .protocol-section h3 {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1.5rem;
        }
        .protocol-list {
          list-style: none;
          padding: 0;
        }
        .protocol-list li {
          padding: 0.75rem 0;
          color: #475569;
          border-bottom: 1px solid #f1f5f9;
          position: relative;
          padding-left: 1.5rem;
        }
        .protocol-list li:before {
          content: '•';
          color: #3b82f6;
          font-weight: bold;
          position: absolute;
          left: 0;
        }

        .interoperability-areas {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        .interop-area {
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
        }
        .interop-area:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.1);
        }
        .interop-icon {
          color: #3b82f6;
          margin-bottom: 1.5rem;
        }
        .interop-area h3 {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .interop-area p {
          color: #64748b;
          margin-bottom: 1.5rem;
        }
        .interop-features {
          list-style: none;
          padding: 0;
          text-align: left;
        }
        .interop-features li {
          padding: 0.5rem 0;
          color: #475569;
          border-bottom: 1px solid #f1f5f9;
        }
        .interop-features li:before {
          content: '✓';
          color: #10b981;
          font-weight: bold;
          margin-right: 0.5rem;
        }

        .support-quick-actions {
          background: #f8fafc;
          border-radius: 20px;
          padding: 3rem;
          text-align: center;
        }
        .quick-actions-content h2 {
          font-size: 2rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .quick-actions-content p {
          color: #64748b;
          margin-bottom: 2rem;
        }
        .quick-actions-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .quick-action-btn {
          padding: 0.875rem 2rem;
          border-radius: 12px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }
        .quick-action-btn.primary {
          background: #3b82f6;
          color: white;
        }
        .quick-action-btn.primary:hover {
          background: #2563eb;
          transform: translateY(-2px);
        }
        .quick-action-btn.secondary {
          background: #f1f5f9;
          color: #475569;
        }
        .quick-action-btn.secondary:hover {
          background: #e2e8f0;
        }
        .quick-action-btn.tertiary {
          background: #10b981;
          color: white;
        }
        .quick-action-btn.tertiary:hover {
          background: #059669;
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
        }
        .modal-content {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          max-width: 500px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
        }
        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e2e8f0;
        }
        .modal-header h3 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #1e293b;
          margin: 0;
        }
        .modal-close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #64748b;
          padding: 0.5rem;
        }
        .modal-close:hover {
          color: #1e293b;
        }
        .modal-body p {
          color: #64748b;
          margin-bottom: 1.5rem;
        }
        .documentation-actions,
        .form-actions {
          display: flex;
          gap: 1rem;
          justify-content: flex-end;
        }
        .btn-primary {
          background: #3b82f6;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          background: #2563eb;
        }
        .btn-secondary {
          background: #f1f5f9;
          color: #475569;
          padding: 0.75rem 1.5rem;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-secondary:hover {
          background: #e2e8f0;
        }

        /* Notification Styles */
        .notification {
          position: fixed;
          top: 20px;
          right: 20px;
          background: white;
          border-radius: 10px;
          padding: 1rem 1.5rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          border-left: 4px solid #10b981;
          z-index: 1001;
          min-width: 300px;
        }
        .notification.notification-success {
          border-left-color: #10b981;
        }
        .notification.notification-info {
          border-left-color: #3b82f6;
        }
        .notification-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .notification-content button {
          background: none;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
          color: #64748b;
          margin-left: 1rem;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        @media (max-width: 768px) {
          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }
          .hero-content h1 {
            font-size: 2rem;
          }
          .quick-nav-links {
            gap: 1rem;
          }
          .quick-nav-link {
            padding: 0.5rem 1rem;
            font-size: 0.9rem;
          }
          .support-resources,
          .manual-categories,
          .compatibility-grid,
          .protocol-sections,
          .interoperability-areas {
            grid-template-columns: 1fr;
          }
          .quick-actions-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
