import Link from 'next/link';

export default function Products() {
  return (
    <main>
      {/* Hero Section */}
      <section className="products-hero">
        <div className="container">
          <h1>Medical Solutions for Every Need</h1>
          <p>Discover our comprehensive range of medical equipment and supplies designed to enhance healthcare delivery across Africa and beyond.</p>
        </div>
      </section>

      {/* Main Product Categories */}
      <section className="product-categories">
        <div className="container">
          <div className="section-header">
            <h2>Our Product Categories</h2>
            <p>From essential equipment to cutting-edge digital care, Pacem Health delivers what healthcare systems need to thrive.</p>
          </div>

          <div className="categories-grid">
            {/* Medical Equipment */}
            <div className="category-card">
              <div className="category-image">
                <i className="fas fa-stethoscope"></i>
              </div>
              <div className="category-content">
                <h3>Medical Equipment</h3>
                <p>Advanced diagnostic and treatment equipment for hospitals, clinics, and healthcare facilities across Africa.</p>
                
                <div className="category-features">
                  <div className="feature-list">
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Clinic & Hospital Equipment</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Imaging Systems</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Patient Monitoring</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Emergency & Mobile Units</span>
                    </div>
                  </div>
                </div>
                
                <Link href="#medical-equipment" className="category-cta">
                  <span>Explore Equipment</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Supplies & Consumables */}
            <div className="category-card">
              <div className="category-image">
                <i className="fas fa-boxes"></i>
              </div>
              <div className="category-content">
                <h3>Supplies & Consumables</h3>
                <p>Essential medical supplies and disposables to keep healthcare facilities running smoothly and efficiently.</p>
                
                <div className="category-features">
                  <div className="feature-list">
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Pharmaceutical Supply</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Medical-Surgical</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Parts & Accessories</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Lab & Testing Solutions</span>
                    </div>
                  </div>
                </div>
                
                <Link href="#supplies-consumables" className="category-cta">
                  <span>View Supplies</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Digital Health Solutions */}
            <div className="category-card">
              <div className="category-image">
                <i className="fas fa-laptop-medical"></i>
              </div>
              <div className="category-content">
                <h3>Digital Health Solutions</h3>
                <p>Innovative healthcare technology platforms that transform care delivery and improve patient outcomes.</p>
                
                <div className="category-features">
                  <div className="feature-list">
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Digital Health Platforms</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Telehealth & Diagnostics</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Training & Workforce Kits</span>
                    </div>
                    <div className="feature-item">
                      <i className="fas fa-check"></i>
                      <span>Healthcare IT</span>
                    </div>
                  </div>
                </div>
                
                <Link href="#digital-health" className="category-cta">
                  <span>Discover Digital</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Product Categories */}
      <section className="detailed-categories">
        <div className="container">
          <div className="section-header">
            <h2>Complete Product Portfolio</h2>
            <p>Comprehensive healthcare solutions covering every aspect of medical care delivery</p>
          </div>

          <div className="detailed-grid">
            <div className="detailed-card">
              <h4><i className="fas fa-hospital"></i> Clinic & Hospital Equipment</h4>
              <p>Essential medical equipment for primary care facilities and hospitals</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-pills"></i> Pharmaceutical Supply</h4>
              <p>Reliable pharmaceutical distribution and supply chain management</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-user-md"></i> Medical-Surgical</h4>
              <p>Surgical instruments and medical devices for clinical procedures</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-baby"></i> Maternal & Infant Care</h4>
              <p>Specialized equipment and supplies for maternal and child health</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-video"></i> Telehealth & Diagnostics</h4>
              <p>Remote healthcare delivery and diagnostic solutions</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-cogs"></i> Parts & Accessories</h4>
              <p>Replacement parts and accessories for medical equipment</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-flask"></i> Lab & Testing Solutions</h4>
              <p>Laboratory equipment and diagnostic testing solutions</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-globe"></i> Digital Health Platforms</h4>
              <p>Integrated digital health systems and electronic health records</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-ambulance"></i> Emergency & Mobile Units</h4>
              <p>Mobile healthcare units and emergency response equipment</p>
            </div>

            <div className="detailed-card">
              <h4><i className="fas fa-graduation-cap"></i> Training & Workforce Kits</h4>
              <p>Healthcare training programs and workforce development solutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Access Tiers */}
      <section className="access-tiers">
        <div className="container">
          <div className="section-header">
            <h2>Product Access Levels</h2>
            <p>Choose the access level that best fits your organization&apos;s needs</p>
          </div>

          <div className="tiers-grid">
            {/* Public Access */}
            <div className="tier-card">
              <div className="tier-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3>Public Access</h3>
              <p>Basic product information and general specifications available to all visitors.</p>
              
              <div className="tier-features">
                <ul>
                  <li><i className="fas fa-check"></i> Product categories overview</li>
                  <li><i className="fas fa-check"></i> General specifications</li>
                  <li><i className="fas fa-check"></i> Contact information</li>
                  <li><i className="fas fa-check"></i> Catalog request forms</li>
                </ul>
              </div>
              
              <Link href="/about/contact" className="category-cta">
                <span>Request Catalog</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Registered User */}
            <div className="tier-card featured">
              <div className="tier-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <h3>Registered User</h3>
              <p>Enhanced product details and technical specifications for registered healthcare professionals.</p>
              
              <div className="tier-features">
                <ul>
                  <li><i className="fas fa-check"></i> Detailed product specifications</li>
                  <li><i className="fas fa-check"></i> Technical documentation</li>
                  <li><i className="fas fa-check"></i> Training materials</li>
                  <li><i className="fas fa-check"></i> Support resources</li>
                  <li><i className="fas fa-check"></i> Product comparison tools</li>
                </ul>
              </div>
              
              <Link href="/about/contact" className="category-cta">
                <span>Register Now</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Partner Portal */}
            <div className="tier-card">
              <div className="tier-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Partner Portal</h3>
              <p>Full access to pricing, inventory, and ordering systems for authorized partners.</p>
              
              <div className="tier-features">
                <ul>
                  <li><i className="fas fa-check"></i> Real-time pricing</li>
                  <li><i className="fas fa-check"></i> Inventory availability</li>
                  <li><i className="fas fa-check"></i> Online ordering system</li>
                  <li><i className="fas fa-check"></i> Order tracking</li>
                  <li><i className="fas fa-check"></i> Dedicated support</li>
                  <li><i className="fas fa-check"></i> Custom configurations</li>
                </ul>
              </div>
              
              <Link href="/shop" className="category-cta">
                <span>Partner Portal</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Expert Consultation */}
      <section className="expert-consultation">
        <div className="container">
          <h2>Need Help Finding the Right Solution?</h2>
          <p>Our team of experts is here to help you find the perfect medical equipment and supplies for your needs.</p>
          <Link href="/about/contact" className="consultation-cta">
            <i className="fas fa-comments"></i>
            <span>Contact Our Team</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
