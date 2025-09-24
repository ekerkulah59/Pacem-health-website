import Link from 'next/link';

export default function News() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">News & Insights</h1>
            <div className="hero-text">
              <p>Stay updated with our latest news, research findings, thought leadership, and industry insights driving healthcare transformation across Africa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Stories */}
      <section className="featured-stories">
        <div className="container">
          <div className="section-header">
            <h2>Featured Stories</h2>
            <p>Highlighting our most impactful work and breakthrough innovations</p>
          </div>
          
          <div className="featured-grid">
            <div className="featured-story-main">
              <div className="story-image">
                <i className="fas fa-clinic-medical"></i>
              </div>
              <div className="story-content">
                <span className="story-category">Innovation Spotlight</span>
                <h3>Revolutionizing Rural Healthcare: AI-Powered Diagnostics Reach Remote Ghana Communities</h3>
                <p>Our groundbreaking AI diagnostic platform has successfully identified over 2,000 cases of malaria, tuberculosis, and other diseases in communities previously without access to reliable diagnostic services. This technology breakthrough represents a paradigm shift in how healthcare is delivered to Africa&apos;s most underserved populations.</p>
                <div className="story-meta">
                  <span className="story-date">December 15, 2024</span>
                  <span className="story-read-time">8 min read</span>
                </div>
                <Link href="/news/ai-diagnostics-ghana" className="story-link">Read Full Story</Link>
              </div>
            </div>
            
            <div className="featured-stories-sidebar">
              <div className="sidebar-story">
                <span className="story-category">Partnership News</span>
                <h4>Pacem Health Partners with WHO on Continental Health Initiative</h4>
                <p>New collaboration aims to strengthen health systems across 15 African countries through innovative supply chain solutions.</p>
                <span className="story-date">December 12, 2024</span>
              </div>
              
              <div className="sidebar-story">
                <span className="story-category">Research Publication</span>
                <h4>Study Shows 40% Improvement in Maternal Outcomes with Community Health Programs</h4>
                <p>Peer-reviewed research published in The Lancet Global Health validates our community-centered approach.</p>
                <span className="story-date">December 8, 2024</span>
              </div>
              
              <div className="sidebar-story">
                <span className="story-category">Awards & Recognition</span>
                <h4>CEO David Seyakor Named to TIME&apos;s Health Innovation Leaders</h4>
                <p>Recognition highlights leadership in bringing sustainable healthcare solutions to underserved communities.</p>
                <span className="story-date">December 5, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Categories */}
      <section className="news-categories">
        <div className="container">
          <div className="section-header">
            <h2>Latest News by Category</h2>
            <p>Explore our comprehensive coverage of healthcare innovation and impact</p>
          </div>
          
          <div className="categories-tabs">
            <button className="tab-button active" data-category="all">All News</button>
            <button className="tab-button" data-category="innovation">Innovation</button>
            <button className="tab-button" data-category="partnerships">Partnerships</button>
            <button className="tab-button" data-category="research">Research</button>
            <button className="tab-button" data-category="impact">Community Impact</button>
            <button className="tab-button" data-category="company">Company News</button>
          </div>
          
          <div className="news-grid">
            {/* Innovation News */}
            <article className="news-card" data-category="innovation">
              <div className="card-header">
                <span className="news-category">Innovation</span>
                <span className="news-date">December 10, 2024</span>
              </div>
              <h3>Solar-Powered Medical Refrigeration Units Transform Vaccine Storage in Rural Kenya</h3>
              <p>Our innovative cold chain solution has successfully maintained vaccine efficacy in 50+ remote health facilities, dramatically improving immunization rates in previously unreachable communities.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">50+</span>
                  <span className="label">Facilities Equipped</span>
                </div>
                <div className="stat">
                  <span className="number">85%</span>
                  <span className="label">Vaccination Rate Increase</span>
                </div>
              </div>
              <Link href="/news/solar-vaccine-storage-kenya" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="partnerships">
              <div className="card-header">
                <span className="news-category">Partnerships</span>
                <span className="news-date">December 7, 2024</span>
              </div>
              <h3>Strategic Alliance with African Development Bank Unlocks $50M for Health Infrastructure</h3>
              <p>Groundbreaking partnership will fund construction and equipping of 200 primary healthcare centers across West Africa, directly serving 2 million people.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">$50M</span>
                  <span className="label">Investment Secured</span>
                </div>
                <div className="stat">
                  <span className="number">200</span>
                  <span className="label">Health Centers Planned</span>
                </div>
              </div>
              <Link href="/news/afdb-partnership-50m" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="research">
              <div className="card-header">
                <span className="news-category">Research</span>
                <span className="news-date">December 3, 2024</span>
              </div>
              <h3>Digital Health Platform Study Published in Nature Medicine</h3>
              <p>Our research on culturally-adapted digital health interfaces shows 300% improvement in user engagement among rural African communities compared to standard platforms.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">10,000+</span>
                  <span className="label">Study Participants</span>
                </div>
                <div className="stat">
                  <span className="number">300%</span>
                  <span className="label">Engagement Increase</span>
                </div>
              </div>
              <Link href="/news/digital-health-nature-study" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="impact">
              <div className="card-header">
                <span className="news-category">Community Impact</span>
                <span className="news-date">November 28, 2024</span>
              </div>
              <h3>Community Health Workers Program Reaches 100,000th Patient Milestone</h3>
              <p>Celebration of a major milestone as our trained community health workers have now provided direct care to over 100,000 patients across rural Africa.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">100,000+</span>
                  <span className="label">Patients Served</span>
                </div>
                <div className="stat">
                  <span className="number">2,500+</span>
                  <span className="label">Health Workers Trained</span>
                </div>
              </div>
              <Link href="/news/100k-patients-milestone" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="company">
              <div className="card-header">
                <span className="news-category">Company News</span>
                <span className="news-date">November 25, 2024</span>
              </div>
              <h3>Pacem Health Opens New Regional Headquarters in Accra, Ghana</h3>
              <p>Our new 50,000 square foot facility will serve as the hub for West African operations, including training centers, equipment warehouses, and innovation labs.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">200+</span>
                  <span className="label">New Jobs Created</span>
                </div>
                <div className="stat">
                  <span className="number">15</span>
                  <span className="label">Countries Served from Accra</span>
                </div>
              </div>
              <Link href="/news/accra-headquarters-opening" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="innovation">
              <div className="card-header">
                <span className="news-category">Innovation</span>
                <span className="news-date">November 20, 2024</span>
              </div>
              <h3>Breakthrough: 3D-Printed Medical Devices Manufactured Locally in Nigeria</h3>
              <p>Our mobile 3D printing units are now producing custom medical devices and prosthetics directly in communities, reducing costs by 70% and wait times from months to days.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">500+</span>
                  <span className="label">Devices Printed</span>
                </div>
                <div className="stat">
                  <span className="number">70%</span>
                  <span className="label">Cost Reduction</span>
                </div>
              </div>
              <Link href="/news/3d-printing-nigeria" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="partnerships">
              <div className="card-header">
                <span className="news-category">Partnerships</span>
                <span className="news-date">November 15, 2024</span>
              </div>
              <h3>Global Health Initiative Partnership with Johns Hopkins University Launched</h3>
              <p>Five-year research collaboration will focus on developing AI-powered diagnostic tools specifically designed for resource-limited healthcare settings across Africa.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">5</span>
                  <span className="label">Year Partnership</span>
                </div>
                <div className="stat">
                  <span className="number">$12M</span>
                  <span className="label">Research Investment</span>
                </div>
              </div>
              <Link href="/news/johns-hopkins-partnership" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="research">
              <div className="card-header">
                <span className="news-category">Research</span>
                <span className="news-date">November 10, 2024</span>
              </div>
              <h3>Malaria Prevention Study Shows 60% Reduction in Cases Using Smart Bed Nets</h3>
              <p>Our IoT-enabled mosquito nets with real-time monitoring have demonstrated significant efficacy improvements in preventing malaria transmission in rural communities.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">60%</span>
                  <span className="label">Case Reduction</span>
                </div>
                <div className="stat">
                  <span className="number">25,000</span>
                  <span className="label">People Protected</span>
                </div>
              </div>
              <Link href="/news/smart-bed-nets-malaria" className="news-link">Read More</Link>
            </article>

            <article className="news-card" data-category="impact">
              <div className="card-header">
                <span className="news-category">Community Impact</span>
                <span className="news-date">November 5, 2024</span>
              </div>
              <h3>Mobile Health Clinics Complete 10,000th Patient Visit in Remote Sierra Leone</h3>
              <p>Our fleet of solar-powered mobile clinics has reached the significant milestone of 10,000 patient encounters in some of Sierra Leone&apos;s most isolated communities.</p>
              <div className="news-stats">
                <div className="stat">
                  <span className="number">10,000+</span>
                  <span className="label">Patient Visits</span>
                </div>
                <div className="stat">
                  <span className="number">125</span>
                  <span className="label">Communities Reached</span>
                </div>
              </div>
              <Link href="/news/sierra-leone-10k-visits" className="news-link">Read More</Link>
            </article>
          </div>
          
          <div className="load-more-section">
            <button className="cta-button secondary">Load More Articles</button>
          </div>
        </div>
      </section>

      {/* Thought Leadership */}
      <section className="thought-leadership">
        <div className="container">
          <div className="section-header">
            <h2>Thought Leadership</h2>
            <p>Expert insights and analysis on the future of global healthcare</p>
          </div>
          
          <div className="leadership-articles">
            <div className="leadership-featured">
              <div className="article-content">
                <span className="article-category">CEO Perspective</span>
                <h3>The Next Decade of African Healthcare: Building Systems That Last</h3>
                <p>As we look toward 2035, the healthcare landscape in Africa is poised for unprecedented transformation. The convergence of digital innovation, local capacity building, and sustainable financing models creates an opportunity to leapfrog traditional healthcare delivery methods and establish world-class systems that serve every community.</p>
                <div className="article-author">
                  <div className="author-avatar">
                    <i className="fas fa-user-tie"></i>
                  </div>
                  <div className="author-info">
                    <span className="author-name">David Seyakor</span>
                    <span className="author-title">President & CEO, Pacem Health</span>
                  </div>
                </div>
                <Link href="/insights/next-decade-african-healthcare" className="article-link">Read Full Article</Link>
              </div>
              <div className="article-visual">
                <i className="fas fa-lightbulb"></i>
              </div>
            </div>

            <div className="leadership-grid">
              <div className="leadership-card">
                <span className="article-category">Technology</span>
                <h4>AI in Healthcare: Lessons from Real-World Deployment in Resource-Limited Settings</h4>
                <p>What we&apos;ve learned from deploying AI diagnostic tools in rural Africa and how these insights can inform global healthcare AI development.</p>
                <div className="article-meta">
                  <span className="author">Dr. Sarah Mitchell, CMO</span>
                  <span className="date">December 1, 2024</span>
                </div>
              </div>

              <div className="leadership-card">
                <span className="article-category">Policy</span>
                <h4>Building Sustainable Health Systems: The Role of Public-Private Partnerships</h4>
                <p>An analysis of successful PPP models in African healthcare and recommendations for scaling effective approaches.</p>
                <div className="article-meta">
                  <span className="author">Emmanuel Kerkulah, Policy Director</span>
                  <span className="date">November 28, 2024</span>
                </div>
              </div>

              <div className="leadership-card">
                <span className="article-category">Innovation</span>
                <h4>Community-Centered Design: Why Healthcare Innovation Must Start with Local Needs</h4>
                <p>How our approach to healthcare innovation prioritizes community input and cultural adaptation from day one.</p>
                <div className="article-meta">
                  <span className="author">David Chen, CTO</span>
                  <span className="date">November 25, 2024</span>
                </div>
              </div>

              <div className="leadership-card">
                <span className="article-category">Operations</span>
                <h4>Supply Chain Resilience: Lessons from Healthcare Delivery During Global Disruptions</h4>
                <p>How we maintained healthcare supply chains during COVID-19 and what this means for future pandemic preparedness.</p>
                <div className="article-meta">
                  <span className="author">Amara Johnson, COO</span>
                  <span className="date">November 20, 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Coverage */}
      <section className="media-coverage">
        <div className="container">
          <div className="section-header">
            <h2>In the Media</h2>
            <p>Recent coverage of our work and impact</p>
          </div>
          
          <div className="media-grid">
            <div className="media-item">
              <div className="media-source">
                <strong>BBC Africa</strong>
                <span className="media-date">December 14, 2024</span>
              </div>
              <h4>&quot;How One Company is Revolutionizing Healthcare Across Rural Africa&quot;</h4>
              <p>In-depth feature on Pacem Health&apos;s innovative approach to solving healthcare access challenges in remote communities.</p>
              <Link href="#" className="media-link">View Coverage</Link>
            </div>

            <div className="media-item">
              <div className="media-source">
                <strong>The Financial Times</strong>
                <span className="media-date">December 9, 2024</span>
              </div>
              <h4>&quot;African Healthcare Innovation: The $50M Investment That&apos;s Changing Lives&quot;</h4>
              <p>Analysis of our partnership with the African Development Bank and its potential impact on continental healthcare infrastructure.</p>
              <Link href="#" className="media-link">View Coverage</Link>
            </div>

            <div className="media-item">
              <div className="media-source">
                <strong>Harvard Business Review</strong>
                <span className="media-date">November 30, 2024</span>
              </div>
              <h4>&quot;The Business Case for Community-Centered Healthcare Innovation&quot;</h4>
              <p>Case study examining our community engagement model and its role in creating sustainable healthcare businesses.</p>
              <Link href="#" className="media-link">View Coverage</Link>
            </div>

            <div className="media-item">
              <div className="media-source">
                <strong>Reuters Health</strong>
                <span className="media-date">November 22, 2024</span>
              </div>
              <h4>&quot;Digital Health Success: African Platform Shows Path Forward for Global Health&quot;</h4>
              <p>Report on our digital health platform&apos;s success and its implications for healthcare technology in emerging markets.</p>
              <Link href="#" className="media-link">View Coverage</Link>
            </div>

            <div className="media-item">
              <div className="media-source">
                <strong>CNN International</strong>
                <span className="media-date">November 18, 2024</span>
              </div>
              <h4>&quot;Solar Power Transforms Healthcare in Africa&apos;s Remote Regions&quot;</h4>
              <p>Documentary feature on our renewable energy initiatives and their impact on healthcare delivery in off-grid communities.</p>
              <Link href="#" className="media-link">View Coverage</Link>
            </div>

            <div className="media-item">
              <div className="media-source">
                <strong>The Lancet Global Health</strong>
                <span className="media-date">November 12, 2024</span>
              </div>
              <h4>&quot;Community Health Worker Models: Evidence from African Implementation&quot;</h4>
              <p>Peer-reviewed analysis citing our community health worker program as a successful model for rural healthcare delivery.</p>
              <Link href="#" className="media-link">View Coverage</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <h2>Stay Informed</h2>
            <p>Get the latest news, insights, and updates delivered directly to your inbox. Join over 10,000 healthcare professionals and global health advocates who trust our newsletter.</p>
            <div className="newsletter-form">
              <div className="form-group">
                <input type="email" placeholder="Enter your email address" className="newsletter-input" />
                <button type="submit" className="cta-button primary">Subscribe</button>
              </div>
              <p className="form-note">We respect your privacy and never share your information. Unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
