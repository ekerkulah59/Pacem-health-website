'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function InvestorsPage() {
  const [selectedReport, setSelectedReport] = useState(null);
  const [showContactModal, setShowContactModal] = useState(false);

  const financialHighlights = [
    { label: 'Total Revenue', value: '$125M', change: '+32%' },
    { label: 'Market Cap', value: '$1.8B', change: '+45%' },
    { label: 'Healthcare Partners', value: '850+', change: '+28%' },
    { label: 'Global Reach', value: '45 Countries', change: '+15%' }
  ];

  const quarterlyReports = [
    {
      id: 1,
      title: 'Q4 2024 Earnings Report',
      date: 'February 15, 2024',
      type: 'Quarterly Report',
      size: '2.4 MB',
      description: 'Comprehensive financial results and strategic updates for Q4 2024.'
    },
    {
      id: 2,
      title: 'Annual Report 2024',
      date: 'January 30, 2024',
      type: 'Annual Report',
      size: '8.7 MB',
      description: 'Complete annual financial performance and business overview.'
    },
    {
      id: 3,
      title: 'Q3 2024 Investor Presentation',
      date: 'November 10, 2023',
      type: 'Presentation',
      size: '5.2 MB',
      description: 'Strategic initiatives and market expansion updates.'
    },
    {
      id: 4,
      title: 'Healthcare Impact Report 2024',
      date: 'October 20, 2023',
      type: 'Impact Report',
      size: '3.8 MB',
      description: 'Comprehensive analysis of our global healthcare impact and outcomes.'
    }
  ];

  const investmentHighlights = [
    {
      icon: 'fas fa-chart-line',
      title: 'Strong Growth Trajectory',
      description: 'Consistent year-over-year growth with expanding market presence in healthcare technology.'
    },
    {
      icon: 'fas fa-globe-americas',
      title: 'Global Market Leadership',
      description: 'Leading position in healthcare solutions with operations across 45+ countries.'
    },
    {
      icon: 'fas fa-lightbulb',
      title: 'Innovation Pipeline',
      description: 'Robust R&D investment with multiple breakthrough healthcare technologies in development.'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Strategic Partnerships',
      description: 'Strong relationships with major healthcare providers and government organizations worldwide.'
    }
  ];

  const upcomingEvents = [
    {
      date: 'Mar 15, 2024',
      time: '2:00 PM EST',
      title: 'Q1 2024 Earnings Call',
      type: 'Earnings Call',
      location: 'Virtual'
    },
    {
      date: 'Apr 22, 2024',
      time: '9:00 AM EST',
      title: 'Healthcare Innovation Summit',
      type: 'Conference',
      location: 'Boston, MA'
    },
    {
      date: 'May 18, 2024',
      time: '1:00 PM EST',
      title: 'Annual Shareholder Meeting',
      type: 'Shareholder Meeting',
      location: 'New York, NY'
    }
  ];

  const handleDownloadReport = (report) => {
    // In a real application, this would trigger a file download
    alert(`Downloading ${report.title}...`);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your inquiry! Our investor relations team will contact you soon.');
    setShowContactModal(false);
  };

  return (
    <div className="investors-page">
      {/* Hero Section */}
      <section className="investors-hero">
        <div className="container">
          <div className="investors-hero-content">
            <div className="hero-text">
              <h1>Investor Relations</h1>
              <p>
                Discover investment opportunities in the rapidly growing healthcare technology sector. 
                Pacem Health is committed to delivering sustainable growth and value to our shareholders 
                while transforming global healthcare delivery.
              </p>
              <div className="hero-actions">
                <Link href="#financial-highlights" className="cta-button primary">
                  View Financial Data <i className="fas fa-chart-bar"></i>
                </Link>
                <button 
                  className="cta-button secondary"
                  onClick={() => setShowContactModal(true)}
                >
                  Contact IR Team <i className="fas fa-envelope"></i>
                </button>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-placeholder">
                <i className="fas fa-chart-line"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Highlights */}
      <section id="financial-highlights" className="financial-highlights">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Performance</span>
            <h2>Financial Highlights</h2>
            <p>Key financial metrics demonstrating our strong market position and growth potential.</p>
          </div>

          <div className="highlights-grid">
            {financialHighlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-value">{highlight.value}</div>
                <div className="highlight-label">{highlight.label}</div>
                <div className="highlight-change positive">
                  <i className="fas fa-arrow-up"></i>
                  {highlight.change} YoY
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Highlights */}
      <section className="investment-highlights">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Why Invest</span>
            <h2>Investment Opportunities</h2>
            <p>Key factors that make Pacem Health an attractive investment opportunity.</p>
          </div>

          <div className="investment-grid">
            {investmentHighlights.map((highlight, index) => (
              <div key={index} className="investment-card">
                <div className="investment-icon">
                  <i className={highlight.icon}></i>
                </div>
                <h3>{highlight.title}</h3>
                <p>{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports & Documents */}
      <section className="reports-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Financial Reports</span>
            <h2>Reports & Documents</h2>
            <p>Access our latest financial reports, presentations, and regulatory filings.</p>
          </div>

          <div className="reports-grid">
            {quarterlyReports.map((report) => (
              <div key={report.id} className="report-card">
                <div className="report-header">
                  <div className="report-icon">
                    <i className="fas fa-file-pdf"></i>
                  </div>
                  <div className="report-meta">
                    <span className="report-type">{report.type}</span>
                    <span className="report-size">{report.size}</span>
                  </div>
                </div>
                <h3>{report.title}</h3>
                <p className="report-description">{report.description}</p>
                <div className="report-footer">
                  <span className="report-date">{report.date}</span>
                  <button 
                    className="download-btn"
                    onClick={() => handleDownloadReport(report)}
                  >
                    <i className="fas fa-download"></i> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="upcoming-events">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Calendar</span>
            <h2>Upcoming Events</h2>
            <p>Stay informed about upcoming earnings calls, presentations, and investor events.</p>
          </div>

          <div className="events-list">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="event-card">
                <div className="event-date">
                  <div className="date-month">{event.date.split(' ')[0]}</div>
                  <div className="date-day">{event.date.split(' ')[1].replace(',', '')}</div>
                  <div className="date-year">{event.date.split(' ')[2]}</div>
                </div>
                <div className="event-details">
                  <div className="event-type">{event.type}</div>
                  <h3>{event.title}</h3>
                  <div className="event-meta">
                    <span><i className="fas fa-clock"></i> {event.time}</span>
                    <span><i className="fas fa-map-marker-alt"></i> {event.location}</span>
                  </div>
                </div>
                <div className="event-action">
                  <button className="event-btn">
                    Register <i className="fas fa-calendar-plus"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESG & Governance */}
      <section className="esg-section">
        <div className="container">
          <div className="esg-content">
            <div className="esg-text">
              <span className="section-label">ESG</span>
              <h2>Environmental, Social & Governance</h2>
              <p>
                We are committed to sustainable business practices and responsible corporate governance. 
                Our ESG initiatives focus on environmental sustainability, social impact in healthcare, 
                and maintaining the highest standards of corporate governance.
              </p>
              <ul className="esg-highlights">
                <li><i className="fas fa-leaf"></i> Carbon neutral operations by 2025</li>
                <li><i className="fas fa-heart"></i> Healthcare access programs in 25+ countries</li>
                <li><i className="fas fa-gavel"></i> Independent board oversight and transparency</li>
                <li><i className="fas fa-users"></i> Diverse and inclusive workplace culture</li>
              </ul>
              <Link href="/about" className="cta-button primary">
                Learn More About Our Impact
              </Link>
            </div>
            <div className="esg-image">
              <div className="esg-placeholder">
                <i className="fas fa-globe"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact IR Modal */}
      {showContactModal && (
        <div className="modal-overlay" onClick={() => setShowContactModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Contact Investor Relations</h3>
              <button 
                className="modal-close"
                onClick={() => setShowContactModal(false)}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleContactSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" required />
                  </div>
                  <div className="form-group">
                    <label>Company/Organization</label>
                    <input type="text" required />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input type="email" required />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Inquiry Type</label>
                  <select required>
                    <option value="">Select inquiry type</option>
                    <option value="financial">Financial Information</option>
                    <option value="investment">Investment Opportunity</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="4" placeholder="Tell us how we can help you..." required></textarea>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn-primary">
                    Send Message
                  </button>
                  <button 
                    type="button" 
                    className="btn-secondary"
                    onClick={() => setShowContactModal(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
