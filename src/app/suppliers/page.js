import Link from 'next/link';

export default function Suppliers() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Supplier Partnership Program</h1>
            <div className="hero-text">
              <p>Information for current and prospective suppliers, including partnership opportunities and requirements to support Africa&apos;s healthcare transformation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Supplier Overview */}
      <section className="supplier-overview">
        <div className="container">
          <div className="section-header">
            <h2>Partner with Us to Build Africa&apos;s Health Future</h2>
            <p>We collaborate with trusted suppliers and manufacturers to deliver high-quality healthcare solutions across Africa. Join our network of partners committed to improving health outcomes in underserved communities.</p>
          </div>
          
          <div className="partnership-stats">
            <div className="stat-card">
              <div className="stat-number">200+</div>
              <div className="stat-label">Trusted Suppliers</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">African Countries</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">$2.5M+</div>
              <div className="stat-label">Annual Procurement</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">99.5%</div>
              <div className="stat-label">Quality Standards Met</div>
            </div>
          </div>
        </div>
      </section>

      {/* Supplier Requirements */}
      <section className="supplier-requirements">
        <div className="container">
          <div className="section-header">
            <h2>Supplier Requirements</h2>
            <p>Quality standards and partnership criteria for working with Pacem Health</p>
          </div>
          
          <div className="requirements-categories">
            <div className="requirement-category">
              <div className="category-header">
                <i className="fas fa-certificate"></i>
                <h3>Quality Certifications</h3>
              </div>
              <p>Essential certifications and quality management standards required for partnership</p>
              <ul className="requirement-list">
                <li><i className="fas fa-check"></i> ISO 13485 (Medical Devices Quality Management)</li>
                <li><i className="fas fa-check"></i> ISO 9001 (Quality Management Systems)</li>
                <li><i className="fas fa-check"></i> Good Manufacturing Practice (GMP) certification</li>
                <li><i className="fas fa-check"></i> FDA or CE marking for applicable products</li>
                <li><i className="fas fa-check"></i> Local regulatory compliance documentation</li>
              </ul>
            </div>
            
            <div className="requirement-category">
              <div className="category-header">
                <i className="fas fa-globe-africa"></i>
                <h3>African Market Experience</h3>
              </div>
              <p>Demonstrated experience and capability in African healthcare markets</p>
              <ul className="requirement-list">
                <li><i className="fas fa-check"></i> Proven track record in African markets</li>
                <li><i className="fas fa-check"></i> Understanding of local regulatory requirements</li>
                <li><i className="fas fa-check"></i> Cultural competency and local partnerships</li>
                <li><i className="fas fa-check"></i> Experience with challenging logistics environments</li>
                <li><i className="fas fa-check"></i> Commitment to capacity building and knowledge transfer</li>
              </ul>
            </div>
            
            <div className="requirement-category">
              <div className="category-header">
                <i className="fas fa-leaf"></i>
                <h3>Sustainability Standards</h3>
              </div>
              <p>Environmental and social responsibility requirements for long-term partnership</p>
              <ul className="requirement-list">
                <li><i className="fas fa-check"></i> Environmental management system certification</li>
                <li><i className="fas fa-check"></i> Sustainable packaging and materials practices</li>
                <li><i className="fas fa-check"></i> Fair labor practices and ethical sourcing</li>
                <li><i className="fas fa-check"></i> Carbon footprint measurement and reduction plans</li>
                <li><i className="fas fa-check"></i> Community impact and social responsibility programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="partnership-opportunities">
        <div className="container">
          <div className="section-header">
            <h2>Partnership Opportunities</h2>
            <p>Areas where we seek reliable suppliers and manufacturing partners</p>
          </div>
          
          <div className="opportunities-grid">
            <div className="opportunity-card">
              <i className="fas fa-stethoscope"></i>
              <h3>Medical Equipment & Devices</h3>
              <p>Diagnostic equipment, monitoring devices, surgical instruments, and medical technology suitable for resource-limited settings.</p>
              <div className="opportunity-details">
                <h4>Specific Needs:</h4>
                <ul>
                  <li>Portable diagnostic equipment</li>
                  <li>Solar-powered medical devices</li>
                  <li>Rugged design for tropical climates</li>
                  <li>Low-maintenance requirements</li>
                </ul>
              </div>
            </div>
            
            <div className="opportunity-card">
              <i className="fas fa-pills"></i>
              <h3>Pharmaceuticals & Consumables</h3>
              <p>Essential medicines, vaccines, medical consumables, and healthcare supplies with proven quality and stability.</p>
              <div className="opportunity-details">
                <h4>Specific Needs:</h4>
                <ul>
                  <li>WHO prequalified pharmaceuticals</li>
                  <li>Temperature-stable formulations</li>
                  <li>Extended shelf-life products</li>
                  <li>Child-friendly dosage forms</li>
                </ul>
              </div>
            </div>
            
            <div className="opportunity-card">
              <i className="fas fa-laptop-medical"></i>
              <h3>Digital Health Solutions</h3>
              <p>Software platforms, mobile health applications, and digital infrastructure solutions designed for African healthcare contexts.</p>
              <div className="opportunity-details">
                <h4>Specific Needs:</h4>
                <ul>
                  <li>Offline-capable applications</li>
                  <li>Multi-language interfaces</li>
                  <li>Low-bandwidth optimized systems</li>
                  <li>Interoperability with existing systems</li>
                </ul>
              </div>
            </div>
            
            <div className="opportunity-card">
              <i className="fas fa-solar-panel"></i>
              <h3>Renewable Energy Systems</h3>
              <p>Solar power systems, energy storage solutions, and sustainable power infrastructure for healthcare facilities.</p>
              <div className="opportunity-details">
                <h4>Specific Needs:</h4>
                <ul>
                  <li>Medical-grade power systems</li>
                  <li>Battery backup solutions</li>
                  <li>Remote monitoring capabilities</li>
                  <li>Scalable installation options</li>
                </ul>
              </div>
            </div>
            
            <div className="opportunity-card">
              <i className="fas fa-truck"></i>
              <h3>Logistics & Supply Chain</h3>
              <p>Transportation services, cold chain solutions, and supply chain management for healthcare products across Africa.</p>
              <div className="opportunity-details">
                <h4>Specific Needs:</h4>
                <ul>
                  <li>Temperature-controlled logistics</li>
                  <li>Last-mile delivery capabilities</li>
                  <li>Real-time tracking systems</li>
                  <li>Multi-country distribution networks</li>
                </ul>
              </div>
            </div>
            
            <div className="opportunity-card">
              <i className="fas fa-tools"></i>
              <h3>Manufacturing & Assembly</h3>
              <p>Local manufacturing capabilities, assembly services, and production partnerships to build supply chain resilience.</p>
              <div className="opportunity-details">
                <h4>Specific Needs:</h4>
                <ul>
                  <li>Technology transfer capabilities</li>
                  <li>Quality system implementation</li>
                  <li>Skilled workforce development</li>
                  <li>Regulatory compliance support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="quality-standards">
        <div className="container">
          <div className="section-header">
            <h2>Quality Standards</h2>
            <p>Our commitment to excellence in healthcare delivery requires the highest quality standards from all partners</p>
          </div>
          
          <div className="standards-content">
            <div className="standards-text">
              <h3>Rigorous Quality Assurance</h3>
              <p>We maintain comprehensive quality management systems to ensure that every product and service meets international standards while being appropriate for African healthcare environments.</p>
              
              <div className="quality-features">
                <div className="quality-feature">
                  <i className="fas fa-microscope"></i>
                  <span>Regular quality audits and inspections</span>
                </div>
                <div className="quality-feature">
                  <i className="fas fa-chart-line"></i>
                  <span>Continuous performance monitoring</span>
                </div>
                <div className="quality-feature">
                  <i className="fas fa-shield-alt"></i>
                  <span>Risk management and mitigation protocols</span>
                </div>
                <div className="quality-feature">
                  <i className="fas fa-graduation-cap"></i>
                  <span>Ongoing training and capacity building</span>
                </div>
              </div>
            </div>
            
            <div className="standards-certifications">
              <h3>Required Certifications</h3>
              <div className="certification-list">
                <div className="certification-item">
                  <img src="/api/placeholder/80/80" alt="ISO 13485" className="cert-logo" />
                  <div className="cert-info">
                    <h4>ISO 13485</h4>
                    <p>Medical devices quality management systems</p>
                  </div>
                </div>
                
                <div className="certification-item">
                  <img src="/api/placeholder/80/80" alt="WHO Prequalification" className="cert-logo" />
                  <div className="cert-info">
                    <h4>WHO Prequalification</h4>
                    <p>For pharmaceutical products and medical devices</p>
                  </div>
                </div>
                
                <div className="certification-item">
                  <img src="/api/placeholder/80/80" alt="Good Manufacturing Practice" className="cert-logo" />
                  <div className="cert-info">
                    <h4>GMP Certification</h4>
                    <p>Good manufacturing practice compliance</p>
                  </div>
                </div>
                
                <div className="certification-item">
                  <img src="/api/placeholder/80/80" alt="Regulatory Compliance" className="cert-logo" />
                  <div className="cert-info">
                    <h4>Regulatory Compliance</h4>
                    <p>Local and international regulatory approvals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="application-process">
        <div className="container">
          <div className="section-header">
            <h2>Application Process</h2>
            <p>Steps to become a certified supplier partner with Pacem Health</p>
          </div>
          
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Initial Application</h3>
                <p>Submit your company profile, certifications, product portfolio, and partnership proposal through our online portal.</p>
                <ul>
                  <li>Company registration documents</li>
                  <li>Quality certifications</li>
                  <li>Product specifications and catalogs</li>
                  <li>References from previous clients</li>
                </ul>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Technical Evaluation</h3>
                <p>Our technical team reviews your capabilities, quality systems, and product suitability for African healthcare markets.</p>
                <ul>
                  <li>Technical specification review</li>
                  <li>Quality system assessment</li>
                  <li>Regulatory compliance verification</li>
                  <li>Production capacity evaluation</li>
                </ul>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Site Audit & Qualification</h3>
                <p>On-site or virtual audit of your facilities, quality systems, and operational procedures by our qualified auditors.</p>
                <ul>
                  <li>Facility inspection</li>
                  <li>Quality system audit</li>
                  <li>Process capability assessment</li>
                  <li>Corrective action planning if needed</li>
                </ul>
              </div>
            </div>
            
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Partnership Agreement</h3>
                <p>Finalize partnership terms, supply agreements, and begin collaboration with ongoing performance monitoring.</p>
                <ul>
                  <li>Contract negotiation and signing</li>
                  <li>Supply chain integration</li>
                  <li>Performance monitoring setup</li>
                  <li>Continuous improvement planning</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="suppliers-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Partner with Us?</h2>
            <p>Join our network of trusted suppliers and help us deliver high-quality healthcare solutions across Africa. Together, we can build stronger, more resilient health systems for communities that need them most.</p>
            <div className="cta-buttons">
              <Link href="/contact" className="cta-button primary">Start Partnership Application</Link>
              <Link href="/suppliers/portal" className="cta-button secondary">Existing Supplier Portal</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
