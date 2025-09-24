'use client';
import Link from 'next/link';
import { useEffect } from 'react';

export default function AdvancedSystemsPage() {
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
    const animateCounter = (element, target, suffix = '', duration = 2000) => {
      const start = 0;
      let current = start;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        
        if (suffix === '%') {
          element.textContent = `${current.toFixed(1)}%`;
        } else if (suffix === 'K+') {
          element.textContent = `${Math.floor(current)}K+`;
        } else if (suffix === '+') {
          element.textContent = `${Math.floor(current)}+`;
        } else {
          element.textContent = Math.floor(current) + suffix;
        }
      }, 16);
    };

    const stats = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const element = entry.target;
          const text = element.textContent;
          
          // Handle specific stats for this page
          if (text.includes('50+')) {
            animateCounter(element, 50, '+');
          } else if (text.includes('1000+')) {
            animateCounter(element, 1000, '+');
          } else if (text.includes('500K+')) {
            animateCounter(element, 500, 'K+');
          } else if (text.includes('99.9%')) {
            animateCounter(element, 99.9, '%');
          }
          
          statsObserver.unobserve(element);
        }
      });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => statsObserver.observe(stat));

    // Enhanced card hover effects
    const toolCards = document.querySelectorAll('.tool-card');
    toolCards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-4px) scale(1.02)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
      });
    });

    // Product item animations
    const productItems = document.querySelectorAll('.product-item');
    const productObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 100);
          productObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    productItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      productObserver.observe(item);
    });

    // Enhanced mobile navigation
    const quickNav = document.querySelector('.quick-nav');
    if (quickNav) {
      // Touch scrolling for mobile
      let startX = 0;
      let scrollLeft = 0;
      
      quickNav.addEventListener('touchstart', function(e) {
        startX = e.touches[0].pageX - this.offsetLeft;
        scrollLeft = this.scrollLeft;
      });
      
      quickNav.addEventListener('touchmove', function(e) {
        if (!startX) return;
        e.preventDefault();
        const x = e.touches[0].pageX - this.offsetLeft;
        const walk = (x - startX) * 2;
        this.scrollLeft = scrollLeft - walk;
      });
      
      quickNav.addEventListener('touchend', function() {
        startX = 0;
      });

      // Mouse wheel horizontal scroll
      quickNav.addEventListener('wheel', function(e) {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          this.scrollLeft += e.deltaX;
        }
      });
    }

    // Keyboard navigation for accessibility
    const navLinks = document.querySelectorAll('.quick-nav-link');
    navLinks.forEach((link, index) => {
      link.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowRight' && index < navLinks.length - 1) {
          e.preventDefault();
          navLinks[index + 1].focus();
        } else if (e.key === 'ArrowLeft' && index > 0) {
          e.preventDefault();
          navLinks[index - 1].focus();
        }
      });
    });

    // CTA button hover effects
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
    ctaButtons.forEach(button => {
      button.addEventListener('mouseenter', function() {
        this.style.transform += ' scale(1.05)';
      });
      
      button.addEventListener('mouseleave', function() {
        this.style.transform = this.style.transform.replace(' scale(1.05)', '');
      });
    });

    // Parallax effect for hero section (subtle)
    const heroSection = document.querySelector('.service-hero');
    if (heroSection) {
      const handleHeroParallax = () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.3;
        
        heroSection.style.backgroundPosition = `center calc(50% + ${parallax}px)`;
      };
      
      window.addEventListener('scroll', handleHeroParallax);
    }

    // Icon animation on load
    const toolIcons = document.querySelectorAll('.tool-icon i');
    const iconObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1) rotate(360deg)';
          }, index * 150);
          iconObserver.unobserve(entry.target);
        }
      });
    });
    
    toolIcons.forEach(icon => {
      icon.style.opacity = '0';
      icon.style.transform = 'scale(0.8) rotate(0deg)';
      icon.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      iconObserver.observe(icon);
    });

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
            <span>Advanced System Solutions</span>
          </nav>
        </div>
      </section>

      {/* Hero Section */}
      <section className="service-hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <h1>Advanced System Solutions</h1>
          <p>As you scale digital care and optimize your fleet, we deliver the insight and systems that make healthcare faster, smarter, and more connected.</p>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="quick-nav">
        <div className="container">
          <div className="quick-nav-links">
            <a href="#overview" className="quick-nav-link">Overview</a>
            <a href="#transformation" className="quick-nav-link">System Transformation</a>
            <a href="#tools" className="quick-nav-link">Transformational Tools</a>
            <a href="#lifecycle-management" className="quick-nav-link">Lifecycle Management</a>
            <a href="#compliance" className="quick-nav-link">Compliance & Oversight</a>
            <a href="#specialized-support" className="quick-nav-link">Specialized Support</a>
            <a href="#workforce-training" className="quick-nav-link">Workforce Training</a>
            <a href="#sustainable-solutions" className="quick-nav-link">Sustainable Solutions</a>
          </div>
        </div>
      </section>

      {/* What Is Advanced System Solutions */}
      <section id="overview" className="what-is-section">
        <div className="container">
          <h2>What Is Advanced System Solutions?</h2>
          <div className="what-is-content">
            <p>Advanced System Solutions represent the cutting-edge digital transformation tools and intelligent systems that enable healthcare organizations to scale efficiently, optimize operations, and deliver precision care across national programs.</p>
            
            <p>Our advanced services bring strategy to execution, combining predictive fleet operations, digital health platforms, and nation-scale deployment planning to move healthcare systems from short-term projects to long-term transformation.</p>
          </div>
          
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Digital Platforms Deployed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1000+</span>
              <span className="stat-label">Fleet Assets Managed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500K+</span>
              <span className="stat-label">Digital Health Records</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">99.9%</span>
              <span className="stat-label">System Uptime</span>
            </div>
          </div>

          <div className="why-matters">
            <h3>Why Advanced System Solutions Matter</h3>
            <p>As Africa&apos;s health needs grow, so must the systems that serve them. But growth without integration risks fragmentation. That&apos;s why future-ready infrastructure must go beyond hardware — it must be intelligent, connected, and built to adapt. Our advanced solutions help governments align funding, technology, and logistics for sustainable transformation.</p>
          </div>
        </div>
      </section>

      {/* Transforming Systems */}
      <section id="transformation" className="transformation-section">
        <div className="container">
          <h2>Transforming Systems for Scale, Equity, and Digital Precision</h2>
          <p className="subtitle">Building intelligent, connected infrastructure that adapts to Africa&apos;s growing health needs</p>
          
          <div className="transformation-content">
            <div className="transformation-text">
              <p>As Africa&apos;s health needs grow, so must the systems that serve them. But growth without integration risks fragmentation. That&apos;s why future-ready infrastructure must go beyond hardware — it must be <span className="highlight">intelligent, connected, and built to adapt</span>.</p>
              
              <p>Our advanced services bring strategy to execution. Whether it&apos;s predictive fleet operations, digital health platforms, or nation-scale deployment planning, Pacem supports the full lifecycle of modern care.</p>
              
              <p>We help governments align funding, technology, and logistics — moving from short-term projects to long-term transformation. Our integrated approach ensures that every digital investment works together to create resilient, scalable healthcare systems.</p>
              
              <p>From AI-powered diagnostics to real-time fleet management, our solutions are designed for African realities while leveraging global best practices.</p>
            </div>
            
            <div className="transformation-image">
              <img src="/hero-background.avif" alt="Advanced healthcare technology systems" />
            </div>
          </div>
        </div>
      </section>

      {/* Transformational Tools */}
      <section id="tools" className="tools-section">
        <div className="container">
          <h2>Transformational Tools for Tomorrow&apos;s Health Systems</h2>
          <p className="subtitle">Our Advanced Solutions integrate digital platforms, mobile diagnostics, and fleet management to scale smarter, more responsive care across national programs.</p>
          
          <div className="tools-grid">
            <div className="tool-card">
              <div className="tool-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Digital Health Platforms</h3>
              <p>Interoperable tools like EHRs and immunization registries built for African realities. Our platforms integrate seamlessly with existing systems while providing the scalability needed for national programs.</p>
            </div>
            
            <div className="tool-card">
              <div className="tool-icon">
                <i className="fas fa-truck"></i>
              </div>
              <h3>Fleet Operations</h3>
              <p>Real-time managed transportation of goods, patients, and personnel — powered by logistics tech. Our fleet management systems optimize routes, reduce costs, and ensure reliable service delivery.</p>
            </div>
            
            <div className="tool-card">
              <div className="tool-icon">
                <i className="fas fa-microscope"></i>
              </div>
              <h3>Mobile Diagnostics</h3>
              <p>Portable diagnostic units that extend specialized care into hard-to-reach communities. Our mobile solutions bring laboratory-quality testing directly to patients who need it most.</p>
            </div>
            
            <div className="tool-card">
              <div className="tool-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h3>Health Intelligence</h3>
              <p>Centralized data dashboards that turn field activity into actionable insights. Our analytics platforms provide real-time visibility into health system performance and outcomes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="detailed-sections">
        {/* Pacem Lifecycle Management Services */}
        <section id="lifecycle-management" className="detailed-section">
          <div className="container">
            <div className="detailed-content">
              <div className="detailed-text">
                <h2>Pacem Lifecycle Management Services</h2>
                <p className="section-subtitle">Protect your health investments. Maximize uptime. Optimize long-term value.</p>
                
                <p>Pacem Health provides a complete lifecycle support system that helps governments, clinics, and NGOs manage the total cost of ownership for medical infrastructure — from procurement through decommissioning.</p>
                
                <p>Our approach goes beyond basic servicing: we combine <span className="highlight">predictive analytics, asset tracking, localized parts delivery, and smart maintenance planning</span> to ensure every investment performs at its peak.</p>
                
                <p>We help clients avoid downtime, extend asset lifespan, and align equipment management with patient outcomes and national health goals. Whether you&apos;re managing 10 beds or 10,000 devices, we provide visibility, control, and continuity across the full lifecycle.</p>
                
                <div className="product-list">
                  <div className="product-item">
                    <h4 className="trademark">Pacem Asset360™</h4>
                    <p>A centralized digital platform that tracks location, usage, service history, and risk status across your entire health facility equipment fleet.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">SecureMed™ CyberShield</h4>
                    <p>Comprehensive cybersecurity protection for medical devices and health information systems.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">Predict+ Service Engine™</h4>
                    <p>AI-powered predictive maintenance that prevents equipment failures before they occur.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">LocalParts Network</h4>
                    <p>Distributed spare parts inventory system ensuring rapid replacement and minimal downtime.</p>
                  </div>
                </div>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Lifecycle management dashboard" />
              </div>
            </div>
          </div>
        </section>

        {/* Healthcare Compliance & Oversight Services */}
        <section id="compliance" className="detailed-section">
          <div className="container">
            <div className="detailed-content reverse">
              <div className="detailed-text">
                <h2>Healthcare Compliance & Oversight Services</h2>
                <p className="section-subtitle">Donor, clinical, and regulatory assurance built into every engagement</p>
                
                <p>We help clients meet the growing demands of healthcare regulation, donor transparency, and clinical protocol compliance. Our services include export/import regulatory advisory, clinical SOP audits, donation acceptance reviews, and documentation alignment.</p>
                
                <p>Whether you&apos;re installing donated units or scaling procurement programs, we safeguard your integrity and operational readiness. Our compliance framework covers <span className="highlight">WHO, USAID, AfDB, and national health authorities</span> requirements.</p>
                
                <p>Our comprehensive approach ensures that every aspect of your healthcare operations meets international standards while maintaining local relevance and sustainability.</p>
                
                <p>Key services include:<br />
                • Export/import regulatory advisory and documentation<br />
                • Clinical SOP audits and protocol compliance<br />
                • Donation acceptance reviews and vetting<br />
                • Documentation alignment for international donors<br />
                • Regulatory compliance monitoring and reporting<br />
                • Quality assurance and certification support</p>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Compliance and oversight systems" />
              </div>
            </div>
          </div>
        </section>

        {/* Specialized Health Systems Support */}
        <section id="specialized-support" className="detailed-section">
          <div className="container">
            <div className="detailed-content">
              <div className="detailed-text">
                <h2>Specialized Health Systems Support</h2>
                <p className="section-subtitle">Deploy expert teams where strategic capacity is needed most</p>
                
                <p>Pacem Health provides flexible deployment of healthcare specialists — from biomedical engineers and compliance auditors to digital systems advisors and clinical infrastructure consultants.</p>
                
                <p>Whether during a new build, digital transition, or scale-up, we embed <span className="highlight">short-term or long-term expertise to reduce risk, build local capacity, and accelerate performance</span>. Every engagement is shaped around national strategies and global best practices.</p>
                
                <p>Our specialized support includes comprehensive field services program — pairing trained biomedical engineers, diagnostic specialists, and field technicians with rapid-response logistics and tech-enabled monitoring.</p>
                
                <div className="product-list">
                  <div className="product-item">
                    <h4 className="trademark">Pacem FieldPro™</h4>
                    <p>A network of certified biomedical engineers and tech specialists available for on-site repairs, installations, and service audits across Africa.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">Pacem RefreshNow™</h4>
                    <p>Rapid equipment refresh and upgrade services to keep your systems current and efficient.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">Connect+™ Monitoring</h4>
                    <p>Real-time remote monitoring and diagnostics for proactive system management.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">RapidRepair™</h4>
                    <p>Emergency repair services with guaranteed response times and certified technicians.</p>
                  </div>
                </div>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Specialized support team" />
              </div>
            </div>
          </div>
        </section>

        {/* Workforce Training & Capacity Development */}
        <section id="workforce-training" className="detailed-section">
          <div className="container">
            <div className="detailed-content reverse">
              <div className="detailed-text">
                <h2>Pacem Workforce Training & Capacity Development</h2>
                <p className="section-subtitle">Hands-on. Digital-ready. Designed for Africa&apos;s frontline health systems.</p>
                
                <p>Pacem Health builds workforce capacity by combining immersive simulation, blended learning, and real-world mentorship for nurses, midwives, techs, and administrators.</p>
                
                <p>Whether supporting a rural maternal ward or national diagnostic lab rollout, our training ensures your staff can operate confidently, independently, and sustainably. We offer <span className="highlight">mobile training labs, virtual modules, and custom curricula</span> aligned with national policies and WHO service delivery guidelines.</p>
                
                <p>We don&apos;t just deliver tools — we help build the teams that can use them to save lives. Our comprehensive training approach ensures long-term sustainability and local capacity building.</p>
                
                <div className="product-list">
                  <div className="product-item">
                    <h4 className="trademark">Pacem Learn™</h4>
                    <p>A blended training platform with instructor-led, virtual, and self-paced modules covering maternal care, diagnostics, facility operations, and digital health usage.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">Pacem DocBase™</h4>
                    <p>Comprehensive documentation and knowledge management system for healthcare procedures and protocols.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">SkillBridge™</h4>
                    <p>Skills assessment and certification platform that tracks competency development and professional growth.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">TechUp Training™</h4>
                    <p>Technical training programs for biomedical equipment operation, maintenance, and troubleshooting.</p>
                  </div>
                </div>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Training and capacity development" />
              </div>
            </div>
          </div>
        </section>

        {/* Sustainable Solutions Program */}
        <section id="sustainable-solutions" className="detailed-section">
          <div className="container">
            <div className="detailed-content">
              <div className="detailed-text">
                <h2>Pacem Sustainable Solutions Program</h2>
                <p className="section-subtitle">Long-term health impact starts with durable systems and smart reinvestment.</p>
                
                <p>Pacem Health embeds sustainability into every delivery — not just through eco-conscious design, but through smart asset reuse, cost-efficient maintenance, and materials lifecycle planning.</p>
                
                <p>Our Sustainable Solutions Program helps governments, hospitals, and NGOs extend the life and value of their infrastructure while staying clinically relevant. We support <span className="highlight">refurb-ready strategies, renewable-powered installations, donation vetting, and equipment recommissioning</span> that meets WHO and local safety standards.</p>
                
                <p>By making sustainability operational, we protect health investments and improve care continuity — especially in resource-constrained regions.</p>
                
                <div className="product-list">
                  <div className="product-item">
                    <h4 className="trademark">Pacem Renew™</h4>
                    <p>Certified, fully serviced refurbished equipment solutions tailored to budget-constrained hospitals — ensuring quality, safety, and service support.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">PacemProtect™</h4>
                    <p>Environmental protection and sustainability monitoring for healthcare facilities and equipment.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">FlexServ™</h4>
                    <p>Flexible service agreements that adapt to changing needs and budget constraints while maintaining quality standards.</p>
                  </div>
                  <div className="product-item">
                    <h4 className="trademark">Asset Re-Life Advisory</h4>
                    <p>Strategic consulting for extending equipment lifecycles and maximizing return on healthcare investments.</p>
                  </div>
                </div>
                
                <div className="comparison-table">
                  <h3>Why It Matters in Africa</h3>
                  <div className="comparison-grid">
                    <div className="comparison-column">
                      <h4>Global Practice</h4>
                      <div className="comparison-item">
                        <span className="comparison-label">Refurbished machines</span>
                        <span className="comparison-value">Basic refurbishment</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Material cleaning protocols</span>
                        <span className="comparison-value">Standard protocols</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Flexible service agreements</span>
                        <span className="comparison-value">Standard contracts</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Donation lifecycle support</span>
                        <span className="comparison-value">Basic acceptance</span>
                      </div>
                    </div>
                    <div className="comparison-column">
                      <h4>Pacem&apos;s Local Focus</h4>
                      <div className="comparison-item">
                        <span className="comparison-label">Certified re-use</span>
                        <span className="comparison-value">Traceable history, tech checks</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Climate compatibility</span>
                        <span className="comparison-value">Environment-specific disinfectant compatibility</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Predictable cost plans</span>
                        <span className="comparison-value">For ministries & NGO operations</span>
                      </div>
                      <div className="comparison-item">
                        <span className="comparison-label">Asset restoration</span>
                        <span className="comparison-value">Vetting and restoring gifted assets to safe, clinical use</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="detailed-image">
                <img src="/hero-background.avif" alt="Sustainable healthcare solutions" />
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Transform Your Health System?</h2>
          <p>Let&apos;s discuss how our Advanced System Solutions can help you scale digital care, optimize operations, and deliver precision healthcare across your programs.</p>
          
          <div className="cta-buttons">
            <Link href="/contact" className="cta-primary">
              <span>Schedule a Consultation</span>
              <i className="fas fa-calendar"></i>
            </Link>
            <Link href="/services/core-health" className="cta-secondary">
              <span>Explore Core Solutions</span>
              <i className="fas fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        /* Advanced System Solutions Page Styles */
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
          gap: 24px;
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
          font-size: 0.9rem;
          white-space: nowrap;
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

        .transformation-section {
          padding: 80px 0;
          background: #f8fafc;
        }

        .transformation-section h2 {
          font-size: 2.5rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 20px;
          color: #1f2937;
        }

        .transformation-section .subtitle {
          font-size: 1.2rem;
          text-align: center;
          color: #8b5cf6;
          font-weight: 500;
          margin-bottom: 40px;
        }

        .transformation-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .transformation-text p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #374151;
          margin-bottom: 20px;
        }

        .transformation-text .highlight {
          background: #fef3c7;
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 500;
        }

        .transformation-image {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .transformation-image img {
          width: 100%;
          height: auto;
          display: block;
        }

        .tools-section {
          padding: 80px 0;
          background: white;
        }

        .tools-section h2 {
          font-size: 2.5rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 20px;
          color: #1f2937;
        }

        .tools-section .subtitle {
          font-size: 1.2rem;
          text-align: center;
          color: #6b7280;
          max-width: 700px;
          margin: 0 auto 60px;
          line-height: 1.6;
        }

        .tools-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 32px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .tool-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 32px;
          transition: all 0.3s ease;
          position: relative;
        }

        .tool-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(139, 92, 246, 0.1);
          border-color: #8b5cf6;
        }

        .tool-icon {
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

        .tool-card h3 {
          font-size: 1.4rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 12px;
        }

        .tool-card p {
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

        .detailed-text .trademark {
          color: #8b5cf6;
          font-weight: 600;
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

        .product-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin: 24px 0;
        }

        .product-item {
          background: #f8fafc;
          padding: 16px;
          border-radius: 8px;
          border-left: 3px solid #8b5cf6;
        }

        .product-item h4 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 8px;
        }

        .product-item p {
          font-size: 0.95rem;
          color: #6b7280;
          margin: 0;
          line-height: 1.5;
        }

        .comparison-table {
          background: white;
          border-radius: 12px;
          padding: 32px;
          margin: 40px 0;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        .comparison-table h3 {
          font-size: 1.8rem;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 24px;
          text-align: center;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }

        .comparison-column h4 {
          font-size: 1.2rem;
          font-weight: 600;
          color: #8b5cf6;
          margin-bottom: 16px;
          text-align: center;
        }

        .comparison-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px solid #f3f4f6;
        }

        .comparison-item:last-child {
          border-bottom: none;
        }

        .comparison-label {
          font-weight: 500;
          color: #374151;
        }

        .comparison-value {
          color: #6b7280;
          text-align: right;
          flex: 1;
          margin-left: 16px;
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
            gap: 12px;
            justify-content: flex-start;
            overflow-x: auto;
            padding: 0 20px;
          }

          .quick-nav-link {
            font-size: 0.85rem;
            padding: 6px 12px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 30px;
          }

          .transformation-content,
          .detailed-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .tools-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .tool-card {
            padding: 24px;
          }

          .product-list {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .comparison-grid {
            grid-template-columns: 1fr;
            gap: 24px;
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
