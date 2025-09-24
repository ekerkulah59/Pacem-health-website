'use client';

import Link from 'next/link';

export default function PlatformSystemPage() {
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

  const handleSupportAction = (action) => {
    showNotification(`${action} feature coming soon!`, 'info');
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
            <span>Platform & System Support</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="support-hero">
          <div className="container">
            <div className="support-hero-content">
              <div className="support-hero-text">
                <h1>Platform & System Support</h1>
                <p>Comprehensive support for digital health platforms, system integration, data management, and cybersecurity to ensure seamless healthcare operations across Africa.</p>
              </div>
              <div className="support-hero-image">
                <div className="hero-placeholder">
                  <i className="fas fa-server"></i>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Services */}
        <section className="support-services">
          <div className="container">
            <div className="section-header">
              <h2>Digital Platform Support Services</h2>
              <p>From basic troubleshooting to advanced system optimization, we provide comprehensive support for all your digital health infrastructure needs.</p>
            </div>
            
            <div className="services-grid">
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-database"></i>
                </div>
                <h3>Data Integration Support</h3>
                <p>Expert assistance with EHR integration, API connections, data migration, and interoperability challenges across different healthcare systems.</p>
                <ul className="service-features">
                  <li>EHR System Integration</li>
                  <li>API Development & Support</li>
                  <li>Data Migration Assistance</li>
                  <li>Interoperability Solutions</li>
                </ul>
              </div>
              
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <h3>Cybersecurity Support</h3>
                <p>Comprehensive security support including vulnerability assessments, compliance guidance, incident response, and security training for healthcare teams.</p>
                <ul className="service-features">
                  <li>Security Audits & Assessments</li>
                  <li>Compliance Guidance (HIPAA, GDPR)</li>
                  <li>Incident Response Support</li>
                  <li>Security Training Programs</li>
                </ul>
              </div>
              
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-cloud"></i>
                </div>
                <h3>Cloud Infrastructure Support</h3>
                <p>Support for cloud-based healthcare platforms, deployment optimization, scaling solutions, and disaster recovery planning.</p>
                <ul className="service-features">
                  <li>Cloud Deployment Support</li>
                  <li>Performance Optimization</li>
                  <li>Scaling Solutions</li>
                  <li>Disaster Recovery Planning</li>
                </ul>
              </div>
              
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-mobile-alt"></i>
                </div>
                <h3>Mobile App Support</h3>
                <p>Technical support for mobile health applications, cross-platform compatibility, performance optimization, and user experience improvements.</p>
                <ul className="service-features">
                  <li>Mobile App Troubleshooting</li>
                  <li>Cross-Platform Compatibility</li>
                  <li>Performance Optimization</li>
                  <li>User Experience Support</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Knowledge Hub */}
        <section className="knowledge-hub">
          <div className="container">
            <div className="section-header">
              <h2>Pacem DocBase™ Knowledge Hub</h2>
              <p>Access our comprehensive knowledge base with technical documentation, troubleshooting guides, and best practices for digital health systems.</p>
            </div>
            
            <div className="knowledge-grid">
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-book-open"></i>
                </div>
                <h3>Technical Documentation</h3>
                <p>Comprehensive guides, API references, and technical specifications for all our digital health platforms.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleSupportAction('Browse Documentation')}
                >
                  Browse Documentation
                </button>
              </div>
              
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-video"></i>
                </div>
                <h3>Video Tutorials</h3>
                <p>Step-by-step video guides covering common tasks, troubleshooting procedures, and system administration.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleSupportAction('Watch Tutorials')}
                >
                  Watch Tutorials
                </button>
              </div>
              
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-question-circle"></i>
                </div>
                <h3>FAQ & Troubleshooting</h3>
                <p>Quick answers to common questions and step-by-step troubleshooting guides for frequent issues.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleSupportAction('View FAQ')}
                >
                  View FAQ
                </button>
              </div>
              
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Community Forum</h3>
                <p>Connect with other healthcare professionals, share experiences, and get help from the community.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleSupportAction('Join Community')}
                >
                  Join Community
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Support Channels */}
        <section className="support-channels">
          <div className="container">
            <div className="section-header">
              <h2>Multiple Support Channels</h2>
              <p>Choose the support channel that works best for your needs and urgency level</p>
            </div>
            
            <div className="channels-grid">
              <div className="channel-card">
                <div className="channel-icon">
                  <i className="fas fa-headset"></i>
                </div>
                <h3>Live Chat Support</h3>
                <p>Get instant help through our live chat system available on web and WhatsApp platforms.</p>
                <div className="channel-actions">
                  <button 
                    className="channel-btn primary"
                    onClick={() => handleSupportAction('Web Chat')}
                  >
                    Web Chat
                  </button>
                  <button 
                    className="channel-btn secondary"
                    onClick={() => handleSupportAction('WhatsApp')}
                  >
                    WhatsApp
                  </button>
                </div>
              </div>
              
              <div className="channel-card">
                <div className="channel-icon">
                  <i className="fas fa-ticket-alt"></i>
                </div>
                <h3>Support Tickets</h3>
                <p>Submit detailed support requests for complex issues that require investigation and follow-up.</p>
                <button 
                  className="channel-btn primary"
                  onClick={() => handleSupportAction('Submit Ticket')}
                >
                  Submit Ticket
                </button>
              </div>
              
              <div className="channel-card">
                <div className="channel-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <h3>Phone Support</h3>
                <p>Speak directly with our technical support team for urgent issues requiring immediate attention.</p>
                <a href="tel:+1234567890" className="channel-btn primary">Call Now</a>
              </div>
              
              <div className="channel-card">
                <div className="channel-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <h3>Email Support</h3>
                <p>Send detailed descriptions of issues for non-urgent matters that can be addressed within 24 hours.</p>
                <a href="mailto:support@pacemhealth.com" className="channel-btn primary">Send Email</a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Need Platform Support?</h2>
              <p>Our technical team is ready to help you resolve any digital health platform issues and optimize your system performance.</p>
              <div className="cta-buttons">
                <button 
                  className="cta-button primary"
                  onClick={() => handleSupportAction('Get Support Now')}
                >
                  Get Support Now
                </button>
                <button 
                  className="cta-button secondary"
                  onClick={() => handleSupportAction('Browse Knowledge Base')}
                >
                  Browse Knowledge Base
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        /* Global styles for the platform-system page */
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

        .support-hero {
          background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%);
          color: white;
          padding: 4rem 0;
        }
        .support-hero-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 3rem;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .support-hero h1 {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
        }
        .support-hero p {
          font-size: 1.25rem;
          line-height: 1.7;
          opacity: 0.9;
        }
        .hero-placeholder {
          background: rgba(255,255,255,0.1);
          border-radius: 20px;
          padding: 3rem;
          text-align: center;
          font-size: 4rem;
          color: rgba(255,255,255,0.7);
        }

        .support-services {
          padding: 5rem 0;
          background: #ffffff;
        }
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }
        .section-header h2 {
          font-size: 2.5rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .section-header p {
          font-size: 1.125rem;
          color: #64748b;
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .service-item {
          background: white;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .service-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
        }
        .service-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
          font-size: 2rem;
        }
        .service-item h3 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .service-item p {
          color: #64748b;
          margin-bottom: 1.5rem;
        }
        .service-features {
          list-style: none;
          padding: 0;
          text-align: left;
        }
        .service-features li {
          padding: 0.5rem 0;
          color: #475569;
          border-bottom: 1px solid #e2e8f0;
        }
        .service-features li:before {
          content: '✓';
          color: #10b981;
          font-weight: bold;
          margin-right: 0.5rem;
        }

        .knowledge-hub {
          padding: 5rem 0;
          background: #f8fafc;
        }
        .knowledge-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .knowledge-card {
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
        }
        .knowledge-card:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.1);
        }
        .knowledge-icon {
          color: #3b82f6;
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }
        .knowledge-card h3 {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .knowledge-card p {
          color: #64748b;
          margin-bottom: 2rem;
        }
        .knowledge-link {
          color: #3b82f6;
          text-decoration: none;
          font-weight: 600;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.3s ease;
        }
        .knowledge-link:hover {
          color: #2563eb;
          text-decoration: underline;
        }

        .support-channels {
          padding: 5rem 0;
          background: white;
        }
        .channels-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .channel-card {
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 20px;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
        }
        .channel-card:hover {
          border-color: #3b82f6;
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.1);
        }
        .channel-icon {
          color: #3b82f6;
          font-size: 2.5rem;
          margin-bottom: 1.5rem;
        }
        .channel-card h3 {
          font-size: 1.5rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .channel-card p {
          color: #64748b;
          margin-bottom: 2rem;
        }
        .channel-actions {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .channel-btn {
          background: #3b82f6;
          color: white;
          padding: 0.75rem 2rem;
          border-radius: 12px;
          text-decoration: none;
          display: inline-block;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          margin: 0.25rem;
        }
        .channel-btn:hover {
          background: #2563eb;
          transform: translateY(-2px);
        }
        .channel-btn.secondary {
          background: #f1f5f9;
          color: #475569;
        }
        .channel-btn.secondary:hover {
          background: #e2e8f0;
        }

        .cta-section {
          background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%);
          color: white;
          padding: 5rem 0;
          text-align: center;
        }
        .cta-content {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .cta-content h2 {
          font-size: 2.5rem;
          font-weight: bold;
          margin-bottom: 1rem;
        }
        .cta-content p {
          font-size: 1.25rem;
          opacity: 0.9;
          margin-bottom: 2rem;
        }
        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .cta-button {
          padding: 1rem 2.5rem;
          border-radius: 15px;
          font-weight: 600;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          text-decoration: none;
          display: inline-block;
        }
        .cta-button.primary {
          background: white;
          color: #1e40af;
        }
        .cta-button.primary:hover {
          background: #f8fafc;
          transform: translateY(-2px);
        }
        .cta-button.secondary {
          background: rgba(255,255,255,0.1);
          color: white;
          border: 2px solid rgba(255,255,255,0.3);
        }
        .cta-button.secondary:hover {
          background: rgba(255,255,255,0.2);
          border-color: rgba(255,255,255,0.5);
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
          border-left: 4px solid #3b82f6;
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
          .support-hero-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .support-hero h1 {
            font-size: 2rem;
          }
          .services-grid,
          .knowledge-grid,
          .channels-grid {
            grid-template-columns: 1fr;
          }
          .cta-buttons {
            flex-direction: column;
          }
          .channel-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
