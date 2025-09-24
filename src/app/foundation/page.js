import Link from 'next/link';

export default function Foundation() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Pacem Health Foundation</h1>
            <div className="hero-text">
              <p>Discover our philanthropic initiatives and community programs that extend healthcare access to underserved populations across Africa and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation Overview */}
      <section className="foundation-overview">
        <div className="container">
          <div className="section-header">
            <h2>Extending Healthcare Beyond Boundaries</h2>
            <p>The Pacem Health Foundation embodies our commitment to health equity, focusing on sustainable community programs that create lasting change.</p>
          </div>
          
          <div className="overview-grid">
            <div className="overview-card">
              <i className="fas fa-heart"></i>
              <h3>Our Purpose</h3>
              <p>To ensure that healthcare innovation benefits not just those who can afford it, but reaches the most vulnerable communities first.</p>
            </div>
            
            <div className="overview-card">
              <i className="fas fa-hands-helping"></i>
              <h3>Our Approach</h3>
              <p>Community-centered initiatives that build local capacity, empower healthcare workers, and create sustainable health outcomes.</p>
            </div>
            
            <div className="overview-card">
              <i className="fas fa-seedling"></i>
              <h3>Our Impact</h3>
              <p>Measurable, long-term improvements in healthcare access, education, and community health outcomes across our partner regions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Health Programs */}
      <section className="community-programs">
        <div className="container">
          <div className="section-header">
            <h2>Community Health Programs</h2>
            <p>Grassroots initiatives that strengthen healthcare at the community level</p>
          </div>
          
          <div className="programs-grid">
            <div className="program-card">
              <div className="program-icon">
                <i className="fas fa-clinic-medical"></i>
              </div>
              <h3>Mobile Health Clinics</h3>
              <p>Bringing essential healthcare services directly to remote and underserved communities through fully equipped mobile medical units.</p>
              <ul className="program-features">
                <li><i className="fas fa-check"></i> Primary healthcare services</li>
                <li><i className="fas fa-check"></i> Preventive care and vaccinations</li>
                <li><i className="fas fa-check"></i> Health education and screening</li>
                <li><i className="fas fa-check"></i> Maternal and child health programs</li>
              </ul>
              <div className="program-stats">
                <div className="stat">
                  <span className="stat-number">15</span>
                  <span className="stat-label">Mobile Units</span>
                </div>
                <div className="stat">
                  <span className="stat-number">25,000+</span>
                  <span className="stat-label">Patients Served</span>
                </div>
              </div>
            </div>

            <div className="program-card">
              <div className="program-icon">
                <i className="fas fa-users-cog"></i>
              </div>
              <h3>Community Health Worker Training</h3>
              <p>Empowering local healthcare workers with skills, tools, and ongoing support to serve their communities effectively.</p>
              <ul className="program-features">
                <li><i className="fas fa-check"></i> Comprehensive training programs</li>
                <li><i className="fas fa-check"></i> Digital health tools and resources</li>
                <li><i className="fas fa-check"></i> Ongoing mentorship and support</li>
                <li><i className="fas fa-check"></i> Community health leadership development</li>
              </ul>
              <div className="program-stats">
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Workers Trained</span>
                </div>
                <div className="stat">
                  <span className="stat-number">8</span>
                  <span className="stat-label">Training Centers</span>
                </div>
              </div>
            </div>

            <div className="program-card">
              <div className="program-icon">
                <i className="fas fa-baby"></i>
              </div>
              <h3>Maternal & Child Health Initiative</h3>
              <p>Comprehensive programs focused on improving outcomes for mothers and children in vulnerable communities.</p>
              <ul className="program-features">
                <li><i className="fas fa-check"></i> Prenatal and postnatal care</li>
                <li><i className="fas fa-check"></i> Skilled birth attendance</li>
                <li><i className="fas fa-check"></i> Nutrition and immunization programs</li>
                <li><i className="fas fa-check"></i> Family planning services</li>
              </ul>
              <div className="program-stats">
                <div className="stat">
                  <span className="stat-number">3,200+</span>
                  <span className="stat-label">Mothers Supported</span>
                </div>
                <div className="stat">
                  <span className="stat-number">4,800+</span>
                  <span className="stat-label">Children Cared For</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Scholarships */}
      <section className="scholarships-section">
        <div className="container">
          <div className="section-header">
            <h2>Educational Scholarships</h2>
            <p>Investing in the next generation of African healthcare leaders</p>
          </div>
          
          <div className="scholarships-content">
            <div className="scholarship-info">
              <h3>Building Tomorrow&apos;s Healthcare Workforce</h3>
              <p>Our scholarship programs support talented individuals from underserved communities in pursuing careers in healthcare, ensuring that local communities benefit from locally-trained professionals.</p>
              
              <div className="scholarship-types">
                <div className="scholarship-type">
                  <h4><i className="fas fa-user-md"></i> Medical School Scholarships</h4>
                  <p>Full tuition support for medical students committed to serving in underserved areas for a minimum of 5 years post-graduation.</p>
                </div>
                
                <div className="scholarship-type">
                  <h4><i className="fas fa-user-nurse"></i> Nursing Education Program</h4>
                  <p>Comprehensive support for nursing students including tuition, books, and living expenses with community service commitments.</p>
                </div>
                
                <div className="scholarship-type">
                  <h4><i className="fas fa-cogs"></i> Health Technology Scholarships</h4>
                  <p>Supporting students pursuing degrees in biomedical engineering, health informatics, and medical technology fields.</p>
                </div>
                
                <div className="scholarship-type">
                  <h4><i className="fas fa-flask"></i> Public Health Fellowships</h4>
                  <p>Graduate-level support for public health professionals focusing on community health, epidemiology, and health policy.</p>
                </div>
              </div>
            </div>
            
            <div className="scholarship-stats">
              <h3>Scholarship Impact</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">180</span>
                  <span className="stat-label">Active Scholarship Recipients</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">95</span>
                  <span className="stat-label">Graduates Now Serving Communities</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">$1.2M</span>
                  <span className="stat-label">Total Scholarship Investment</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">12</span>
                  <span className="stat-label">Partner Universities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Infrastructure Projects */}
      <section className="infrastructure-projects">
        <div className="container">
          <div className="section-header">
            <h2>Healthcare Infrastructure Projects</h2>
            <p>Building the foundation for sustainable healthcare delivery</p>
          </div>
          
          <div className="projects-showcase">
            <div className="project-card featured">
              <div className="project-image">
                <i className="fas fa-hospital"></i>
              </div>
              <div className="project-content">
                <h3>Rural Health Center Development</h3>
                <p>Construction and equipping of modern health centers in rural communities, designed to serve as regional healthcare hubs.</p>
                <div className="project-details">
                  <div className="project-stat">
                    <span className="number">8</span>
                    <span className="label">Centers Built</span>
                  </div>
                  <div className="project-stat">
                    <span className="number">150,000</span>
                    <span className="label">People Served</span>
                  </div>
                  <div className="project-stat">
                    <span className="number">3</span>
                    <span className="label">Countries</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="projects-list">
              <div className="project-item">
                <i className="fas fa-water"></i>
                <div>
                  <h4>Clean Water & Sanitation</h4>
                  <p>Installing water treatment systems and sanitation facilities in healthcare facilities and surrounding communities.</p>
                </div>
              </div>
              
              <div className="project-item">
                <i className="fas fa-bolt"></i>
                <div>
                  <h4>Solar Power Systems</h4>
                  <p>Renewable energy solutions ensuring reliable power for medical equipment and facility operations.</p>
                </div>
              </div>
              
              <div className="project-item">
                <i className="fas fa-wifi"></i>
                <div>
                  <h4>Digital Connectivity</h4>
                  <p>Internet infrastructure enabling telemedicine, electronic health records, and continuing education.</p>
                </div>
              </div>
              
              <div className="project-item">
                <i className="fas fa-truck-medical"></i>
                <div>
                  <h4>Medical Equipment Supply</h4>
                  <p>Providing essential medical equipment and ensuring sustainable maintenance and supply chains.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Initiatives */}
      <section className="partnership-initiatives">
        <div className="container">
          <div className="section-header">
            <h2>Partnership Initiatives</h2>
            <p>Collaborating for greater impact and sustainable change</p>
          </div>
          
          <div className="partnerships-grid">
            <div className="partner-category">
              <div className="category-header">
                <i className="fas fa-university"></i>
                <h3>Academic Partnerships</h3>
              </div>
              <p>Collaborating with leading universities and research institutions to advance healthcare innovation and education.</p>
              <ul className="partner-list">
                <li>University of Cape Town - Medical Research</li>
                <li>Makerere University - Public Health Programs</li>
                <li>Johns Hopkins Bloomberg School - Global Health Initiative</li>
                <li>University of Ghana - Health Technology Development</li>
              </ul>
            </div>
            
            <div className="partner-category">
              <div className="category-header">
                <i className="fas fa-globe-africa"></i>
                <h3>Government Partnerships</h3>
              </div>
              <p>Working with ministries of health and government agencies to align our programs with national health strategies.</p>
              <ul className="partner-list">
                <li>Ghana Ministry of Health - Rural Health Initiative</li>
                <li>Kenya Department of Health - Digital Health Platform</li>
                <li>Rwanda Ministry of Health - Telemedicine Program</li>
                <li>Nigeria Federal Ministry of Health - Health Worker Training</li>
              </ul>
            </div>
            
            <div className="partner-category">
              <div className="category-header">
                <i className="fas fa-hands-helping"></i>
                <h3>NGO Collaborations</h3>
              </div>
              <p>Partnering with established NGOs to leverage expertise and expand our reach in local communities.</p>
              <ul className="partner-list">
                <li>Partners in Health - Community Health Programs</li>
                <li>Médecins Sans Frontières - Emergency Response</li>
                <li>USAID - Health Systems Strengthening</li>
                <li>The Global Fund - Disease Prevention Programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How to Get Involved */}
      <section className="get-involved">
        <div className="container">
          <div className="section-header">
            <h2>Get Involved</h2>
            <p>Join us in creating lasting change in global healthcare</p>
          </div>
          
          <div className="involvement-options">
            <div className="involvement-card">
              <i className="fas fa-donate"></i>
              <h3>Make a Donation</h3>
              <p>Support our programs with a one-time or recurring donation. Every contribution directly impacts communities in need.</p>
              <Link href="/donate" className="cta-button primary">Donate Now</Link>
            </div>
            
            <div className="involvement-card">
              <i className="fas fa-hands"></i>
              <h3>Volunteer</h3>
              <p>Share your skills and expertise by volunteering with our programs. Healthcare professionals, educators, and technologists welcome.</p>
              <Link href="/volunteer" className="cta-button secondary">Join Our Team</Link>
            </div>
            
            <div className="involvement-card">
              <i className="fas fa-handshake"></i>
              <h3>Partner With Us</h3>
              <p>Organizations looking to create meaningful impact can partner with us on specific initiatives or long-term programs.</p>
              <Link href="/partnerships" className="cta-button primary">Explore Partnerships</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="foundation-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Together, We Can Transform Healthcare for All</h2>
            <p>Every initiative we undertake is guided by the belief that access to quality healthcare is a fundamental human right. Join us in making this vision a reality.</p>
            <div className="cta-buttons">
              <Link href="/contact" className="cta-button primary">Contact Us</Link>
              <Link href="/impact-report" className="cta-button secondary">View Impact Report</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
