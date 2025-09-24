import Link from 'next/link';

export default function CommunityEngagement() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Community Engagement</h1>
            <div className="hero-text">
              <p>Explore our partnerships, outreach programs, and collaborative efforts to strengthen healthcare communities across Africa and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Engagement Overview */}
      <section className="engagement-overview">
        <div className="container">
          <div className="section-header">
            <h2>Building Stronger Communities Through Healthcare</h2>
            <p>At Pacem Health, we believe that sustainable healthcare transformation happens when communities are empowered to lead their own health journey. Our engagement approach builds local capacity while respecting cultural values and traditions.</p>
          </div>
          
          <div className="engagement-principles">
            <div className="principle-card">
              <i className="fas fa-handshake"></i>
              <h3>Community-Led Solutions</h3>
              <p>We listen first, then collaborate with communities to develop healthcare solutions that reflect their priorities, needs, and capabilities.</p>
            </div>
            
            <div className="principle-card">
              <i className="fas fa-seedling"></i>
              <h3>Capacity Building</h3>
              <p>Every initiative focuses on building local skills, knowledge, and infrastructure that create lasting benefits beyond our direct involvement.</p>
            </div>
            
            <div className="principle-card">
              <i className="fas fa-users-cog"></i>
              <h3>Cultural Competency</h3>
              <p>Our programs are designed with deep respect for local traditions, languages, and cultural practices that influence health behaviors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Partnerships */}
      <section className="community-partnerships">
        <div className="container">
          <div className="section-header">
            <h2>Community Partnerships</h2>
            <p>Long-term relationships with local organizations, leaders, and communities that drive meaningful change</p>
          </div>
          
          <div className="partnerships-showcase">
            <div className="partnership-category">
              <div className="category-header">
                <i className="fas fa-mosque"></i>
                <h3>Faith-Based Organizations</h3>
              </div>
              <p>Partnering with religious institutions and faith leaders who play crucial roles in community health and wellness.</p>
              <div className="partnership-examples">
                <div className="example-item">
                  <strong>Islamic Health Initiative - Ghana</strong>
                  <p>Collaborating with mosque leaders to provide health education during Friday prayers, reaching 50,000+ community members monthly.</p>
                </div>
                <div className="example-item">
                  <strong>Christian Health Network - Kenya</strong>
                  <p>Working with churches to establish community health screening programs and maternal care support groups.</p>
                </div>
                <div className="example-item">
                  <strong>Traditional Healing Partnership - Liberia</strong>
                  <p>Bridging traditional and modern medicine through respectful collaboration with traditional healers and community elders.</p>
                </div>
              </div>
            </div>

            <div className="partnership-category">
              <div className="category-header">
                <i className="fas fa-graduation-cap"></i>
                <h3>Educational Institutions</h3>
              </div>
              <p>Engaging with schools, universities, and educational organizations to create health-literate communities.</p>
              <div className="partnership-examples">
                <div className="example-item">
                  <strong>School Health Program - Nigeria</strong>
                  <p>Implementing comprehensive health education curricula in 200+ schools, training teachers and establishing school health clinics.</p>
                </div>
                <div className="example-item">
                  <strong>University Research Collaboration - Uganda</strong>
                  <p>Joint research projects with Makerere University studying community health interventions and local disease patterns.</p>
                </div>
                <div className="example-item">
                  <strong>Adult Literacy & Health - Rwanda</strong>
                  <p>Integrating health education into adult literacy programs, reaching 5,000+ learners across rural communities.</p>
                </div>
              </div>
            </div>

            <div className="partnership-category">
              <div className="category-header">
                <i className="fas fa-users"></i>
                <h3>Community-Based Organizations</h3>
              </div>
              <p>Supporting and strengthening existing community organizations that serve as health advocates and resources.</p>
              <div className="partnership-examples">
                <div className="example-item">
                  <strong>Women&apos;s Health Cooperatives - Senegal</strong>
                  <p>Empowering women&apos;s groups to become community health advocates and micro-entrepreneurs in health product distribution.</p>
                </div>
                <div className="example-item">
                  <strong>Youth Health Champions - Tanzania</strong>
                  <p>Training young leaders to become peer educators on sexual and reproductive health, reaching 10,000+ youth annually.</p>
                </div>
                <div className="example-item">
                  <strong>Farmers&apos; Health Initiative - Mali</strong>
                  <p>Working with agricultural cooperatives to provide occupational health services and nutrition education for farming families.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Education Programs */}
      <section className="education-programs">
        <div className="container">
          <div className="section-header">
            <h2>Healthcare Education Programs</h2>
            <p>Empowering communities with knowledge and skills for better health outcomes</p>
          </div>
          
          <div className="programs-grid">
            <div className="program-card">
              <div className="program-header">
                <i className="fas fa-baby"></i>
                <h3>Maternal & Child Health Education</h3>
              </div>
              <p>Comprehensive education programs for mothers, families, and communities on maternal and child health best practices.</p>
              <div className="program-details">
                <div className="detail-section">
                  <h4>Key Topics</h4>
                  <ul>
                    <li>Prenatal and postnatal care</li>
                    <li>Nutrition during pregnancy and breastfeeding</li>
                    <li>Childhood vaccination schedules</li>
                    <li>Recognition of danger signs</li>
                    <li>Family planning and spacing</li>
                  </ul>
                </div>
                <div className="detail-section">
                  <h4>Delivery Methods</h4>
                  <ul>
                    <li>Community health worker training</li>
                    <li>Peer-to-peer education sessions</li>
                    <li>Mobile health messaging</li>
                    <li>Interactive community workshops</li>
                    <li>Culturally adapted educational materials</li>
                  </ul>
                </div>
              </div>
              <div className="program-impact">
                <div className="impact-stat">
                  <span className="number">15,000+</span>
                  <span className="label">Mothers Educated</span>
                </div>
                <div className="impact-stat">
                  <span className="number">85%</span>
                  <span className="label">Knowledge Retention Rate</span>
                </div>
              </div>
            </div>

            <div className="program-card">
              <div className="program-header">
                <i className="fas fa-shield-virus"></i>
                <h3>Disease Prevention & Health Promotion</h3>
              </div>
              <p>Community-wide education initiatives focused on preventing common diseases and promoting healthy lifestyles.</p>
              <div className="program-details">
                <div className="detail-section">
                  <h4>Prevention Focus Areas</h4>
                  <ul>
                    <li>Malaria prevention and treatment</li>
                    <li>HIV/AIDS awareness and testing</li>
                    <li>Tuberculosis screening and care</li>
                    <li>Diabetes and hypertension management</li>
                    <li>Water, sanitation, and hygiene (WASH)</li>
                  </ul>
                </div>
                <div className="detail-section">
                  <h4>Community Strategies</h4>
                  <ul>
                    <li>Door-to-door health education</li>
                    <li>Community theatre and storytelling</li>
                    <li>Radio programs in local languages</li>
                    <li>Health fairs and screening events</li>
                    <li>School-based health education</li>
                  </ul>
                </div>
              </div>
              <div className="program-impact">
                <div className="impact-stat">
                  <span className="number">50,000+</span>
                  <span className="label">People Reached</span>
                </div>
                <div className="impact-stat">
                  <span className="number">40%</span>
                  <span className="label">Behavior Change Rate</span>
                </div>
              </div>
            </div>

            <div className="program-card">
              <div className="program-header">
                <i className="fas fa-laptop-medical"></i>
                <h3>Digital Health Literacy</h3>
              </div>
              <p>Training communities to effectively use digital health tools, telemedicine services, and health information systems.</p>
              <div className="program-details">
                <div className="detail-section">
                  <h4>Digital Skills Training</h4>
                  <ul>
                    <li>Smartphone and tablet basics</li>
                    <li>Using telemedicine applications</li>
                    <li>Electronic health record systems</li>
                    <li>Health information verification</li>
                    <li>Digital payment systems for healthcare</li>
                  </ul>
                </div>
                <div className="detail-section">
                  <h4>Support Systems</h4>
                  <ul>
                    <li>Multilingual user interfaces</li>
                    <li>Voice-activated health assistants</li>
                    <li>Community digital health champions</li>
                    <li>24/7 technical support hotlines</li>
                    <li>Offline-capable health applications</li>
                  </ul>
                </div>
              </div>
              <div className="program-impact">
                <div className="impact-stat">
                  <span className="number">25,000+</span>
                  <span className="label">Users Trained</span>
                </div>
                <div className="impact-stat">
                  <span className="number">95%</span>
                  <span className="label">User Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Capacity Building */}
      <section className="capacity-building">
        <div className="container">
          <div className="section-header">
            <h2>Local Capacity Building</h2>
            <p>Investing in local talent and infrastructure for sustainable healthcare improvement</p>
          </div>
          
          <div className="capacity-areas">
            <div className="capacity-area">
              <div class="area-visual">
                <i className="fas fa-user-md"></i>
              </div>
              <div className="area-content">
                <h3>Community Health Worker Development</h3>
                <p>Comprehensive training and ongoing support for community health workers who serve as the backbone of primary healthcare delivery in rural areas.</p>
                <div className="capacity-features">
                  <div className="feature-item">
                    <i className="fas fa-certificate"></i>
                    <span>Certified training programs with ongoing education</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-tools"></i>
                    <span>Essential medical supplies and diagnostic tools</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-mobile-alt"></i>
                    <span>Digital health tools for patient tracking and support</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-coins"></i>
                    <span>Fair compensation and performance incentives</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="capacity-area">
              <div class="area-content">
                <h3>Healthcare Infrastructure Development</h3>
                <p>Building and upgrading local healthcare facilities with sustainable design principles and community ownership models.</p>
                <div className="capacity-features">
                  <div className="feature-item">
                    <i className="fas fa-solar-panel"></i>
                    <span>Solar-powered facilities with battery backup systems</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-water"></i>
                    <span>Clean water and sanitation systems</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-wifi"></i>
                    <span>Reliable internet connectivity for telemedicine</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-users-cog"></i>
                    <span>Community-managed maintenance and operations</span>
                  </div>
                </div>
              </div>
              <div class="area-visual">
                <i className="fas fa-hospital"></i>
              </div>
            </div>

            <div className="capacity-area">
              <div class="area-visual">
                <i className="fas fa-chart-line"></i>
              </div>
              <div className="area-content">
                <h3>Health Data Systems & Analytics</h3>
                <p>Establishing local capacity for health data collection, analysis, and decision-making that informs community health strategies.</p>
                <div className="capacity-features">
                  <div className="feature-item">
                    <i className="fas fa-database"></i>
                    <span>Community health information systems</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-chart-bar"></i>
                    <span>Local data analysis and reporting capabilities</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-graduation-cap"></i>
                    <span>Training in health data management and interpretation</span>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-shield-alt"></i>
                    <span>Data privacy and security training</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer Initiatives */}
      <section className="volunteer-initiatives">
        <div className="container">
          <div className="section-header">
            <h2>Volunteer Initiatives</h2>
            <p>Opportunities for individuals and organizations to contribute to community health improvement</p>
          </div>
          
          <div className="volunteer-opportunities">
            <div className="volunteer-category">
              <h3>Healthcare Professionals</h3>
              <p>Medical professionals can contribute their expertise through various volunteer programs designed to make maximum impact.</p>
              <div className="opportunity-list">
                <div className="opportunity-item">
                  <i className="fas fa-stethoscope"></i>
                  <div>
                    <h4>Clinical Skills Training</h4>
                    <p>Teach clinical skills to community health workers and local healthcare providers through hands-on training sessions.</p>
                    <span className="commitment">2-4 weeks, 2-3 times per year</span>
                  </div>
                </div>
                <div className="opportunity-item">
                  <i className="fas fa-laptop-medical"></i>
                  <div>
                    <h4>Telemedicine Support</h4>
                    <p>Provide remote consultations and second opinions through our telemedicine platform, supporting local healthcare providers.</p>
                    <span className="commitment">4-8 hours monthly, ongoing</span>
                  </div>
                </div>
                <div className="opportunity-item">
                  <i className="fas fa-book-medical"></i>
                  <div>
                    <h4>Curriculum Development</h4>
                    <p>Help develop culturally appropriate health education materials and training curricula for specific regions.</p>
                    <span className="commitment">Project-based, 1-3 months</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="volunteer-category">
              <h3>Technical Specialists</h3>
              <p>Engineers, IT professionals, and technical experts can help build and maintain healthcare infrastructure.</p>
              <div className="opportunity-list">
                <div className="opportunity-item">
                  <i className="fas fa-tools"></i>
                  <div>
                    <h4>Medical Equipment Maintenance</h4>
                    <p>Train local technicians in medical equipment maintenance and repair, ensuring sustainable operations.</p>
                    <span className="commitment">1-2 weeks quarterly</span>
                  </div>
                </div>
                <div className="opportunity-item">
                  <i className="fas fa-code"></i>
                  <div>
                    <h4>Digital Platform Development</h4>
                    <p>Contribute to developing and improving digital health platforms and mobile applications for community use.</p>
                    <span className="commitment">Remote, flexible hours</span>
                  </div>
                </div>
                <div className="opportunity-item">
                  <i className="fas fa-solar-panel"></i>
                  <div>
                    <h4>Renewable Energy Systems</h4>
                    <p>Install and maintain solar power systems for healthcare facilities, training local technicians.</p>
                    <span className="commitment">2-3 weeks, seasonal</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="volunteer-category">
              <h3>Community Advocates</h3>
              <p>Individuals passionate about health equity can support community engagement and education efforts.</p>
              <div className="opportunity-list">
                <div className="opportunity-item">
                  <i className="fas fa-bullhorn"></i>
                  <div>
                    <h4>Health Education Facilitation</h4>
                    <p>Lead community health education sessions and workshops, working alongside local health educators.</p>
                    <span className="commitment">1-2 weeks, multiple times yearly</span>
                  </div>
                </div>
                <div className="opportunity-item">
                  <i className="fas fa-camera"></i>
                  <div>
                    <h4>Storytelling & Documentation</h4>
                    <p>Document community health success stories and create multimedia content that amplifies community voices.</p>
                    <span className="commitment">Project-based, flexible</span>
                  </div>
                </div>
                <div className="opportunity-item">
                  <i className="fas fa-handshake"></i>
                  <div>
                    <h4>Partnership Development</h4>
                    <p>Help identify and develop new community partnerships and funding opportunities for health initiatives.</p>
                    <span className="commitment">Ongoing, remote work possible</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="volunteer-cta">
            <h3>Ready to Make a Difference?</h3>
            <p>Join our community of volunteers making real impact in global healthcare. We provide comprehensive orientation, training, and ongoing support for all volunteers.</p>
            <div className="cta-buttons">
              <Link href="/volunteer-application" className="cta-button primary">Apply to Volunteer</Link>
              <Link href="/volunteer-info" className="cta-button secondary">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community Impact Stories */}
      <section className="impact-stories">
        <div className="container">
          <div className="section-header">
            <h2>Community Impact Stories</h2>
            <p>Real stories of transformation from the communities we serve</p>
          </div>
          
          <div className="stories-grid">
            <div className="story-card">
              <div className="story-location">
                <i className="fas fa-map-marker-alt"></i>
                <span>Bolgatanga, Ghana</span>
              </div>
              <h3>&quot;Our Village Now Has Hope&quot;</h3>
              <blockquote>
                &quot;Before Pacem Health came to our community, mothers had to travel 50 kilometers to the nearest clinic. Now we have trained birth attendants and a well-equipped health post. Last year, we had zero maternal deaths in our village for the first time in decades.&quot;
              </blockquote>
              <div className="story-attribution">
                <strong>Akosua Mensah</strong>
                <span>Community Health Leader</span>
              </div>
              <div className="story-impact">
                <div className="impact-metric">
                  <span className="metric-number">200+</span>
                  <span className="metric-label">Safe Deliveries</span>
                </div>
                <div className="impact-metric">
                  <span className="metric-number">12</span>
                  <span className="metric-label">Trained Birth Attendants</span>
                </div>
              </div>
            </div>

            <div className="story-card">
              <div className="story-location">
                <i className="fas fa-map-marker-alt"></i>
                <span>Mombasa, Kenya</span>
              </div>
              <h3>&quot;Technology That Actually Works for Us&quot;</h3>
              <blockquote>
                &quot;The digital health platform was designed with our input from day one. It works in Swahili, doesn&apos;t need constant internet, and actually makes our jobs easier. Now I can track all my patients and get specialist advice when needed.&quot;
              </blockquote>
              <div className="story-attribution">
                <strong>Dr. James Kiprotich</strong>
                <span>Rural Health Center Director</span>
              </div>
              <div className="story-impact">
                <div className="impact-metric">
                  <span className="metric-number">5,000+</span>
                  <span className="metric-label">Patients Digitally Tracked</span>
                </div>
                <div className="impact-metric">
                  <span className="metric-number">85%</span>
                  <span className="metric-label">Treatment Compliance Rate</span>
                </div>
              </div>
            </div>

            <div className="story-card">
              <div className="story-location">
                <i className="fas fa-map-marker-alt"></i>
                <span>Freetown, Sierra Leone</span>
              </div>
              <h3>&quot;Our Youth Are Now Health Champions&quot;</h3>
              <blockquote>
                &quot;The youth health education program transformed our community. Young people who were once disconnected are now leading health awareness campaigns and helping their families access care. They&apos;re our future health leaders.&quot;
              </blockquote>
              <div className="story-attribution">
                <strong>Fatima Kamara</strong>
                <span>Community Elder & Women&apos;s Group Leader</span>
              </div>
              <div className="story-impact">
                <div className="impact-metric">
                  <span className="metric-number">300+</span>
                  <span className="metric-label">Youth Champions Trained</span>
                </div>
                <div className="impact-metric">
                  <span className="metric-number">15,000+</span>
                  <span className="metric-label">Community Members Reached</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="get-involved-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Community Engagement Efforts</h2>
            <p>Whether you&apos;re an individual, organization, or community leader, there are many ways to get involved in our community engagement initiatives and help build stronger, healthier communities.</p>
            <div className="involvement-options">
              <div className="option-card">
                <i className="fas fa-hands"></i>
                <h3>Volunteer</h3>
                <p>Share your skills and expertise with communities that need support</p>
                <Link href="/volunteer" className="option-link">Volunteer With Us</Link>
              </div>
              <div className="option-card">
                <i className="fas fa-handshake"></i>
                <h3>Partner</h3>
                <p>Collaborate with us on community health initiatives and programs</p>
                <Link href="/partnerships" className="option-link">Become a Partner</Link>
              </div>
              <div className="option-card">
                <i className="fas fa-donate"></i>
                <h3>Support</h3>
                <p>Contribute financially to community health programs and initiatives</p>
                <Link href="/donate" className="option-link">Make a Donation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
