import Link from 'next/link';
import SolutionCard from '../components/SolutionCard';
import NewsCard from '../components/NewsCard';
import MetricCard from '../components/MetricCard';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Powering Africa&apos;s Health Future — Backed by Global Innovation</h1>
            
            <div className="hero-text">
              <p>At Pacem Health, we partner with ministries, funders, and frontline communities to build resilient health systems.</p>
              
              <p>From rural clinics to national digital platforms, we deliver the critical elements that strengthen healthcare from the ground up.</p>
              
              <p>With every export and deployment, we advance a future where equitable care isn&apos;t a hope — it&apos;s a reality.</p>
            </div>
            
            <Link href="#about" className="cta-button primary">Explore Our Impact</Link>
          </div>
        </div>
      </section>

      {/* Health Solutions Section */}
      <section className="health-solutions">
        <div className="container">
          <div className="section-header">
            <h2>Explore Our Health Solutions</h2>
            <p>From essential equipment to cutting-edge digital care, Pacem Health delivers what healthcare systems need to thrive — across Africa and beyond.</p>
          </div>

          <div className="solutions-grid">
            <SolutionCard icon="fas fa-hospital" title="Clinic & Hospital Equipment" />
            <SolutionCard icon="fas fa-pills" title="Pharmaceutical Supply" />
            <SolutionCard icon="fas fa-stethoscope" title="Medical-Surgical" />
            <SolutionCard icon="fas fa-baby" title="Maternal & Infant Care" />
            <SolutionCard icon="fas fa-laptop-medical" title="Telehealth & Diagnostics" />
            <SolutionCard icon="fas fa-cogs" title="Parts & Accessories" />
            <SolutionCard icon="fas fa-flask" title="Lab & Testing Solutions" />
            <SolutionCard icon="fas fa-globe" title="Digital Health Platforms" />
            <SolutionCard icon="fas fa-ambulance" title="Emergency & Mobile Units" />
            <SolutionCard icon="fas fa-graduation-cap" title="Training & Workforce Kits" />
          </div>
        </div>
      </section>

      {/* What's New Section */}
      <section className="whats-new">
        <div className="container">
          <div className="section-header">
            <h2>What&apos;s New at Pacem Health</h2>
          </div>

          <div className="news-grid">
            <NewsCard 
              icon="fas fa-clinic-medical" 
              title="Redefining Access: How Pacem Is Delivering Rural Clinics Across Africa" 
              description="From mobile health pods to regionally equipped centers, we&apos;re transforming reach into reality."
            />
            <NewsCard 
              icon="fas fa-robot" 
              title="AI for Good: Building Digital Health Infrastructure That Works for All" 
              description="We&apos;re combining data, diagnostics, and remote care to power equitable health systems."
            />
            <NewsCard 
              icon="fas fa-users" 
              title="Training the Future: Empowering Africa's Health Workforce at Scale" 
              description="Skills labs, digital curricula, and global training partnerships are shaping a healthier tomorrow."
            />
            <NewsCard 
              icon="fas fa-shipping-fast" 
              title="Sustainable Supply: Reinventing Medical Logistics from Port to Clinic" 
              description="Learn how our integrated supply chains are built for resilience, reliability, and reach."
            />
          </div>

          <div className="section-cta">
            <Link href="#insights" className="cta-button secondary">More insights from Pacem Health</Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="section-header">
            <h2>Delivering Health Access at Scale — With Precision, Purpose, and Partnership</h2>
          </div>

          <div className="about-content">
            <p>At Pacem Health, we&apos;re reimagining what&apos;s possible for underserved health systems.</p>
            
            <p>Our comprehensive approach spans exports, facility development, logistics, and digital care — bringing together every element needed to strengthen healthcare from the ground up.</p>
            
            <p>Whether it&apos;s a rural clinic in Liberia or a telehealth pilot in the U.S., we design, deliver, and equip systems that work. Because access isn&apos;t a privilege — it&apos;s our priority.</p>
          </div>

          <div className="section-cta">
            <Link href="#about" className="cta-button primary">About Us</Link>
          </div>
        </div>
      </section>

      {/* Impact Snapshot */}
      <section className="impact-snapshot">
        <div className="container">
          <div className="section-header">
            <h2>Pacem Health: Impact Snapshot</h2>
          </div>

          <div className="metrics-grid">
            <MetricCard 
              number="$2.5M+" 
              description="Invested in globally sourced medical supplies" 
            />
            <MetricCard 
              number="5+" 
              description="African countries on track to serve through regional pilots and partnerships" 
            />
            <MetricCard 
              number="75,000" 
              description="patients enabled with care access through export and health system support" 
            />
            <MetricCard 
              number="120+" 
              description="clinics set to benefit from training, diagnostics, and digital infrastructure" 
            />
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="careers-section">
        <div className="container">
          <div className="careers-content">
            <div className="careers-text">
              <div className="section-label">For Careers</div>
              <h2>Join the Mission. Build Systems That Save Lives.</h2>
              <p>Whether you&apos;re a supply chain expert, health tech innovator, or field operations leader — there&apos;s a place for you at Pacem Health.</p>
              <p>Help us scale access, drive innovation, and strengthen care delivery where it&apos;s needed most.</p>
            </div>
            <div className="careers-image">
              <i className="fas fa-users-cog"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Investors Section */}
      <section className="investors-section">
        <div className="container">
          <div className="investors-content">
            <div className="investors-image">
              <i className="fas fa-chart-line"></i>
            </div>
            <div className="investors-text">
              <div className="section-label">Investors</div>
              <h2>Partner with Us to Build Africa&apos;s Health Future.</h2>
              <p>Pacem Health is unlocking high-growth opportunities at the intersection of healthcare, infrastructure, and technology.</p>
              <p>Our expanding export partnerships, facility projects, and digital care initiatives are built for long-term impact and measurable returns.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Statement */}
      <section className="closing-statement">
        <div className="container">
          <div className="closing-content">
            <div className="closing-image">
              <i className="fas fa-heartbeat"></i>
            </div>
            <div className="closing-text">
              <div className="section-label">Closing Statement (Innovation Highlight)</div>
              <h2>We Build with Precision. We Scale with Purpose.</h2>
              <p>As a global health partner, Pacem Health delivers innovation with intent — blending medical precision, logistics expertise, and people-first design to strengthen healthcare systems.</p>
              <p>From cross-border supply chains to community-centered clinics, our mission is clear: bring care where it&apos;s needed most, and build what lasts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Connected With Pacem Health</h2>
            <p>Be the first to hear about new initiatives, country launches, innovations, and partnership opportunities across Africa and beyond.</p>
            <Link href="#signup" className="cta-button primary">Sign up for updates</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
