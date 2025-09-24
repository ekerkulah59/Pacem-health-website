'use client';

import { useState } from 'react';
import Link from 'next/link';

function Modal({ isOpen, onClose, title, content, onSubmit }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body">
          <p>{content}</p>
          <div className="support-form">
            <textarea 
              placeholder="Describe your technical issue or maintenance needs..." 
              rows="4" 
              className="modal-textarea"
            ></textarea>
            <div className="form-actions">
              <button className="btn-primary" onClick={onSubmit}>Submit Request</button>
              <button className="btn-secondary" onClick={onClose}>Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Notification({ message, type, onClose }) {
  if (!message) return null;

  return (
    <div className={`notification notification-${type}`}>
      <div className="notification-content">
        <span>{message}</span>
        <button onClick={onClose}>&times;</button>
      </div>
    </div>
  );
}

export default function TechnicalSupport() {
  const [modal, setModal] = useState({ isOpen: false, title: '', content: '' });
  const [notification, setNotification] = useState({ message: '', type: '' });

  const showModal = (title, content) => {
    setModal({ isOpen: true, title, content });
  };

  const closeModal = () => {
    setModal({ isOpen: false, title: '', content: '' });
  };

  const handleSubmit = (type) => {
    setNotification({ message: `${type} request submitted successfully!`, type: 'success' });
    setTimeout(() => {
      setNotification({ message: '', type: '' });
      closeModal();
    }, 1500);
  };

  const closeNotification = () => {
    setNotification({ message: '', type: '' });
  };

  return (
    <main>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/support">Support</Link>
          <span>/</span>
          <span>Technical Support</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="support-hero tech-support-hero">
        <div className="container">
          <div className="support-hero-content">
            <div className="support-hero-text">
              <h1>Technical Support</h1>
              <p>24/7 technical assistance for all Pacem Health equipment and systems. From basic troubleshooting to complex repairs, our expert team is here to keep your healthcare systems running smoothly.</p>
            </div>
            <div className="support-hero-image">
              <div className="hero-placeholder">
                <i className="fas fa-tools"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Services */}
      <section className="support-services">
        <div className="container">
          <div className="section-header">
            <h2>Comprehensive Technical Support Services</h2>
            <p>We provide end-to-end technical support to ensure your healthcare equipment and systems operate at peak performance.</p>
          </div>
          
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <h3>24/7 Support Line</h3>
              <p>Round-the-clock technical support hotline for urgent equipment issues and emergency situations.</p>
              <ul className="service-features">
                <li>Emergency Response Team</li>
                <li>Priority Issue Escalation</li>
                <li>Multi-language Support</li>
                <li>Immediate Troubleshooting</li>
              </ul>
            </div>
            
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-user-cog"></i>
              </div>
              <h3>Field Technician Dispatch</h3>
              <p>On-site technical support with qualified engineers and technicians for complex equipment issues.</p>
              <ul className="service-features">
                <li>Local Technician Network</li>
                <li>Same-day Response (Urgent)</li>
                <li>Equipment Repair & Maintenance</li>
                <li>Preventive Maintenance Visits</li>
              </ul>
            </div>
            
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <h3>Maintenance Scheduling</h3>
              <p>Proactive maintenance planning and scheduling to prevent equipment failures and optimize performance.</p>
              <ul className="service-features">
                <li>Preventive Maintenance Plans</li>
                <li>Equipment Health Monitoring</li>
                <li>Performance Optimization</li>
                <li>Calibration Services</li>
              </ul>
            </div>
            
            <div className="service-item">
              <div className="service-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Spare Parts & Repairs</h3>
              <p>Comprehensive spare parts management and repair services to minimize equipment downtime.</p>
              <ul className="service-features">
                <li>Genuine OEM Parts</li>
                <li>Local Parts Inventory</li>
                <li>Equipment Refurbishment</li>
                <li>Warranty Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Support Process */}
      <section className="support-process">
        <div className="container">
          <div className="section-header">
            <h2>How Our Technical Support Works</h2>
            <p>Our streamlined support process ensures quick resolution of your technical issues</p>
          </div>
          
          <div className="process-grid">
            <div className="process-step">
              <div className="step-number">1</div>
              <h3>Contact Support</h3>
              <p>Reach out through phone, email, or our support portal with your technical issue description.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">2</div>
              <h3>Issue Assessment</h3>
              <p>Our technical team evaluates the issue and determines the best resolution approach.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">3</div>
              <h3>Resolution Plan</h3>
              <p>We develop a comprehensive plan including remote support, parts needed, or technician dispatch.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">4</div>
              <h3>Implementation</h3>
              <p>Our team implements the solution, whether remote troubleshooting or on-site repair.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">5</div>
              <h3>Verification</h3>
              <p>We verify that the issue is resolved and your equipment is operating correctly.</p>
            </div>
            
            <div className="process-step">
              <div className="step-number">6</div>
              <h3>Follow-up</h3>
              <p>Follow-up support to ensure long-term resolution and prevent future issues.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="support-channels">
        <div className="container">
          <div className="section-header">
            <h2>Multiple Support Channels</h2>
            <p>Choose the support channel that works best for your technical needs</p>
          </div>
          
          <div className="channels-grid">
            <div className="channel-card">
              <div className="channel-icon">
                <i className="fas fa-phone"></i>
              </div>
              <h3>24/7 Hotline</h3>
              <p>Emergency technical support available around the clock for critical equipment issues.</p>
              <a href="tel:+1234567890" className="channel-btn primary">Call Now</a>
            </div>
            
            <div className="channel-card">
              <div className="channel-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>Live Chat</h3>
              <p>Instant technical support through our live chat system for quick questions and guidance.</p>
              <button 
                className="channel-btn primary" 
                onClick={() => showModal('Live Chat', 'Starting live chat session with technical support...')}
              >
                Start Chat
              </button>
            </div>
            
            <div className="channel-card">
              <div className="channel-icon">
                <i className="fas fa-ticket-alt"></i>
              </div>
              <h3>Support Tickets</h3>
              <p>Submit detailed technical support requests for complex issues requiring investigation.</p>
              <button 
                className="channel-btn primary"
                onClick={() => showModal('Create Support Ticket', 'Create a detailed support ticket for technical assistance.')}
              >
                Create Ticket
              </button>
            </div>
            
            <div className="channel-card">
              <div className="channel-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email Support</h3>
              <p>Send detailed technical descriptions for non-urgent issues and documentation requests.</p>
              <a href="mailto:tech@pacemhealth.com" className="channel-btn primary">Send Email</a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Need Technical Support?</h2>
            <p>Our technical experts are ready to help you resolve any equipment or system issues quickly and efficiently.</p>
            <div className="cta-buttons">
              <a href="tel:+1234567890" className="cta-button primary">Call Support Now</a>
              <button 
                className="cta-button secondary"
                onClick={() => showModal('Schedule Maintenance', 'Schedule equipment maintenance with our technical team.')}
              >
                Schedule Maintenance
              </button>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={modal.isOpen}
        onClose={closeModal}
        title={modal.title}
        content={modal.content}
        onSubmit={() => handleSubmit(modal.title)}
      />

      <Notification
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
      />
    </main>
  );
}
