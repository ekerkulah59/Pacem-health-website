import Link from 'next/link';

export default function Sustainability() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Sustainability at Pacem Health</h1>
            <div className="hero-text">
              <p>Learn about our commitment to environmental stewardship, social responsibility, and sustainable healthcare practices that benefit both communities and the planet.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Overview */}
      <section className="sustainability-overview">
        <div className="container">
          <div className="section-header">
            <h2>Building a Sustainable Future for Healthcare</h2>
            <p>At Pacem Health, sustainability isn&apos;t just an initiative—it&apos;s integral to how we design, deliver, and scale healthcare solutions across Africa and beyond.</p>
          </div>
          
          <div className="overview-pillars">
            <div className="pillar-card">
              <i className="fas fa-leaf"></i>
              <h3>Environmental Stewardship</h3>
              <p>Minimizing our ecological footprint through renewable energy, sustainable materials, and circular economy practices.</p>
            </div>
            
            <div className="pillar-card">
              <i className="fas fa-users"></i>
              <h3>Social Responsibility</h3>
              <p>Creating positive social impact through community engagement, fair employment practices, and inclusive healthcare access.</p>
            </div>
            
            <div className="pillar-card">
              <i className="fas fa-chart-line"></i>
              <h3>Economic Viability</h3>
              <p>Building financially sustainable healthcare systems that can operate independently and generate long-term value for communities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental Initiatives */}
      <section className="environmental-initiatives">
        <div className="container">
          <div className="section-header">
            <h2>Environmental Initiatives</h2>
            <p>Protecting the planet while advancing healthcare innovation</p>
          </div>
          
          <div className="initiatives-grid">
            <div className="initiative-card">
              <div className="initiative-icon">
                <i className="fas fa-solar-panel"></i>
              </div>
              <h3>Renewable Energy Solutions</h3>
              <p>Powering healthcare facilities with clean, reliable energy sources designed for African climates and conditions.</p>
              <div className="initiative-details">
                <ul>
                  <li><i className="fas fa-check"></i> Solar panel installations in 85% of supported facilities</li>
                  <li><i className="fas fa-check"></i> Wind-solar hybrid systems for coastal regions</li>
                  <li><i className="fas fa-check"></i> Battery storage systems ensuring 24/7 power availability</li>
                  <li><i className="fas fa-check"></i> Smart grid technology for efficient energy distribution</li>
                </ul>
              </div>
              <div className="initiative-impact">
                <div className="impact-stat">
                  <span className="number">2.3MW</span>
                  <span className="label">Clean Energy Generated</span>
                </div>
                <div className="impact-stat">
                  <span className="number">1,400</span>
                  <span className="label">Tons CO2 Avoided</span>
                </div>
              </div>
            </div>

            <div className="initiative-card">
              <div className="initiative-icon">
                <i className="fas fa-recycle"></i>
              </div>
              <h3>Circular Economy Practices</h3>
              <p>Implementing sustainable design principles that maximize resource efficiency and minimize waste throughout our operations.</p>
              <div className="initiative-details">
                <ul>
                  <li><i className="fas fa-check"></i> Medical equipment refurbishment and redeployment programs</li>
                  <li><i className="fas fa-check"></i> Biodegradable and recyclable packaging materials</li>
                  <li><i className="fas fa-check"></i> Local sourcing to reduce transportation emissions</li>
                  <li><i className="fas fa-check"></i> Waste-to-energy systems for medical waste management</li>
                </ul>
              </div>
              <div className="initiative-impact">
                <div className="impact-stat">
                  <span className="number">75%</span>
                  <span className="label">Waste Reduction</span>
                </div>
                <div className="impact-stat">
                  <span className="number">320</span>
                  <span className="label">Devices Refurbished</span>
                </div>
              </div>
            </div>

            <div className="initiative-card">
              <div className="initiative-icon">
                <i className="fas fa-water"></i>
              </div>
              <h3>Water Conservation & Management</h3>
              <p>Developing water-efficient systems and treatment solutions that ensure clean water access while protecting natural resources.</p>
              <div className="initiative-details">
                <ul>
                  <li><i className="fas fa-check"></i> Rainwater harvesting systems in all new facilities</li>
                  <li><i className="fas fa-check"></i> Advanced water purification and recycling technology</li>
                  <li><i className="fas fa-check"></i> Greywater treatment systems for irrigation</li>
                  <li><i className="fas fa-check"></i> Community well rehabilitation projects</li>
                </ul>
              </div>
              <div className="initiative-impact">
                <div className="impact-stat">
                  <span className="number">40%</span>
                  <span className="label">Water Usage Reduction</span>
                </div>
                <div className="impact-stat">
                  <span className="number">25</span>
                  <span className="label">Wells Rehabilitated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Product Design */}
      <section className="sustainable-design">
        <div className="container">
          <div className="section-header">
            <h2>Sustainable Product Design</h2>
            <p>Engineering healthcare solutions with environmental impact in mind</p>
          </div>
          
          <div className="design-showcase">
            <div className="design-feature">
              <div className="feature-content">
                <h3>Eco-Friendly Materials</h3>
                <p>We prioritize the use of sustainable, locally-sourced materials in our medical equipment and infrastructure projects. This includes bamboo composites for non-critical components, recycled metals, and biodegradable packaging.</p>
                <ul className="feature-benefits">
                  <li>Reduced carbon footprint from transportation</li>
                  <li>Support for local economies and suppliers</li>
                  <li>Lower environmental impact throughout product lifecycle</li>
                  <li>Enhanced durability in tropical climates</li>
                </ul>
              </div>
              <div className="feature-visual">
                <i className="fas fa-seedling"></i>
              </div>
            </div>

            <div className="design-feature">
              <div className="feature-visual">
                <i className="fas fa-tools"></i>
              </div>
              <div className="feature-content">
                <h3>Modular & Repairable Design</h3>
                <p>Our equipment is designed for longevity and easy repair, with modular components that can be replaced individually, reducing waste and extending the useful life of medical devices.</p>
                <ul className="feature-benefits">
                  <li>Extended equipment lifespan by 40-60%</li>
                  <li>Reduced need for complete device replacement</li>
                  <li>Local technician training and employment opportunities</li>
                  <li>Cost-effective maintenance for resource-limited settings</li>
                </ul>
              </div>
            </div>

            <div className="design-feature">
              <div className="feature-content">
                <h3>Energy-Efficient Technology</h3>
                <p>All our medical devices and digital platforms are optimized for energy efficiency, designed to operate effectively with minimal power consumption while maintaining clinical performance.</p>
                <ul className="feature-benefits">
                  <li>50-70% lower energy consumption than traditional alternatives</li>
                  <li>Compatible with solar and battery power systems</li>
                  <li>Reduced operational costs for healthcare facilities</li>
                  <li>Reliable operation in areas with unstable grid power</li>
                </ul>
              </div>
              <div className="feature-visual">
                <i className="fas fa-battery-three-quarters"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Carbon Footprint Reduction */}
      <section className="carbon-footprint">
        <div className="container">
          <div className="section-header">
            <h2>Carbon Footprint Reduction</h2>
            <p>Measuring, monitoring, and minimizing our environmental impact</p>
          </div>
          
          <div className="carbon-content">
            <div className="carbon-stats">
              <h3>Our Carbon Impact</h3>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-arrow-down"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">35%</span>
                    <span className="stat-label">Reduction Since 2020</span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-leaf"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">2,800</span>
                    <span className="stat-label">Tons CO2 Offset</span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-tree"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">15,000</span>
                    <span className="stat-label">Trees Planted</span>
                  </div>
                </div>
                
                <div className="stat-card">
                  <div className="stat-icon">
                    <i className="fas fa-truck"></i>
                  </div>
                  <div className="stat-info">
                    <span className="stat-number">25%</span>
                    <span className="stat-label">Transport Emissions Reduced</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="carbon-strategies">
              <h3>Reduction Strategies</h3>
              <div className="strategy-list">
                <div className="strategy-item">
                  <i className="fas fa-shipping-fast"></i>
                  <div>
                    <h4>Optimized Logistics</h4>
                    <p>Streamlined supply chains and regional distribution centers reduce transportation emissions while improving delivery efficiency.</p>
                  </div>
                </div>
                
                <div className="strategy-item">
                  <i className="fas fa-laptop"></i>
                  <div>
                    <h4>Digital-First Operations</h4>
                    <p>Leveraging digital platforms for training, consultations, and monitoring reduces the need for physical travel and paper-based processes.</p>
                  </div>
                </div>
                
                <div className="strategy-item">
                  <i className="fas fa-handshake"></i>
                  <div>
                    <h4>Local Partnerships</h4>
                    <p>Working with local suppliers and manufacturers reduces transportation needs while supporting regional economic development.</p>
                  </div>
                </div>
                
                <div className="strategy-item">
                  <i className="fas fa-forest"></i>
                  <div>
                    <h4>Carbon Offset Programs</h4>
                    <p>Supporting reforestation and renewable energy projects that offset our remaining emissions while benefiting local communities.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Sustainability */}
      <section className="social-sustainability">
        <div className="container">
          <div className="section-header">
            <h2>Social Sustainability</h2>
            <p>Creating positive impact for communities, employees, and stakeholders</p>
          </div>
          
          <div className="social-areas">
            <div className="social-area">
              <div className="area-header">
                <i className="fas fa-users-cog"></i>
                <h3>Workforce Development</h3>
              </div>
              <p>Investing in local talent development and creating sustainable employment opportunities in the communities we serve.</p>
              <ul className="area-achievements">
                <li>95% of technical positions filled by local hires</li>
                <li>Comprehensive skills training programs for 500+ workers</li>
                <li>Leadership development initiatives for underrepresented groups</li>
                <li>Fair wage policies exceeding local standards by 20%</li>
              </ul>
            </div>
            
            <div className="social-area">
              <div className="area-header">
                <i className="fas fa-balance-scale"></i>
                <h3>Health Equity</h3>
              </div>
              <p>Ensuring our innovations reach the most vulnerable populations and reduce health disparities rather than exacerbating them.</p>
              <ul className="area-achievements">
                <li>60% of services focused on underserved rural communities</li>
                <li>Sliding scale pricing based on community economic capacity</li>
                <li>Cultural competency training for all healthcare workers</li>
                <li>Accessibility features in all digital health platforms</li>
              </ul>
            </div>
            
            <div className="social-area">
              <div className="area-header">
                <i className="fas fa-graduation-cap"></i>
                <h3>Education & Knowledge Transfer</h3>
              </div>
              <p>Building local capacity through education, training, and knowledge sharing that creates lasting impact beyond our direct involvement.</p>
              <ul className="area-achievements">
                <li>Knowledge sharing partnerships with 15 African universities</li>
                <li>Open-source medical device designs for local manufacturing</li>
                <li>Train-the-trainer programs creating multiplier effects</li>
                <li>Digital libraries accessible in local languages</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Goals & Commitments */}
      <section className="sustainability-goals">
        <div className="container">
          <div className="section-header">
            <h2>Our Sustainability Goals</h2>
            <p>Ambitious targets driving continuous improvement and accountability</p>
          </div>
          
          <div className="goals-timeline">
            <div className="goal-item">
              <div className="goal-year">2025</div>
              <div className="goal-content">
                <h3>Carbon Neutral Operations</h3>
                <p>Achieve net-zero carbon emissions across all direct operations through renewable energy adoption and verified carbon offsets.</p>
                <div className="goal-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '70%'}}></div>
                  </div>
                  <span className="progress-text">70% Complete</span>
                </div>
              </div>
            </div>
            
            <div className="goal-item">
              <div className="goal-year">2027</div>
              <div className="goal-content">
                <h3>100% Sustainable Supply Chain</h3>
                <p>Transition to suppliers and partners who meet our environmental and social sustainability standards.</p>
                <div className="goal-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '45%'}}></div>
                  </div>
                  <span className="progress-text">45% Complete</span>
                </div>
              </div>
            </div>
            
            <div className="goal-item">
              <div className="goal-year">2030</div>
              <div className="goal-content">
                <h3>Regenerative Healthcare Systems</h3>
                <p>Create healthcare delivery models that actively improve environmental and social conditions in served communities.</p>
                <div className="goal-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width: '25%'}}></div>
                  </div>
                  <span className="progress-text">25% Complete</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnerships & Certifications */}
      <section className="sustainability-partnerships">
        <div className="container">
          <div className="section-header">
            <h2>Partnerships & Certifications</h2>
            <p>Collaborating with global organizations to advance sustainable healthcare practices</p>
          </div>
          
          <div className="partnerships-grid">
            <div className="partnership-card">
              <i className="fas fa-globe"></i>
              <h3>UN Global Compact</h3>
              <p>Committed to the UN Global Compact principles on human rights, labor, environment, and anti-corruption.</p>
            </div>
            
            <div className="partnership-card">
              <i className="fas fa-leaf"></i>
              <h3>B Corp Certification</h3>
              <p>Certified B Corporation meeting rigorous standards for social and environmental performance, accountability, and transparency.</p>
            </div>
            
            <div className="partnership-card">
              <i className="fas fa-recycle"></i>
              <h3>Circular Economy Coalition</h3>
              <p>Member of the African Circular Economy Coalition, promoting circular economy principles across the continent.</p>
            </div>
            
            <div className="partnership-card">
              <i className="fas fa-solar-panel"></i>
              <h3>RE100 Initiative</h3>
              <p>Committed to sourcing 100% renewable electricity across our global operations by 2025.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="sustainability-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Us in Building Sustainable Healthcare</h2>
            <p>Sustainability is not just about what we do—it&apos;s about how we do it. Partner with us to create healthcare solutions that heal people and planet alike.</p>
            <div className="cta-buttons">
              <Link href="/contact" className="cta-button primary">Discuss Partnership</Link>
              <Link href="/sustainability-report" className="cta-button secondary">Download Sustainability Report</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
