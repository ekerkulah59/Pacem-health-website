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
              placeholder="Please describe your support needs and we'll get back to you within 24 hours..." 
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

export default function ContactSupport() {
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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setNotification({ message: "Your message has been sent successfully! We'll get back to you within 24 hours.", type: 'success' });
    e.target.reset();
  };

  const startWebChat = () => {
    showModal('Live Chat', 'Starting web chat session...');
  };

  const startWhatsAppChat = () => {
    window.open('https://wa.me/18002223672?text=Hello, I need support with Pacem Health equipment.', '_blank');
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
          <span>Contact Support</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section contact-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Contact Support</h1>
            <p>Connect with our expert support team through multiple channels. Whether you need immediate assistance, want to submit a detailed ticket, or prefer live chat support, we&apos;re here to help.</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Available Support</span>
              </div>
              <div className="stat">
                <span className="stat-number">&lt;15min</span>
                <span className="stat-label">Live Chat Response</span>
              </div>
              <div className="stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Customer Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="contact-quick-actions">
        <div className="container">
          <h2>How Can We Help You Today?</h2>
          <p>Choose the support method that works best for your needs</p>
          
          <div className="quick-actions-grid">
            <div className="quick-action-card emergency">
              <div className="action-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <h3>Request Help</h3>
              <p>Get immediate assistance for urgent issues or general support requests</p>
              <div className="action-details">
                <span className="detail-item">📞 Phone Support Available</span>
                <span className="detail-item">⚡ Priority Response</span>
                <span className="detail-item">🌍 Multi-language Support</span>
              </div>
              <button 
                className="action-btn primary" 
                onClick={() => showModal('Request Help', "Please describe your support needs and we'll get back to you within 24 hours.")}
              >
                Request Help Now
              </button>
            </div>
            
            <div className="quick-action-card standard">
              <div className="action-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14,2 14,8 20,8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10,9 9,9 8,9"></polyline>
                </svg>
              </div>
              <h3>Submit a Ticket</h3>
              <p>Create a detailed support ticket for complex issues that require documentation</p>
              <div className="action-details">
                <span className="detail-item">📋 Detailed Case Tracking</span>
                <span className="detail-item">📎 File Attachments Supported</span>
                <span className="detail-item">🔄 Progress Updates</span>
              </div>
              <button 
                className="action-btn secondary" 
                onClick={() => showModal('Submit Support Ticket', 'Please provide detailed information about your issue for our technical team.')}
              >
                Submit Ticket
              </button>
            </div>
            
            <div className="quick-action-card chat">
              <div className="action-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <h3>Live Chat</h3>
              <p>Connect instantly with our support team via web chat or WhatsApp</p>
              <div className="action-details">
                <span className="detail-item">💬 Instant Messaging</span>
                <span className="detail-item">📱 WhatsApp Integration</span>
                <span className="detail-item">👥 Expert Support Agents</span>
              </div>
              <div className="chat-options">
                <button className="action-btn tertiary" onClick={startWebChat}>Start Web Chat</button>
                <button className="action-btn whatsapp" onClick={startWhatsAppChat}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.86 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                  WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="contact-information">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-section">
              <h2>Support Channels</h2>
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div className="method-content">
                    <h3>Phone Support</h3>
                    <p className="method-description">24/7 phone support for urgent issues and immediate assistance</p>
                    <div className="contact-details">
                      <div className="contact-item">
                        <span className="contact-label">Emergency:</span>
                        <span className="contact-value">+1-800-PACEM-911</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-label">General Support:</span>
                        <span className="contact-value">+1-800-PACEM-SUP</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-label">Hours:</span>
                        <span className="contact-value">24/7 Available</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="method-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div className="method-content">
                    <h3>Email Support</h3>
                    <p className="method-description">Detailed support via email with comprehensive documentation</p>
                    <div className="contact-details">
                      <div className="contact-item">
                        <span className="contact-label">General Support:</span>
                        <span className="contact-value">support@pacemhealth.com</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-label">Technical Issues:</span>
                        <span className="contact-value">technical@pacemhealth.com</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-label">Response Time:</span>
                        <span className="contact-value">&lt;4 hours</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="method-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                  <div className="method-content">
                    <h3>Live Chat & WhatsApp</h3>
                    <p className="method-description">Instant messaging support for quick questions and real-time assistance</p>
                    <div className="contact-details">
                      <div className="contact-item">
                        <span className="contact-label">Web Chat:</span>
                        <span className="contact-value">Available on all pages</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-label">WhatsApp:</span>
                        <span className="contact-value">+1-800-PACEM-WA</span>
                      </div>
                      <div className="contact-item">
                        <span className="contact-label">Response:</span>
                        <span className="contact-value">&lt;15 minutes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="contact-section">
              <h2>Regional Support Centers</h2>
              <div className="regional-centers">
                <div className="region-card">
                  <h3>West Africa Hub</h3>
                  <div className="region-details">
                    <p><strong>Location:</strong> Lagos, Nigeria</p>
                    <p><strong>Coverage:</strong> Nigeria, Ghana, Senegal, Mali, Burkina Faso</p>
                    <p><strong>Languages:</strong> English, French, Hausa, Yoruba</p>
                    <p><strong>Phone:</strong> +234-800-PACEM-WA</p>
                  </div>
                </div>
                
                <div className="region-card">
                  <h3>East Africa Hub</h3>
                  <div className="region-details">
                    <p><strong>Location:</strong> Nairobi, Kenya</p>
                    <p><strong>Coverage:</strong> Kenya, Tanzania, Uganda, Rwanda, Ethiopia</p>
                    <p><strong>Languages:</strong> English, Swahili, Amharic</p>
                    <p><strong>Phone:</strong> +254-800-PACEM-EA</p>
                  </div>
                </div>
                
                <div className="region-card">
                  <h3>Southern Africa Hub</h3>
                  <div className="region-details">
                    <p><strong>Location:</strong> Cape Town, South Africa</p>
                    <p><strong>Coverage:</strong> South Africa, Botswana, Namibia, Zambia</p>
                    <p><strong>Languages:</strong> English, Afrikaans, Zulu</p>
                    <p><strong>Phone:</strong> +27-800-PACEM-SA</p>
                  </div>
                </div>
                
                <div className="region-card">
                  <h3>North Africa Hub</h3>
                  <div className="region-details">
                    <p><strong>Location:</strong> Cairo, Egypt</p>
                    <p><strong>Coverage:</strong> Egypt, Morocco, Tunisia, Algeria</p>
                    <p><strong>Languages:</strong> Arabic, French, English</p>
                    <p><strong>Phone:</strong> +20-800-PACEM-NA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Support Resources Section */}
      <section className="support-resources-section">
        <div className="container">
          <h2>Additional Support Resources</h2>
          <div className="resources-grid">
            <div className="resource-item">
              <div className="resource-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14,2 14,8 20,8"></polyline>
                </svg>
              </div>
              <h3>Knowledge Base</h3>
              <p>Comprehensive documentation, FAQs, and troubleshooting guides</p>
              <Link href="/support/documentation" className="resource-link">Browse Knowledge Base →</Link>
            </div>
            
            <div className="resource-item">
              <div className="resource-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="23 7 16 12 23 17 23 7"></polygon>
                  <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                </svg>
              </div>
              <h3>Video Tutorials</h3>
              <p>Step-by-step video guides for equipment operation and maintenance</p>
              <Link href="/support/education-training" className="resource-link">Watch Tutorials →</Link>
            </div>
            
            <div className="resource-item">
              <div className="resource-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Community Forum</h3>
              <p>Connect with other healthcare professionals and share experiences</p>
              <button 
                className="resource-link" 
                onClick={() => showModal('Community Forum', 'Join our community forum to connect with other healthcare professionals.')}
              >
                Join Community →
              </button>
            </div>
            
            <div className="resource-item">
              <div className="resource-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </div>
              <h3>Training Programs</h3>
              <p>Comprehensive training programs for equipment operation and maintenance</p>
              <Link href="/support/education-training" className="resource-link">View Training →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="form-container">
            <div className="form-header">
              <h2>Send Us a Message</h2>
              <p>Can&apos;t find what you&apos;re looking for? Send us a detailed message and we&apos;ll get back to you within 24 hours.</p>
            </div>
            
            <form className="contact-form" onSubmit={handleFormSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input type="text" id="firstName" name="firstName" required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input type="text" id="lastName" name="lastName" required />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" name="phone" />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="organization">Organization/Facility</label>
                <input type="text" id="organization" name="organization" />
              </div>
              
              <div className="form-group">
                <label htmlFor="country">Country</label>
                <select id="country" name="country">
                  <option value="">Select Country</option>
                  <option value="nigeria">Nigeria</option>
                  <option value="kenya">Kenya</option>
                  <option value="ghana">Ghana</option>
                  <option value="south-africa">South Africa</option>
                  <option value="egypt">Egypt</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="supportType">Support Type</label>
                <select id="supportType" name="supportType">
                  <option value="">Select Support Type</option>
                  <option value="technical">Technical Support</option>
                  <option value="training">Training & Education</option>
                  <option value="documentation">Documentation</option>
                  <option value="platform">Platform Support</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="priority">Priority Level</label>
                <select id="priority" name="priority">
                  <option value="low">Low - General inquiry</option>
                  <option value="medium">Medium - Non-urgent issue</option>
                  <option value="high">High - Urgent issue</option>
                  <option value="critical">Critical - Emergency</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input type="text" id="subject" name="subject" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea id="message" name="message" rows="6" required placeholder="Please provide detailed information about your support request..."></textarea>
              </div>
              
              <div className="form-group">
                <label htmlFor="attachment">Attachments</label>
                <input type="file" id="attachment" name="attachment" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
                <small className="form-help">You can attach screenshots, error logs, or relevant documents (Max 10MB per file)</small>
              </div>
              
              <div className="form-actions">
                <button type="submit" className="submit-btn">Send Message</button>
                <button type="reset" className="reset-btn">Clear Form</button>
              </div>
            </form>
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
