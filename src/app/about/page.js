'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function About() {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroStatsRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Animate counter function
  const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    };
    
    updateCounter();
  };

  useEffect(() => {
    setIsLoaded(true);

    // Intersection Observer for statistics animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach((stat) => {
              const target = parseInt(stat.getAttribute('data-target'));
              animateCounter(stat, target);
            });
            setHasAnimated(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    if (heroStatsRef.current) {
      observer.observe(heroStatsRef.current);
    }

    // Scroll effects
    let lastScrollTop = 0;
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      lastScrollTop = scrollTop;
    };

    window.addEventListener('scroll', handleScroll);

    // Loading animation trigger
    const timer = setTimeout(() => {
      const heroElements = document.querySelectorAll('.hero-title, .hero-description');
      heroElements.forEach((el, index) => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        el.style.transitionDelay = `${index * 0.2}s`;
      });
    }, 100);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, [hasAnimated]);

  return (
    <>
      <style jsx global>{`
        /* About Us Page Styles */
        .hero-section {
          background: linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%);
          color: white;
          padding: 120px 0 80px;
          margin-top: 70px;
        }

        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .hero-description {
          font-size: 1.25rem;
          margin-bottom: 3rem;
          opacity: 0.9;
          line-height: 1.6;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .hero-stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
          animation: countUp 0.6s ease-out;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #FFA500;
        }

        .stat-label {
          font-size: 0.9rem;
          opacity: 0.8;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .hero-visual {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .hero-icon {
          width: 120px;
          height: 120px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
          backdrop-filter: blur(10px);
        }

        .hero-icon i {
          font-size: 3rem;
          color: #FFA500;
        }

        .hero-tagline h3 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .hero-tagline p {
          opacity: 0.8;
        }

        /* About Sections */
        .about-sections {
          padding: 80px 0;
          background: #f8f9fa;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #333;
          margin-bottom: 1rem;
        }

        .section-header p {
          font-size: 1.1rem;
          color: #666;
          max-width: 600px;
          margin: 0 auto;
        }

        .sections-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .section-card {
          background: white;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          border: 1px solid #e0e0e0;
          opacity: 0;
          transform: translateY(30px);
        }

        .section-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .card-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #8B5CF6, #EC4899);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .card-icon i {
          font-size: 1.5rem;
          color: white;
        }

        .card-content h3 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #333;
          margin-bottom: 1rem;
        }

        .card-content p {
          color: #666;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .card-features {
          list-style: none;
          margin-bottom: 2rem;
          padding: 0;
        }

        .card-features li {
          display: flex;
          align-items: center;
          margin-bottom: 0.5rem;
          color: #666;
        }

        .card-features i {
          color: #10B981;
          margin-right: 0.5rem;
          font-size: 0.8rem;
        }

        .section-cta {
          display: inline-flex;
          align-items: center;
          background: #FFA500;
          color: white;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .section-cta:hover {
          background: #e69500;
          transform: translateX(5px);
        }

        .section-cta i {
          margin-left: 0.5rem;
          transition: transform 0.3s ease;
        }

        .section-cta:hover i {
          transform: translateX(3px);
        }

        /* CEO Quote Section */
        .ceo-quote-section {
          padding: 80px 0;
          background: #2D3748;
          color: white;
        }

        .quote-content {
          display: grid;
          grid-template-columns: 3fr 1fr;
          gap: 3rem;
          align-items: center;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .quote-text blockquote {
          font-size: 1.5rem;
          line-height: 1.6;
          font-style: italic;
          margin-bottom: 2rem;
          position: relative;
        }

        .quote-text blockquote::before {
          content: '"';
          font-size: 4rem;
          color: #8B5CF6;
          position: absolute;
          top: -20px;
          left: -30px;
          font-family: serif;
        }

        .author-info h4 {
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: #FFA500;
        }

        .author-info p {
          color: #CBD5E0;
        }

        .quote-visual {
          display: flex;
          justify-content: center;
        }

        .quote-icon {
          width: 100px;
          height: 100px;
          background: rgba(139, 92, 246, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .quote-icon i {
          font-size: 2.5rem;
          color: #8B5CF6;
        }

        /* Mission Section */
        .mission-section {
          padding: 80px 0;
          background: white;
        }

        .mission-content {
          text-align: center;
          max-width: 800px;
          margin: 0 auto;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .mission-content h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #333;
          margin-bottom: 2rem;
        }

        .mission-statement {
          font-size: 1.25rem;
          color: #666;
          line-height: 1.6;
          margin-bottom: 3rem;
        }

        .cta-primary {
          display: inline-flex;
          align-items: center;
          background: #FFA500;
          color: white;
          text-decoration: none;
          padding: 16px 32px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }

        .cta-primary:hover {
          background: #e69500;
          transform: translateY(-2px);
        }

        .cta-primary i {
          margin-left: 0.5rem;
        }

        @keyframes countUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }
          
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          
          .sections-grid {
            grid-template-columns: 1fr;
          }
          
          .quote-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          
          .quote-text blockquote {
            font-size: 1.2rem;
          }
          
          .mission-content h2 {
            font-size: 2rem;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .hero-stats {
            grid-template-columns: 1fr;
          }
          
          .section-header h2 {
            font-size: 2rem;
          }
        }

        /* Animate elements on scroll */
        .animate-on-scroll {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-container">
            <div className="hero-content">
              <h1 className="hero-title">Enabling the Human Side of Healthcare</h1>
              <p className="hero-description">
                At Pacem Health, we&apos;re dedicated to improving lives through innovation. We&apos;re partnering with healthcare providers to deliver precision care that&apos;s more efficient, more effective, and more personal. Together, we&apos;re making healthcare more human.
              </p>
              <div className="hero-stats" ref={heroStatsRef}>
                <div className="stat-item">
                  <div className="stat-number" data-target="2500000">0</div>
                  <div className="stat-label">Lives Impacted</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number" data-target="5">0</div>
                  <div className="stat-label">Countries Served</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number" data-target="120">0</div>
                  <div className="stat-label">Healthcare Facilities</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number" data-target="15">0</div>
                  <div className="stat-label">Years of Innovation</div>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-icon">
                <i className="fas fa-heartbeat"></i>
              </div>
              <div className="hero-tagline">
                <h3>Healthcare Innovation</h3>
                <p>Empowering communities through technology and compassion</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Sections Navigation */}
        <section className="about-sections">
          <div className="container">
            <div className="section-header">
              <h2>Discover Pacem Health</h2>
              <p>Explore our story, mission, and commitment to transforming healthcare across Africa and beyond.</p>
            </div>
            
            <div className="sections-grid">
              {/* About Pacem */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-building"></i>
                </div>
                <div className="card-content">
                  <h3>About Pacem</h3>
                  <p>Learn about our company story, mission, values, and the vision that drives our commitment to healthcare transformation.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Company history and milestones</li>
                    <li><i className="fas fa-check"></i> Mission, vision, and core values</li>
                    <li><i className="fas fa-check"></i> Leadership team and expertise</li>
                    <li><i className="fas fa-check"></i> Global impact and achievements</li>
                  </ul>
                </div>
                <Link href="/about-pacem" className="section-cta">
                  Learn Our Story <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* Careers */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="card-content">
                  <h3>Careers</h3>
                  <p>Join our diverse team of innovators, problem-solvers, and healthcare pioneers building the future of healthcare.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Open positions and opportunities</li>
                    <li><i className="fas fa-check"></i> Company culture and benefits</li>
                    <li><i className="fas fa-check"></i> Professional development programs</li>
                    <li><i className="fas fa-check"></i> Diversity and inclusion initiatives</li>
                  </ul>
                </div>
                <Link href="/careers" className="section-cta">
                  Explore Opportunities <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* Foundation */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-hands-helping"></i>
                </div>
                <div className="card-content">
                  <h3>Foundation</h3>
                  <p>Discover our philanthropic initiatives and community programs that extend healthcare access to underserved populations.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Community health programs</li>
                    <li><i className="fas fa-check"></i> Educational scholarships</li>
                    <li><i className="fas fa-check"></i> Healthcare infrastructure projects</li>
                    <li><i className="fas fa-check"></i> Partnership initiatives</li>
                  </ul>
                </div>
                <Link href="/foundation" className="section-cta">
                  View Our Impact <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* Sustainability */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-leaf"></i>
                </div>
                <div className="card-content">
                  <h3>Sustainability</h3>
                  <p>Learn about our commitment to environmental stewardship, social responsibility, and sustainable healthcare practices.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Environmental initiatives</li>
                    <li><i className="fas fa-check"></i> Sustainable product design</li>
                    <li><i className="fas fa-check"></i> Carbon footprint reduction</li>
                    <li><i className="fas fa-check"></i> Circular economy practices</li>
                  </ul>
                </div>
                <Link href="/sustainability" className="section-cta">
                  Our Commitment <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* Community Engagement */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-heart"></i>
                </div>
                <div className="card-content">
                  <h3>Community Engagement</h3>
                  <p>Explore our partnerships, outreach programs, and collaborative efforts to strengthen healthcare communities.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Community partnerships</li>
                    <li><i className="fas fa-check"></i> Healthcare education programs</li>
                    <li><i className="fas fa-check"></i> Local capacity building</li>
                    <li><i className="fas fa-check"></i> Volunteer initiatives</li>
                  </ul>
                </div>
                <Link href="/community-engagement" className="section-cta">
                  Get Involved <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* News & Insights */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-newspaper"></i>
                </div>
                <div className="card-content">
                  <h3>News & Insights</h3>
                  <p>Stay updated with our latest news, research findings, thought leadership, and industry insights.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Company news and updates</li>
                    <li><i className="fas fa-check"></i> Research publications</li>
                    <li><i className="fas fa-check"></i> Industry thought leadership</li>
                    <li><i className="fas fa-check"></i> Press releases and media</li>
                  </ul>
                </div>
                <Link href="/news" className="section-cta">
                  Read Latest News <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* Supplier */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-handshake"></i>
                </div>
                <div className="card-content">
                  <h3>Supplier</h3>
                  <p>Information for current and prospective suppliers, including partnership opportunities and requirements.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Supplier requirements</li>
                    <li><i className="fas fa-check"></i> Partnership opportunities</li>
                    <li><i className="fas fa-check"></i> Quality standards</li>
                    <li><i className="fas fa-check"></i> Application process</li>
                  </ul>
                </div>
                <Link href="/suppliers" className="section-cta">
                  Partner With Us <i className="fas fa-arrow-right"></i>
                </Link>
              </div>

              {/* Contact */}
              <div className="section-card animate-on-scroll">
                <div className="card-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="card-content">
                  <h3>Contact</h3>
                  <p>Get in touch with our team for inquiries, support, partnerships, or any questions about our services.</p>
                  <ul className="card-features">
                    <li><i className="fas fa-check"></i> Contact information</li>
                    <li><i className="fas fa-check"></i> Office locations</li>
                    <li><i className="fas fa-check"></i> Support channels</li>
                    <li><i className="fas fa-check"></i> Business inquiries</li>
                  </ul>
                </div>
                <Link href="/contact" className="section-cta">
                  Contact Us <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
        
        {/* CEO Quote Section */}
        <section className="ceo-quote-section">
          <div className="container">
            <div className="quote-content animate-on-scroll">
              <div className="quote-text">
                <blockquote>
                  &quot;Healthcare transformation doesn&apos;t start with products — it starts with purpose. At Pacem Health, we&apos;re not just filling gaps. We&apos;re equipping nations to stand stronger. From digital infrastructure to skilled frontline teams, we engineer systems that serve people, perform under pressure, and grow with their communities. That&apos;s the future we&apos;re building.&quot;
                </blockquote>
                <div className="quote-attribution">
                  <div className="author-info">
                    <h4>David Seyakor</h4>
                    <p>President & CEO, Pacem Health Inc.</p>
                  </div>
                </div>
              </div>
              <div className="quote-visual">
                <div className="quote-icon">
                  <i className="fas fa-quote-right"></i>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="mission-section">
          <div className="container">
            <div className="mission-content animate-on-scroll">
              <h2>Driving Equity, Innovation, and Culture in Healthcare</h2>
              <p className="mission-statement">
                To deliver innovative health solutions that strengthen infrastructure, empower frontline systems, and ensure every community in Africa can access quality, sustainable care.
              </p>
              <div className="mission-cta">
                <Link href="/about-pacem" className="cta-primary">
                  See What&apos;s Changing <i className="fas fa-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
