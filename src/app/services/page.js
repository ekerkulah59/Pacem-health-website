import Link from 'next/link';
import MetricCard from '../../components/MetricCard';

export default function Services() {
  return (
    <main>
      {/* Hero Section */}
      <section className="services-hero" style={{ paddingTop: '120px', padding: '120px 0 80px', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.9), rgba(168, 85, 247, 0.8))', color: 'white', position: 'relative' }}>
        <div className="hero-background" style={{ position: 'absolute', top: '0', left: '0', right: '0', bottom: '0', zIndex: '-2' }}></div>
        <div className="hero-overlay" style={{ position: 'absolute', top: '0', left: '0', right: '0', bottom: '0', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.7), rgba(168, 85, 247, 0.5))', zIndex: '-1' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: '2', textAlign: 'center' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '24px' }}>Comprehensive Health Solutions</h1>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6', opacity: '0.9' }}>From foundational infrastructure to advanced digital systems, we deliver the complete spectrum of healthcare solutions that strengthen systems and save lives across Africa.</p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview" style={{ padding: '80px 0', background: '#f8fafc' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>Choose Your Solution Path</h2>
          <p className="subtitle" style={{ textAlign: 'center', fontSize: '1.2rem', color: '#6b7280', maxWidth: '800px', margin: '0 auto 60px', lineHeight: '1.6' }}>Whether you&apos;re building foundational health infrastructure or scaling advanced digital systems, we have the expertise and solutions to meet your needs.</p>
          
          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '40px' }}>
            {/* Core Health Solutions */}
            <div className="service-card" style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', border: '1px solid rgba(0, 0, 0, 0.05)', transition: 'all 0.3s ease' }}>
              <h3 style={{ fontSize: '1.8rem', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>Core Health Solutions</h3>
              <p className="service-subtitle" style={{ fontSize: '1.1rem', color: '#8b5cf6', fontWeight: '500', marginBottom: '16px' }}>Building Strong Foundations for National Health</p>
              <p style={{ color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>Essential infrastructure, supply chains, and foundational systems that ensure reliable healthcare delivery. Perfect for establishing robust health systems from the ground up.</p>
              
              <ul className="service-features" style={{ listStyle: 'none', padding: '0', marginBottom: '32px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Reliable Supply Chains
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Smart Procurement
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Modular Infrastructure
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Sustainable Access
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Equipment Installation & Maintenance
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Healthcare Infrastructure Planning
                </li>
              </ul>
              
              <Link href="/services/core-health" className="service-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: '#8b5cf6', color: 'white', padding: '16px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', fontSize: '1.1rem', transition: 'all 0.3s ease' }}>
                <span>Explore Core Solutions</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

            {/* Advanced System Solutions */}
            <div className="service-card" style={{ background: 'white', borderRadius: '16px', padding: '40px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)', border: '1px solid rgba(0, 0, 0, 0.05)', transition: 'all 0.3s ease' }}>
              <h3 style={{ fontSize: '1.8rem', fontWeight: '600', color: '#1f2937', marginBottom: '12px' }}>Advanced System Solutions</h3>
              <p className="service-subtitle" style={{ fontSize: '1.1rem', color: '#8b5cf6', fontWeight: '500', marginBottom: '16px' }}>Transforming Systems for Scale, Equity, and Digital Precision</p>
              <p style={{ color: '#6b7280', lineHeight: '1.6', marginBottom: '24px' }}>Cutting-edge digital platforms, fleet management, and advanced analytics for healthcare systems ready to scale and optimize their operations.</p>
              
              <ul className="service-features" style={{ listStyle: 'none', padding: '0', marginBottom: '32px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Digital Health Platforms
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Fleet Operations Management
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Mobile Diagnostics
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Health Intelligence Analytics
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Lifecycle Management Services
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', fontSize: '1rem', color: '#4b5563' }}>
                  <i className="fas fa-check" style={{ color: '#10b981', fontSize: '1rem' }}></i> Workforce Training & Development
                </li>
              </ul>
              
              <Link href="/services/advanced-systems" className="service-cta" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: '#8b5cf6', color: 'white', padding: '16px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: '500', fontSize: '1.1rem', transition: 'all 0.3s ease' }}>
                <span>Explore Advanced Solutions</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="stats-section" style={{ padding: '80px 0', background: '#1f2937', color: 'white' }}>
        <div className="container">
          <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px' }}>
            <MetricCard number="$2.5M+" description="Health Investments Managed" />
            <MetricCard number="5+" description="Countries Served" />
            <MetricCard number="75,000+" description="Patients Impacted" />
            <MetricCard number="120+" description="Clinics Supported" />
          </div>
        </div>
      </section>

      {/* Why Choose Pacem Health */}
      <section className="why-choose" style={{ padding: '80px 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>Why Choose Pacem Health</h2>
          <p className="subtitle" style={{ textAlign: 'center', fontSize: '1.2rem', color: '#6b7280', maxWidth: '800px', margin: '0 auto 60px', lineHeight: '1.6' }}>We combine global expertise with local understanding to deliver healthcare solutions that work in African contexts.</p>
          
          <div className="benefits-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
            <div className="benefit-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="benefit-icon" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', color: 'white' }}>
                <i className="fas fa-globe-africa"></i>
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>Africa-Focused Expertise</h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>Deep understanding of African healthcare challenges with solutions designed for local contexts and conditions.</p>
            </div>
            
            <div className="benefit-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="benefit-icon" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', color: 'white' }}>
                <i className="fas fa-handshake"></i>
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>End-to-End Partnership</h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>From planning to deployment to ongoing support, we&apos;re your partner throughout the entire healthcare system lifecycle.</p>
            </div>
            
            <div className="benefit-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="benefit-icon" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', color: 'white' }}>
                <i className="fas fa-chart-line"></i>
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>Proven Impact</h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>Track record of successful deployments across multiple countries with measurable improvements in healthcare delivery.</p>
            </div>
            
            <div className="benefit-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="benefit-icon" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', color: 'white' }}>
                <i className="fas fa-cogs"></i>
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>Comprehensive Solutions</h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>Complete spectrum from basic infrastructure to advanced digital systems, all integrated and working together.</p>
            </div>
            
            <div className="benefit-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="benefit-icon" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', color: 'white' }}>
                <i className="fas fa-leaf"></i>
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>Sustainable Approach</h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>Solutions designed for long-term sustainability with local capacity building and renewable energy integration.</p>
            </div>
            
            <div className="benefit-item" style={{ textAlign: 'center', padding: '32px 24px' }}>
              <div className="benefit-icon" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', fontSize: '2rem', color: 'white' }}>
                <i className="fas fa-users"></i>
              </div>
              <h4 style={{ fontSize: '1.3rem', fontWeight: '600', color: '#1f2937', marginBottom: '16px' }}>Local Capacity Building</h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>Training and workforce development ensures your teams can operate and maintain systems independently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section" style={{ padding: '100px 0', background: 'linear-gradient(135deg, #8b5cf6, #a855f7)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '24px' }}>Ready to Transform Your Health System?</h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.6', opacity: '0.9' }}>Let&apos;s discuss how our solutions can address your specific healthcare challenges and help you build a stronger, more resilient health system.</p>
          
          <div className="cta-buttons" style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="#contact" className="cta-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: '#ea580c', color: 'white', padding: '16px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem', transition: 'all 0.3s ease' }}>
              <span>Schedule a Consultation</span>
              <i className="fas fa-calendar"></i>
            </Link>
            <Link href="/products" className="cta-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'rgba(255, 255, 255, 0.2)', color: 'white', padding: '16px 32px', borderRadius: '8px', textDecoration: 'none', fontWeight: '600', fontSize: '1.1rem', transition: 'all 0.3s ease', border: '2px solid rgba(255, 255, 255, 0.3)' }}>
              <span>View Our Products</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
