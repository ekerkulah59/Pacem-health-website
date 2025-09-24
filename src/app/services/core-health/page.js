'use client';
import Link from 'next/link';
import { useEffect } from 'react';

export default function CoreHealthPage() {
  useEffect(() => {
    // Smooth scrolling for quick navigation links
    const quickLinks = document.querySelectorAll('.quick-nav-link');
    quickLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Update active link
          document.querySelectorAll('.quick-nav-link').forEach(l => l.classList.remove('active'));
          this.classList.add('active');
        }
      });
    });

    // Update active link on scroll
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollPos = window.scrollY + 100;
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          document.querySelectorAll('.quick-nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll);

    // Animate statistics on scroll
    const stats = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const text = target.textContent;
          const number = parseFloat(text.replace(/[^0-9.]/g, ''));
          const suffix = text.replace(/[0-9.]/g, '');
          
          let current = 0;
          const increment = number / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
              current = number;
              clearInterval(timer);
            }
            if (suffix.includes('M')) {
              target.textContent = (current).toFixed(1) + 'M+';
            } else if (suffix.includes('%')) {
              target.textContent = Math.floor(current) + '%';
            } else {
              target.textContent = Math.floor(current) + suffix;
            }
          }, 30);
          
          observer.unobserve(target);
        }
      });
    });
    
    stats.forEach(stat => observer.observe(stat));

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Breadcrumb */}
      <section className="breadcrumb">
        <div className="container">
          <nav className="breadcrumb-nav">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <Link href="/services">Services</Link>
            <i className="fas fa-chevron-right"></i>
            <span>Core Health Solutions</span>
          </nav>
        </div>
      </section>

      {/* Hero Section */}
      <section className="service-hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <h1>Core Health Solutions</h1>
          <p>Whether you&apos;re building supply routes or managing essential goods, we ensure your health system stays agile, equipped, and impact-ready.</p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="quick-nav">
        <div className="container">
          <div className="quick-nav-links">
            <a href="#overview" className="quick-nav-link">Overview</a>
            <a href="#foundations" className="quick-nav-link">Building Foundations</a>
            <a href="#service-areas" className="quick-nav-link">Service Areas</a>
            <a href="#equipment-maintenance" className="quick-nav-link">Equipment & Maintenance</a>
            <a href="#infrastructure-planning" className="quick-nav-link">Infrastructure Planning</a>
            <a href="#supply-chain" className="quick-nav-link">Supply Chain</a>
            <a href="#data-management" className="quick-nav-link">Data Management</a>
          </div>
        </div>
      </section>

      {/* What Is Core Health Solutions */}
      <section id="overview" className="what-is-section">
        <div className="container">
          <h2>What Is Core Health Solutions?</h2>
          <div className="what-is-content">
            <p>Core Health Solutions represent the foundational systems and infrastructure that form the backbone of reliable healthcare delivery across Africa. These essential services ensure that health systems can operate consistently, efficiently, and sustainably.</p>
            
            <p>Our comprehensive approach addresses the critical building blocks of healthcare infrastructure: from reliable supply chains and smart procurement to modular infrastructure and sustainable access solutions.</p>
          </div>
          
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Clinics Managed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Countries Served</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2.0M+</span>
              <span className="stat-label">Patients Served</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Uptime Reliability</span>
            </div>
          </div>

          <div className="why-matters">
            <h3>Why Core Health Solutions Matter</h3>
            <p>Healthcare systems across Africa face unique challenges: fragmented supply chains, limited infrastructure, and the need for solutions that work in resource-constrained environments. Our Core Health Solutions address these challenges with proven, scalable solutions that strengthen health systems from the ground up, ensuring reliable care delivery where it&apos;s needed most.</p>
          </div>
        </div>
      </section>

      {/* Building Strong Foundations */}
      <section id="foundations" className="foundations-section">
        <div className="container">
          <h2>Building Strong Foundations for National Health</h2>
          <p className="subtitle">reliably and equitably</p>
          
          <div className="foundations-content">
            <div className="foundations-text">
              <p>Care delivery starts with the basics: supply chains that work, equipment that lasts, and frontline teams equipped to serve. These fundamentals determine whether a health system can respond to everyday needs — and whether it can scale when crisis hits.</p>
              
              <div className="problem-statement">
                <p>But too often, these essentials break down under pressure, leaving facilities understocked and underserved.</p>
              </div>
              
              <div className="solution-statement">
                <p>Pacem Health helps ministries and partners build what lasts: resilient supply networks, reliable equipment systems, and sustainable infrastructure development.</p>
              </div>
              
              <p>Our services include facility master planning, clinical workflow engineering, equipment layout optimization, and project readiness advisory. We integrate WHO guidelines, health policy objectives, and demographic projections to ensure each facility is future-proof, scalable, and cost-effective.</p>
              
              <p>From energy planning to infection control zoning, every layout we deliver balances clinical function, operational efficiency, and community need.</p>
              
              <p><strong>We don&apos;t just plan buildings — we help shape systems that last.</strong></p>
            </div>
            
            <div className="foundations-image">
              <img src="/hero-background.avif" alt="Healthcare infrastructure planning" />
            </div>
          </div>
        </div>
      </section>

      {/* Foundational Systems Service Areas */}
      <section id="service-areas" className="service-areas-section">
        <div className="container">
          <h2>Foundational Systems That Move Care Forward</h2>
          <p className="subtitle">Four key service areas designed to strengthen your health system infrastructure</p>
          
          <div className="service-areas-grid">
            <div className="service-area-card">
              <div className="service-area-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>Reliable Supply Chains</h3>
              <p>Consistent sourcing and delivery of critical health commodities, even in remote regions. Our integrated supply networks ensure your facilities never run out of essential supplies when patients need them most.</p>
            </div>
            
            <div className="service-area-card">
              <div className="service-area-icon">
                <i className="fas fa-box"></i>
              </div>
              <h3>Smart Procurement</h3>
              <p>Transparent, donor-aligned procurement that streamlines approvals and speeds delivery. We work with international standards while ensuring local capacity building and sustainable practices.</p>
            </div>
            
            <div className="service-area-card">
              <div className="service-area-icon">
                <i className="fas fa-cogs"></i>
              </div>
              <h3>Modular Infrastructure</h3>
              <p>Pre-configured equipment and facility kits ready for rapid deployment. Our modular approach allows for flexible scaling and adaptation to local needs and conditions.</p>
            </div>
            
            <div className="service-area-card">
              <div className="service-area-icon">
                <i className="fas fa-sun"></i>
              </div>
              <h3>Sustainable Access</h3>
              <p>Solar-powered setups and equity-focused models that extend care where grids can&apos;t. We ensure long-term sustainability through renewable energy and local capacity building.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="detailed-sections">
        {/* Equipment Installation & Maintenance Services */}
        <section id="equipment-maintenance" className="detailed-section">
          <div className="container">
            <div className="detailed-content">
              <div className="detailed-text">
                <h2>Equipment Installation & Maintenance Services</h2>
                <p className="section-subtitle">Deploy with confidence. Operate with reliability. Extend every asset&apos;s impact.</p>
                
                <p>Pacem Health provides comprehensive installation, commissioning, and maintenance services that ensure your medical equipment performs at peak efficiency throughout its lifecycle. Our certified technicians combine technical expertise with local knowledge to deliver reliable, sustainable solutions.</p>
                
                <p>We offer <span className="highlight">end-to-end equipment lifecycle management</span>, from initial installation and commissioning to preventive maintenance, emergency repairs, and eventual replacement planning. Our services include:</p>
                
                <p>• Certified installation by trained biomedical engineers<br />
                • Comprehensive staff training and knowledge transfer<br />
                • Preventive maintenance programs tailored to local conditions<br />
                • Remote diagnostics and 24/7 technical support<br />
                • Long-term service contracts with guaranteed response times<br />
                • Spare parts inventory management and rapid delivery</p>
                
                <p>Our approach ensures maximum uptime, extends equipment lifespan, and builds local technical capacity for sustainable operations.</p>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Equipment installation and maintenance" />
              </div>
            </div>
          </div>
        </section>

        {/* Healthcare Infrastructure Planning & Advisory */}
        <section id="infrastructure-planning" className="detailed-section">
          <div className="container">
            <div className="detailed-content reverse">
              <div className="detailed-text">
                <h2>Healthcare Infrastructure Planning & Advisory</h2>
                <p className="section-subtitle">From vision to facility — building healthcare systems designed for resilience, efficiency, and equity.</p>
                
                <p>Pacem Health partners with governments, development banks, NGOs, and private investors to design and implement healthcare infrastructure that serves communities for decades. Our comprehensive planning approach ensures every facility is optimized for clinical excellence and operational sustainability.</p>
                
                <p>Our services include <span className="highlight">facility master planning, clinical workflow engineering, equipment layout optimization, and project readiness advisory</span>. We integrate WHO guidelines, health policy objectives, and demographic projections to ensure each facility is future-proof, scalable, and cost-effective.</p>
                
                <p>From energy planning to infection control zoning, every layout we deliver balances clinical function, operational efficiency, and community need. Our integrated approach covers:</p>
                
                <p>• Master facility planning and architectural design<br />
                • Clinical workflow optimization and space planning<br />
                • Equipment selection and layout engineering<br />
                • Infrastructure systems design (power, water, waste)<br />
                • Regulatory compliance and approval support<br />
                • Project management and implementation oversight</p>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Healthcare infrastructure planning" />
              </div>
            </div>
          </div>
        </section>

        {/* Supply Chain & Export Management */}
        <section id="supply-chain" className="detailed-section">
          <div className="container">
            <div className="detailed-content">
              <div className="detailed-text">
                <h2>Supply Chain & Export Management</h2>
                <p className="section-subtitle">End-to-end movement of health essentials — compliant, traceable, and ready for impact.</p>
                
                <p>Pacem Health delivers a seamless supply chain experience for ministries of health, NGOs, and development partners across Africa. Our integrated services ensure life-saving pharmaceuticals, medical equipment, and diagnostics arrive where they&apos;re needed — intact, on time, and in full compliance with regulatory and donor requirements.</p>
                
                <p>We manage the full lifecycle of medical product movement: <span className="highlight">sourcing from trusted global suppliers, coordinating cold-chain and ambient freight, preparing regulatory and customs documentation, and handling warehousing and last-mile delivery</span>.</p>
                
                <p>Whether fulfilling a multi-million dollar grant or equipping a remote clinic, we bundle goods by program, ensure MOH registration alignment, and maintain full traceability. Our logistics network includes:</p>
                
                <p>• Climate-sensitive packaging and temperature monitoring<br />
                • In-country customs partners and regulatory expertise<br />
                • Temperature-monitoring systems for cold-chain integrity<br />
                • Warehousing and inventory management services<br />
                • Last-mile delivery to remote locations<br />
                • Full documentation and compliance reporting</p>
                
                <p>With Pacem, you get both operational confidence and compliance assurance — from port to patient.</p>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Supply chain management" />
              </div>
            </div>
          </div>
        </section>

        {/* Data & Performance Management */}
        <section id="data-management" className="detailed-section">
          <div className="container">
            <div className="detailed-content reverse">
              <div className="detailed-text">
                <h2>Data & Performance Management for Ministries of Health</h2>
                <p className="section-subtitle">Track progress. Strengthen systems. Make decisions that save lives.</p>
                
                <p>Pacem Health helps Ministries of Health and district-level agencies transform fragmented reporting into unified, action-oriented insights. Our solutions ensure that health leaders—from national program managers to regional directors—can monitor real-time service delivery, disease trends, and investment outcomes with confidence.</p>
                
                <p>We design <span className="highlight">custom dashboards, KPI frameworks, and data systems tailored to each country&apos;s goals, infrastructure, and donor requirements</span>. Whether you&apos;re overseeing a maternal health program, tracking vaccination coverage, or managing resource allocation across 500 clinics, our tools help you see what matters and act faster.</p>
                
                <p>Our services span from data governance frameworks and system integration to capacity building and data use training. We embed accountability, transparency, and evidence-based action into every level of public health delivery—aligned with WHO standards and national health information strategies.</p>
                
                <p>Key capabilities include:<br />
                • Real-time health system dashboards and analytics<br />
                • Custom KPI frameworks aligned with national priorities<br />
                • Data integration across multiple health information systems<br />
                • Capacity building and training for data use<br />
                • Performance monitoring and evaluation systems<br />
                • Evidence-based decision support tools</p>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Data management and analytics" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Build Strong Health Foundations?</h2>
          <p>Let&apos;s discuss how our Core Health Solutions can strengthen your health system infrastructure and ensure reliable, sustainable healthcare delivery.</p>
          
          <div className="cta-buttons">
            <Link href="/contact" className="cta-primary">
              <span>Schedule a Consultation</span>
              <i className="fas fa-calendar"></i>
            </Link>
            <Link href="/services/advanced-systems" className="cta-secondary">
              <span>Explore Advanced Solutions</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Core Health Solutions Page Styles */
        .service-hero {
          background: linear-gradient(135deg, rgba(139, 92, 246, 0.9), rgba(168, 85, 247, 0.8)), url('/hero-background.avif');
          background-size: cover;
          background-position: center;
          padding: 120px 0 80px;
          color: white;
          text-align: center;
          position: relative;
        }

        .service-hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.3);
          z-index: 1;
        }

        .service-hero .container {
          position: relative;
          z-index: 2;
        }

        .service-hero h1 {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 24px;
          line-height: 1.1;
        }

        .service-hero p {
          font-size: 1.3rem;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.6;
          opacity: 0.95;
        }

        .breadcrumb {
          background: #f8fafc;
          padding: 16px 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .breadcrumb-nav {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: #6b7280;
        }

        .breadcrumb-nav a {
          color: #8b5cf6;
          text-decoration: none;
          transition: color 0.2s;
        }

        .breadcrumb-nav a:hover {
          color: #7c3aed;
        }

        .breadcrumb-nav i {
          font-size: 0.7rem;
        }

        .quick-nav {
          background: white;
          padding: 20px 0;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        .quick-nav-links {
          display: flex;
          gap: 32px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .quick-nav-link {
          color: #6b7280;
          text-decoration: none;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 6px;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .quick-nav-link:hover,
        .quick-nav-link.active {
          color: #8b5cf6;
          background: #f3f4f6;
        }

        .what-is-section {
          padding: 80px 0;
          background: white;
        }

        .what-is-section h2 {
          font-size: 2.5rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 24px;
          color: #1f2937;
        }

        .what-is-content {
          max-width: 800px;
          margin: 0 auto 60px;
          text-align: center;
        }

        .what-is-content p {
          font-size: 1.2rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 20px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 40px;
          max-width: 1000px;
          margin: 0 auto;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          color: #8b5cf6;
          margin-bottom: 8px;
          display: block;
        }

        .stat-label {
          color: #6b7280;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .why-matters {
          background: #f8fafc;
          padding: 60px 0;
          margin-top: 60px;
        }

        .why-matters h3 {
          font-size: 2rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 24px;
          color: #1f2937;
        }

        .why-matters p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #374151;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .foundations-section {
          padding: 80px 0;
          background: #f8fafc;
        }

        .foundations-section h2 {
          font-size: 2.5rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 20px;
          color: #1f2937;
        }

        .foundations-section .subtitle {
          font-size: 1.2rem;
          text-align: center;
          color: #8b5cf6;
          font-weight: 500;
          margin-bottom: 40px;
        }

        .foundations-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .foundations-text p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 20px;
        }

        .foundations-text .problem-statement {
          background: #fef2f2;
          border-left: 4px solid #ef4444;
          padding: 20px;
          margin: 24px 0;
          border-radius: 0 8px 8px 0;
        }

        .foundations-text .problem-statement p {
          color: #dc2626;
          font-style: italic;
          margin: 0;
        }

        .foundations-text .solution-statement {
          background: #f0fdf4;
          border-left: 4px solid #22c55e;
          padding: 20px;
          margin: 24px 0;
          border-radius: 0 8px 8px 0;
        }

        .foundations-text .solution-statement p {
          color: #16a34a;
          font-weight: 500;
          margin: 0;
        }

        .foundations-image {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .foundations-image img {
          width: 100%;
          height: auto;
          display: block;
        }

        .service-areas-section {
          padding: 80px 0;
          background: white;
        }

        .service-areas-section h2 {
          font-size: 2.5rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 20px;
          color: #1f2937;
        }

        .service-areas-section .subtitle {
          font-size: 1.2rem;
          text-align: center;
          color: #6b7280;
          max-width: 700px;
          margin: 0 auto 60px;
          line-height: 1.6;
        }

        .service-areas-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .service-area-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          transition: all 0.3s ease;
          position: relative;
        }

        .service-area-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(139, 92, 246, 0.1);
          border-color: #8b5cf6;
        }

        .service-area-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #8b5cf6, #a855f7);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.2rem;
          margin-bottom: 20px;
        }

        .service-area-card h3 {
          font-size: 1.4rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 12px;
        }

        .service-area-card p {
          color: #6b7280;
          line-height: 1.6;
        }

        .detailed-sections {
          background: #f8fafc;
        }

        .detailed-section {
          padding: 80px 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .detailed-section:last-child {
          border-bottom: none;
        }

        .detailed-section h2 {
          font-size: 2.2rem;
          font-weight: 600;
          margin-bottom: 20px;
          color: #1f2937;
        }

        .detailed-section .section-subtitle {
          font-size: 1.3rem;
          color: #8b5cf6;
          font-weight: 500;
          margin-bottom: 32px;
        }

        .detailed-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: start;
          max-width: 1200px;
          margin: 0 auto;
        }

        .detailed-content.reverse {
          direction: rtl;
        }

        .detailed-content.reverse > * {
          direction: ltr;
        }

        .detailed-text p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 20px;
        }

        .detailed-text .highlight {
          background: #fef3c7;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 500;
        }

        .detailed-image {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .detailed-image img {
          width: 100%;
          height: auto;
          display: block;
        }

        .cta-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #8b5cf6, #a855f7);
          color: white;
          text-align: center;
        }

        .cta-section h2 {
          font-size: 2.5rem;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .cta-section p {
          font-size: 1.2rem;
          max-width: 600px;
          margin: 0 auto 40px;
          line-height: 1.6;
          opacity: 0.95;
        }

        .cta-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .cta-primary {
          background: white;
          color: #8b5cf6;
          padding: 16px 32px;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
          color: #7c3aed;
        }

        .cta-secondary {
          background: transparent;
          color: white;
          padding: 16px 32px;
          border: 2px solid white;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .cta-secondary:hover {
          background: white;
          color: #8b5cf6;
          transform: translateY(-2px);
        }

        /* Mobile Responsiveness */
        @media (max-width: 768px) {
          .service-hero h1 {
            font-size: 2.5rem;
          }

          .service-hero p {
            font-size: 1.1rem;
          }

          .quick-nav-links {
            gap: 16px;
            justify-content: flex-start;
            overflow-x: auto;
            padding: 0 20px;
          }

          .quick-nav-link {
            white-space: nowrap;
            font-size: 0.9rem;
            padding: 6px 12px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .foundations-content,
          .detailed-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .service-areas-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .service-area-card {
            padding: 24px;
          }

          .detailed-section {
            padding: 60px 0;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }

          .cta-primary,
          .cta-secondary {
            width: 280px;
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}
