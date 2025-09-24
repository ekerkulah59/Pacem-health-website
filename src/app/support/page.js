'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

function StatCounter({ target, label, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000; // Animation duration in ms
    const steps = 60; // Number of animation steps
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="stat">
      <span className="stat-number">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

export default function Support() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section support-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Comprehensive Health System Support</h1>
            <p>From training and documentation to technical support and platform assistance, we provide the complete support ecosystem your health system needs to thrive.</p>
            <div className="hero-stats">
              <StatCounter target={24} label="24/7 Support Available" />
              <StatCounter target={500} label="+ Training Programs Delivered" suffix="+" />
              <StatCounter target={99} label="% System Uptime" suffix="%" />
            </div>
          </div>
        </div>
      </section>

      {/* Support Categories Section */}
      <section className="support-categories">
        <div className="container">
          <div className="section-header">
            <h2>Choose Your Support Category</h2>
            <p>Access comprehensive support resources tailored to your specific needs across all aspects of health system operations.</p>
          </div>
          
          <div className="support-grid">
            {/* Education & Training Support */}
            <div className="support-card">
              <div className="support-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </div>
              <h3>Education & Training Support</h3>
              <p>Comprehensive training programs, staff onboarding, simulation labs, and digital tools orientation to build healthcare capacity.</p>
              <ul className="support-features">
                <li>Staff Onboarding Programs</li>
                <li>Simulation Labs & Skills Bridge</li>
                <li>Technical Training for Maintenance Teams</li>
                <li>Digital Tools Orientation (EHR, RPM, etc.)</li>
              </ul>
              <Link href="/support/education-training" className="support-cta">Explore Training Support</Link>
            </div>

            {/* Product & Equipment Documentation */}
            <div className="support-card">
              <div className="support-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14,2 14,8 20,8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10,9 9,9 8,9"></polyline>
                </svg>
              </div>
              <h3>Product & Equipment Documentation</h3>
              <p>Complete documentation library including manuals, safety protocols, compatibility guides, and quick start resources.</p>
              <ul className="support-features">
                <li>Manuals & Quick Start Guides</li>
                <li>Cleaning & Disinfection Compatibility</li>
                <li>Equipment Use & Safety Protocols</li>
                <li>Interoperability & Systems Compatibility</li>
              </ul>
              <Link href="/support/documentation" className="support-cta">Access Documentation</Link>
            </div>

            {/* Platform & System Support */}
            <div className="support-card">
              <div className="support-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                  <line x1="8" y1="21" x2="16" y2="21"></line>
                  <line x1="12" y1="17" x2="12" y2="21"></line>
                </svg>
              </div>
              <h3>Platform & System Support</h3>
              <p>Digital platform assistance, knowledge hub access, data integration help, and cybersecurity support for all systems.</p>
              <ul className="support-features">
                <li>Pacem DocBase™ Knowledge Hub</li>
                <li>Material Compatibility & Refurb Guidelines</li>
                <li>Data Integration Help Center</li>
                <li>Product Security & Cyber Readiness</li>
              </ul>
              <Link href="/support/platform-system" className="support-cta">Get Platform Support</Link>
            </div>

            {/* Technical Support */}
            <div className="support-card">
              <div className="support-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 17h.01"></path>
                </svg>
              </div>
              <h3>Technical Support</h3>
              <p>24/7 equipment support, field technician dispatch, maintenance scheduling, and spare parts assistance for uninterrupted operations.</p>
              <ul className="support-features">
                <li>24/7 Equipment Support Line</li>
                <li>Field Technician Dispatch</li>
                <li>Maintenance Scheduling Assistance</li>
                <li>Spare Parts & Local Repair Help</li>
              </ul>
              <Link href="/support/technical-support" className="support-cta">Get Technical Help</Link>
            </div>

            {/* Contact Support */}
            <div className="support-card">
              <div className="support-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <h3>Contact Support</h3>
              <p>Direct access to our support team through multiple channels including live chat, ticket system, and phone support.</p>
              <ul className="support-features">
                <li>Live Chat (Web + WhatsApp)</li>
                <li>Submit Support Tickets</li>
                <li>Request Immediate Help</li>
                <li>Emergency Support Line</li>
              </ul>
              <Link href="/support/contact-support" className="support-cta">Contact Support</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="quick-actions">
        <div className="container">
          <div className="quick-actions-content">
            <h2>Need Immediate Assistance?</h2>
            <p>Get instant help through our quick action support channels</p>
            <div className="quick-actions-buttons">
              <Link href="/support/contact-support" className="quick-action-btn primary">Request Help</Link>
              <Link href="/support/contact-support" className="quick-action-btn secondary">Submit a Ticket</Link>
              <Link href="/support/contact-support" className="quick-action-btn tertiary">Live Chat (Web + WhatsApp)</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Support Section */}
      <section className="why-support">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Pacem Health Support</h2>
            <p>Comprehensive support designed for African healthcare systems with global expertise and local understanding.</p>
          </div>
          
          <div className="support-benefits">
            <div className="benefit-item">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg>
              </div>
              <h3>24/7 Availability</h3>
              <p>Round-the-clock support ensuring your health systems never face downtime without assistance.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3>Multi-Level Support</h3>
              <p>From basic documentation to advanced technical support, we cover every level of assistance needed.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27,6.96 12,12.01 20.73,6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <h3>Local Expertise</h3>
              <p>Support teams with deep understanding of African healthcare challenges and local contexts.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 9V5a3 3 0 0 0-6 0v4"></path>
                  <rect x="2" y="9" width="20" height="11" rx="2" ry="2"></rect>
                </svg>
              </div>
              <h3>Secure & Compliant</h3>
              <p>All support processes meet international healthcare standards and data security requirements.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 1-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Capacity Building</h3>
              <p>Training and knowledge transfer ensure your teams become self-sufficient over time.</p>
            </div>
            
            <div className="benefit-item">
              <div className="benefit-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"></polyline>
                </svg>
              </div>
              <h3>Proactive Monitoring</h3>
              <p>Advanced monitoring systems identify and resolve issues before they impact patient care.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
