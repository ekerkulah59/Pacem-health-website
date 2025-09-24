'use client';

import Link from 'next/link';

export default function EducationTrainingPage() {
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

  const handleTrainingAction = (action) => {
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
            <span>Education & Training</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="support-hero">
          <div className="container">
            <div className="support-hero-content">
              <div className="support-hero-text">
                <h1>Education & Training</h1>
                <p>Comprehensive training programs for healthcare professionals to build capacity, enhance skills, and ensure optimal use of Pacem Health equipment and systems.</p>
              </div>
              <div className="support-hero-image">
                <div className="hero-placeholder">
                  <i className="fas fa-graduation-cap"></i>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Training Programs */}
        <section className="support-services">
          <div className="container">
            <div className="section-header">
              <h2>Comprehensive Training Programs</h2>
              <p>From basic equipment operation to advanced system administration, we provide training that builds lasting healthcare capacity.</p>
            </div>
            
            <div className="services-grid">
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Staff Onboarding Programs</h3>
                <p>Comprehensive orientation programs for new healthcare staff to ensure safe and effective equipment operation.</p>
                <ul className="service-features">
                  <li>Equipment Safety Training</li>
                  <li>Standard Operating Procedures</li>
                  <li>Emergency Response Protocols</li>
                  <li>Quality Assurance Standards</li>
                </ul>
              </div>
              
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-flask"></i>
                </div>
                <h3>Simulation Labs & Skills Bridge</h3>
                <p>Hands-on training in controlled environments to build confidence and competence before working with real patients.</p>
                <ul className="service-features">
                  <li>Virtual Reality Training</li>
                  <li>Equipment Simulation</li>
                  <li>Scenario-Based Learning</li>
                  <li>Skills Assessment</li>
                </ul>
              </div>
              
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-wrench"></i>
                </div>
                <h3>Technical Training for Maintenance Teams</h3>
                <p>Specialized training for biomedical engineers and maintenance staff to ensure proper equipment care and repair.</p>
                <ul className="service-features">
                  <li>Preventive Maintenance</li>
                  <li>Troubleshooting Techniques</li>
                  <li>Parts Replacement</li>
                  <li>Calibration Procedures</li>
                </ul>
              </div>
              
              <div className="service-item">
                <div className="service-icon">
                  <i className="fas fa-tablet-alt"></i>
                </div>
                <h3>Digital Tools Orientation</h3>
                <p>Training on electronic health records, remote patient monitoring, and other digital health technologies.</p>
                <ul className="service-features">
                  <li>EHR System Training</li>
                  <li>Data Entry Best Practices</li>
                  <li>Security & Privacy</li>
                  <li>Workflow Optimization</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Training Delivery */}
        <section className="support-process">
          <div className="container">
            <div className="section-header">
              <h2>Training Delivery Methods</h2>
              <p>We offer multiple training delivery options to meet your facility&apos;s needs and schedule</p>
            </div>
            
            <div className="process-grid">
              <div className="process-step">
                <div className="step-number">1</div>
                <h3>On-Site Training</h3>
                <p>In-person training at your facility with hands-on equipment and personalized instruction.</p>
              </div>
              
              <div className="process-step">
                <div className="step-number">2</div>
                <h3>Virtual Training</h3>
                <p>Live online training sessions with interactive demonstrations and real-time Q&A.</p>
              </div>
              
              <div className="process-step">
                <div className="step-number">3</div>
                <h3>Self-Paced Learning</h3>
                <p>Online modules and video tutorials for flexible learning at your own pace.</p>
              </div>
              
              <div className="process-step">
                <div className="step-number">4</div>
                <h3>Certification Programs</h3>
                <p>Structured programs leading to recognized certifications in equipment operation.</p>
              </div>
              
              <div className="process-step">
                <div className="step-number">5</div>
                <h3>Refresher Courses</h3>
                <p>Ongoing training to maintain skills and stay updated with new features.</p>
              </div>
              
              <div className="process-step">
                <div className="step-number">6</div>
                <h3>Train-the-Trainer</h3>
                <p>Advanced training for staff who will train others in your organization.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Training Resources */}
        <section className="knowledge-hub">
          <div className="container">
            <div className="section-header">
              <h2>Training Resources & Materials</h2>
              <p>Access comprehensive training materials and resources to support your learning journey</p>
            </div>
            
            <div className="knowledge-grid">
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-book"></i>
                </div>
                <h3>Training Manuals</h3>
                <p>Comprehensive guides covering all aspects of equipment operation and maintenance.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleTrainingAction('Training Manuals')}
                >
                  Access Manuals
                </button>
              </div>
              
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-video"></i>
                </div>
                <h3>Video Tutorials</h3>
                <p>Step-by-step video guides for common procedures and troubleshooting.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleTrainingAction('Video Tutorials')}
                >
                  Watch Videos
                </button>
              </div>
              
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-question-circle"></i>
                </div>
                <h3>Interactive Quizzes</h3>
                <p>Knowledge assessments to test understanding and identify areas for improvement.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleTrainingAction('Interactive Quizzes')}
                >
                  Take Quizzes
                </button>
              </div>
              
              <div className="knowledge-card">
                <div className="knowledge-icon">
                  <i className="fas fa-certificate"></i>
                </div>
                <h3>Certification Tracks</h3>
                <p>Structured learning paths leading to professional certifications.</p>
                <button 
                  className="knowledge-link"
                  onClick={() => handleTrainingAction('Certification Tracks')}
                >
                  View Tracks
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Enhance Your Skills?</h2>
              <p>Join our training programs to build healthcare capacity and ensure optimal use of your Pacem Health equipment.</p>
              <div className="cta-buttons">
                <button 
                  className="cta-button primary"
                  onClick={() => handleTrainingAction('Schedule Training')}
                >
                  Schedule Training
                </button>
                <button 
                  className="cta-button secondary"
                  onClick={() => handleTrainingAction('Training Catalog')}
                >
                  View Training Catalog
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        /* Global styles for the education-training page */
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

        .support-process {
          background: #f8fafc;
          padding: 5rem 0;
        }
        .process-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .process-step {
          background: white;
          border-radius: 15px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        .step-number {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #3b82f6 0%, #1e40af 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: bold;
          margin: 0 auto 1.5rem;
        }
        .process-step h3 {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1e293b;
          margin-bottom: 1rem;
        }
        .process-step p {
          color: #64748b;
        }

        .knowledge-hub {
          padding: 5rem 0;
          background: white;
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
          .process-grid,
          .knowledge-grid {
            grid-template-columns: 1fr;
          }
          .cta-buttons {
            flex-direction: column;
          }
        }
      `}</style>
    </>
  );
}
