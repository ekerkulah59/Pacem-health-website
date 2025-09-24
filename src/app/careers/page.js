import Link from 'next/link';

export default function Careers() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Join the Mission. Build Systems That Save Lives.</h1>
            <div className="hero-text">
              <p>Join our diverse team of innovators, problem-solvers, and healthcare pioneers building the future of healthcare across Africa and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Overview */}
      <section className="careers-overview">
        <div className="container">
          <div className="section-header">
            <h2>Building Africa&apos;s Health Future Together</h2>
            <p>At Pacem Health, every role contributes to strengthening healthcare systems and improving lives. Whether you&apos;re a supply chain expert, health tech innovator, or field operations leader — there&apos;s a place for you at Pacem Health.</p>
          </div>
          
          <div className="career-stats">
            <div className="stat-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Team Members Globally</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">15+</div>
              <div className="stat-label">African Countries</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">85%</div>
              <div className="stat-label">Local Hire Rate</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">96%</div>
              <div className="stat-label">Employee Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="company-culture">
        <div className="container">
          <div className="section-header">
            <h2>Company Culture and Benefits</h2>
            <p>We&apos;ve built a culture that values innovation, collaboration, and meaningful impact</p>
          </div>
          
          <div className="benefits-grid">
            <div className="benefit-card">
              <i className="fas fa-globe-africa"></i>
              <h3>Global Impact, Local Focus</h3>
              <p>Work on projects that directly improve healthcare access and outcomes for millions of people across Africa, with opportunities to live and work in the communities you serve.</p>
            </div>
            
            <div className="benefit-card">
              <i className="fas fa-graduation-cap"></i>
              <h3>Professional Development</h3>
              <p>Comprehensive learning opportunities including mentorship programs, conference attendance, skills training, and leadership development pathways.</p>
            </div>
            
            <div className="benefit-card">
              <i className="fas fa-balance-scale"></i>
              <h3>Work-Life Integration</h3>
              <p>Flexible work arrangements, generous leave policies, and mental health support to help you thrive both personally and professionally.</p>
            </div>
            
            <div className="benefit-card">
              <i className="fas fa-heart"></i>
              <h3>Comprehensive Benefits</h3>
              <p>Full health coverage, competitive compensation, retirement planning, and additional benefits tailored to your location and needs.</p>
            </div>
            
            <div className="benefit-card">
              <i className="fas fa-users-cog"></i>
              <h3>Collaborative Culture</h3>
              <p>Work with passionate, diverse teams across multiple disciplines and countries, with strong support for cross-cultural collaboration and communication.</p>
            </div>
            
            <div className="benefit-card">
              <i className="fas fa-seedling"></i>
              <h3>Career Growth</h3>
              <p>Clear advancement pathways with opportunities to take on increasing responsibility and leadership roles as we expand across the continent.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="open-positions">
        <div className="container">
          <div className="section-header">
            <h2>Open Positions and Opportunities</h2>
            <p>Current career opportunities across our African operations and global teams</p>
          </div>
          
          <div className="positions-categories">
            <div className="category-section">
              <h3><i className="fas fa-stethoscope"></i> Healthcare Operations</h3>
              <p>Direct healthcare delivery and system strengthening roles</p>
              <div className="positions-list">
                <div className="position-item">
                  <div className="position-header">
                    <h4>Regional Health Systems Manager - West Africa</h4>
                    <span className="position-location">Accra, Ghana</span>
                  </div>
                  <p>Lead health system strengthening initiatives across West African countries, working with ministries of health and local partners.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">5+ years experience</span>
                    <span className="tag">Relocation package</span>
                  </div>
                </div>
                
                <div className="position-item">
                  <div className="position-header">
                    <h4>Community Health Program Coordinator</h4>
                    <span className="position-location">Nairobi, Kenya</span>
                  </div>
                  <p>Develop and oversee community health worker training programs, managing partnerships with local organizations.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">3+ years experience</span>
                    <span className="tag">Local preferred</span>
                  </div>
                </div>
                
                <div className="position-item">
                  <div className="position-header">
                    <h4>Clinical Training Specialist</h4>
                    <span className="position-location">Multiple locations</span>
                  </div>
                  <p>Design and deliver evidence-based training programs for healthcare workers across rural and urban settings.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">4+ years experience</span>
                    <span className="tag">Travel required</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="category-section">
              <h3><i className="fas fa-cogs"></i> Technology & Engineering</h3>
              <p>Building digital health solutions and sustainable infrastructure</p>
              <div className="positions-list">
                <div className="position-item">
                  <div className="position-header">
                    <h4>Digital Health Platform Developer</h4>
                    <span className="position-location">Lagos, Nigeria / Remote</span>
                  </div>
                  <p>Develop culturally-adapted digital health applications for African communities, focusing on offline capabilities.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">3+ years experience</span>
                    <span className="tag">Remote friendly</span>
                  </div>
                </div>
                
                <div className="position-item">
                  <div className="position-header">
                    <h4>Solar Energy Systems Specialist</h4>
                    <span className="position-location">Kigali, Rwanda</span>
                  </div>
                  <p>Design and implement renewable energy solutions for healthcare facilities across East Africa.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">4+ years experience</span>
                    <span className="tag">Engineering degree</span>
                  </div>
                </div>
                
                <div className="position-item">
                  <div className="position-header">
                    <h4>Medical Equipment Technician</h4>
                    <span className="position-location">Kampala, Uganda</span>
                  </div>
                  <p>Install, maintain, and repair medical equipment while training local technicians for sustainable operations.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">2+ years experience</span>
                    <span className="tag">Technical certification</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="category-section">
              <h3><i className="fas fa-truck"></i> Supply Chain & Operations</h3>
              <p>Ensuring reliable delivery of healthcare products and services</p>
              <div className="positions-list">
                <div className="position-item">
                  <div className="position-header">
                    <h4>Supply Chain Operations Manager</h4>
                    <span className="position-location">Freetown, Sierra Leone</span>
                  </div>
                  <p>Manage complex medical supply chains across challenging terrains, ensuring reliable delivery to remote facilities.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">5+ years experience</span>
                    <span className="tag">Logistics background</span>
                  </div>
                </div>
                
                <div className="position-item">
                  <div className="position-header">
                    <h4>Quality Assurance Coordinator</h4>
                    <span className="position-location">Dakar, Senegal</span>
                  </div>
                  <p>Ensure compliance with international quality standards across procurement, storage, and distribution operations.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">3+ years experience</span>
                    <span className="tag">Quality certification preferred</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="category-section">
              <h3><i className="fas fa-chart-bar"></i> Research & Analytics</h3>
              <p>Generating evidence and insights to improve program effectiveness</p>
              <div className="positions-list">
                <div className="position-item">
                  <div className="position-header">
                    <h4>Global Health Research Analyst</h4>
                    <span className="position-location">Remote / Flexible</span>
                  </div>
                  <p>Conduct research on health outcomes and program effectiveness, contributing to evidence-based interventions.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">PhD or Masters preferred</span>
                    <span className="tag">Statistical analysis</span>
                  </div>
                </div>
                
                <div className="position-item">
                  <div className="position-header">
                    <h4>Data Science Specialist</h4>
                    <span className="position-location">Cape Town, South Africa</span>
                  </div>
                  <p>Apply machine learning and statistical methods to health data for predictive modeling and program optimization.</p>
                  <div className="position-tags">
                    <span className="tag">Full-time</span>
                    <span className="tag">4+ years experience</span>
                    <span className="tag">ML/AI experience</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Development Programs */}
      <section className="professional-development">
        <div className="container">
          <div className="section-header">
            <h2>Professional Development Programs</h2>
            <p>Investing in our team&apos;s growth and career advancement</p>
          </div>
          
          <div className="development-programs">
            <div className="program-card">
              <i className="fas fa-rocket"></i>
              <h3>Leadership Development Track</h3>
              <p>Comprehensive program for emerging leaders, including executive coaching, cross-functional projects, and mentorship with senior leadership.</p>
              <ul>
                <li>12-month structured program</li>
                <li>Executive coaching sessions</li>
                <li>International assignments</li>
                <li>Peer learning cohorts</li>
              </ul>
            </div>
            
            <div className="program-card">
              <i className="fas fa-certificate"></i>
              <h3>Technical Certification Programs</h3>
              <p>Support for obtaining industry certifications and advanced degrees relevant to global health and healthcare technology.</p>
              <ul>
                <li>Education reimbursement up to $15,000/year</li>
                <li>Study leave for degree programs</li>
                <li>Conference and training attendance</li>
                <li>Internal expert-led workshops</li>
              </ul>
            </div>
            
            <div className="program-card">
              <i className="fas fa-globe"></i>
              <h3>Global Experience Program</h3>
              <p>Opportunities for international assignments and cross-cultural collaboration to build global health expertise.</p>
              <ul>
                <li>6-12 month international rotations</li>
                <li>Cross-country project assignments</li>
                <li>Cultural competency training</li>
                <li>Language learning support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Diversity & Inclusion */}
      <section className="diversity-inclusion">
        <div className="container">
          <div className="section-header">
            <h2>Diversity and Inclusion Initiatives</h2>
            <p>Building an inclusive workplace that reflects the communities we serve</p>
          </div>
          
          <div className="diversity-content">
            <div className="diversity-stats">
              <h3>Our Commitment to Diversity</h3>
              <div className="stats-grid">
                <div className="diversity-stat">
                  <span className="stat-number">60%</span>
                  <span className="stat-label">Women in Leadership</span>
                </div>
                <div className="diversity-stat">
                  <span className="stat-number">85%</span>
                  <span className="stat-label">Local Hiring Rate</span>
                </div>
                <div className="diversity-stat">
                  <span className="stat-number">25+</span>
                  <span className="stat-label">Nationalities Represented</span>
                </div>
                <div className="diversity-stat">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Languages Spoken</span>
                </div>
              </div>
            </div>
            
            <div className="diversity-initiatives">
              <h3>Our Initiatives</h3>
              <div className="initiative-list">
                <div className="initiative-item">
                  <i className="fas fa-users"></i>
                  <div>
                    <h4>Employee Resource Groups</h4>
                    <p>Support networks for women, LGBTQ+ employees, and various cultural communities within our organization.</p>
                  </div>
                </div>
                
                <div className="initiative-item">
                  <i className="fas fa-graduation-cap"></i>
                  <div>
                    <h4>Scholarship Programs</h4>
                    <p>Educational scholarships for underrepresented students pursuing careers in global health and healthcare technology.</p>
                  </div>
                </div>
                
                <div className="initiative-item">
                  <i className="fas fa-handshake"></i>
                  <div>
                    <h4>Community Partnerships</h4>
                    <p>Collaboration with local universities and organizations to create pathways into healthcare careers.</p>
                  </div>
                </div>
                
                <div className="initiative-item">
                  <i className="fas fa-balance-scale"></i>
                  <div>
                    <h4>Equitable Hiring Practices</h4>
                    <p>Structured processes to ensure fair and unbiased recruitment, promotion, and compensation practices.</p>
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
            <h2>How to Apply</h2>
            <p>Our streamlined application process designed to find the best fit for both you and our mission</p>
          </div>
          
          <div className="process-steps">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Submit Application</h3>
                <p>Complete our online application with your resume, cover letter, and responses to role-specific questions.</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Initial Screening</h3>
                <p>Phone or video conversation with our recruitment team to discuss your background and interest in the role.</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Team Interviews</h3>
                <p>Meet with team members and leadership through structured interviews and practical assessments.</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Reference & Background Checks</h3>
                <p>We&apos;ll conduct reference checks and any required background verifications for the position.</p>
              </div>
            </div>
            
            <div className="step-item">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Offer & Onboarding</h3>
                <p>Comprehensive offer package and structured onboarding program to set you up for success.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="careers-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Healthcare with Us?</h2>
            <p>Join a mission-driven organization where your skills and passion can make a real difference in improving healthcare access and outcomes across Africa. Help us scale access, drive innovation, and strengthen care delivery where it&apos;s needed most.</p>
            <div className="cta-buttons">
              <Link href="/contact" className="cta-button primary">Apply Now</Link>
              <Link href="/about" className="cta-button secondary">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
