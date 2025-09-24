import { Heart, Users, Lightbulb, Handshake, Leaf, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import QuickNavigation from '../components/QuickNavigation';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const AboutPacem = () => {
  const quickNavSections = [
    { id: 'hero', title: 'Overview' },
    { id: 'story', title: 'Our Story' },
    { id: 'mission-vision', title: 'Mission & Vision' },
    { id: 'values', title: 'Core Values' },
    { id: 'leadership', title: 'Leadership' },
    { id: 'milestones', title: 'Milestones' },
    { id: 'impact', title: 'Global Impact' }
  ];

  const coreValues = [
    {
      icon: Heart,
      title: 'Human-Centered Care',
      description: 'We put people first in everything we do, ensuring that our solutions serve the real needs of patients, healthcare providers, and communities.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously seek new ways to solve healthcare challenges, embracing technology and creative thinking to drive meaningful change.'
    },
    {
      icon: Handshake,
      title: 'Partnership',
      description: 'We believe in the power of collaboration, working closely with local communities, governments, and organizations to achieve shared goals.'
    },
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We design solutions that are environmentally responsible and economically viable, ensuring long-term positive impact.'
    },
    {
      icon: Users,
      title: 'Equity',
      description: 'We are committed to reducing healthcare disparities and ensuring that quality care is accessible to all, regardless of economic status.'
    },
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We operate with transparency, honesty, and ethical standards in all our relationships and business practices.'
    }
  ];

  const leadershipTeam = [
    {
      name: 'David Seyakor',
      position: 'President & CEO',
      description: 'David brings over 20 years of experience in healthcare innovation and African market development. His vision of purpose-driven healthcare transformation has guided Pacem Health\'s growth from startup to continental leader.'
    },
    {
      name: 'Dr. Amina Kone',
      position: 'Chief Medical Officer',
      description: 'Dr. Kone is a renowned public health expert with extensive experience in African healthcare systems. She leads our clinical strategy and ensures all solutions meet the highest medical standards.'
    },
    {
      name: 'Michael Okafor',
      position: 'Chief Technology Officer',
      description: 'Michael leads our digital health initiatives and technology innovation. His expertise in AI and healthcare technology drives our advanced system solutions and digital transformation efforts.'
    },
    {
      name: 'Sarah Mwangi',
      position: 'Chief Operations Officer',
      description: 'Sarah oversees our supply chain, logistics, and operational excellence across all markets. Her leadership ensures reliable delivery and sustainable operations throughout Africa.'
    }
  ];

  const milestones = [
    {
      year: '2015',
      title: 'Company Founded',
      description: 'Pacem Health established with a mission to transform healthcare across Africa through innovative solutions and partnerships.'
    },
    {
      year: '2017',
      title: 'First International Expansion',
      description: 'Expanded operations to Ghana and Kenya, establishing our multi-country presence and regional expertise.'
    },
    {
      year: '2019',
      title: 'Digital Health Platform Launch',
      description: 'Launched our comprehensive digital health platform, integrating AI and data analytics for improved healthcare delivery.'
    },
    {
      year: '2021',
      title: '1 Million Lives Milestone',
      description: 'Reached the milestone of impacting over 1 million lives through our healthcare solutions and partnerships.'
    },
    {
      year: '2023',
      title: 'Sustainability Initiative',
      description: 'Launched comprehensive sustainability program, including carbon-neutral operations and circular economy practices.'
    },
    {
      year: '2025',
      title: '2.5 Million Lives Impact',
      description: 'Achieved our goal of impacting 2.5 million lives while expanding to 5 countries with 120+ healthcare facilities.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Quick Navigation */}
      <QuickNavigation sections={quickNavSections} />

      {/* Hero Section */}
      <section id="hero" className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-20 h-20 pacem-gradient-purple-pink rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-6">
              <Heart className="w-10 h-10" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Pacem Health
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
              Pioneering healthcare transformation across Africa through innovation, partnership, and unwavering commitment to human dignity.
            </p>
          </div>

          {/* Hero Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={2015} suffix="+" />
              </span>
              <span className="pacem-stat-label">Founded</span>
            </div>
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={5} />
              </span>
              <span className="pacem-stat-label">Countries</span>
            </div>
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={2500000} suffix="+" />
              </span>
              <span className="pacem-stat-label">Lives Impacted</span>
            </div>
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={120} suffix="+" />
              </span>
              <span className="pacem-stat-label">Healthcare Facilities</span>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-white bg-opacity-10 px-8 py-4 rounded-xl backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-[var(--pacem-orange)] mb-2">Healthcare Without Limits</h3>
              <p className="text-lg opacity-90">Transforming communities across Africa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Our Story</h2>
            <p className="pacem-section-subtitle">
              From vision to reality - the journey of transforming healthcare across Africa
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Born from Purpose, Built for Impact</h3>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Pacem Health was founded on a simple yet powerful belief: every person, regardless of where they live, deserves access to quality healthcare. Our journey began when our founders witnessed firsthand the healthcare challenges facing communities across Africa - from inadequate infrastructure to limited access to essential medical equipment and supplies.
                </p>
                <p>
                  What started as a mission to bridge these gaps has evolved into a comprehensive healthcare transformation platform. We recognized that sustainable change requires more than just providing products - it demands building systems, empowering people, and fostering innovation at every level.
                </p>
              </div>

              <div className="mt-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">The Pacem Difference</h4>
                <p className="text-lg text-gray-600 mb-6">
                  Unlike traditional healthcare suppliers, we approach each partnership as a long-term commitment to community health. We don't just deliver equipment; we build capacity. We don't just provide training; we create sustainable knowledge networks.
                </p>
                <p className="text-lg text-gray-600">
                  Our name "Pacem" - meaning peace in Latin - reflects our core belief that healthcare is fundamental to human peace and prosperity. When communities have access to quality healthcare, they can focus on growth, innovation, and building better futures.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={2015} suffix="+" />
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Founded</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={5} />
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Countries</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={2500000} suffix="+" />
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Lives Impacted</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={120} suffix="+" />
                </div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Healthcare Facilities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission-vision" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Mission & Vision</h2>
            <p className="pacem-section-subtitle">
              Our guiding principles and aspirations for the future of healthcare
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="pacem-card p-8">
              <div className="pacem-icon-card mb-6">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-lg text-gray-600">
                To deliver innovative health solutions that strengthen infrastructure, empower frontline systems, and ensure every community in Africa can access quality, sustainable care.
              </p>
            </div>

            <div className="pacem-card p-8">
              <div className="pacem-icon-card mb-6">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-600">
                A world where healthcare has no limits - where every person, regardless of location or circumstance, has access to the care they need to live healthy, productive lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section id="values" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Our Core Values</h2>
            <p className="pacem-section-subtitle">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <div key={index} className="pacem-card p-8 text-center">
                <div className="pacem-icon-card mb-6 mx-auto">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section id="leadership" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Leadership Team</h2>
            <p className="pacem-section-subtitle">
              Visionary leaders driving healthcare transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {leadershipTeam.map((leader, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 pacem-gradient-purple-pink rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {leader.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{leader.name}</h3>
                    <p className="text-[var(--pacem-purple)] font-semibold mb-3">{leader.position}</p>
                    <p className="text-gray-600">{leader.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Milestones Section */}
      <section id="milestones" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Key Milestones</h2>
            <p className="pacem-section-subtitle">
              Our journey of growth and impact
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[var(--pacem-purple)] to-[var(--pacem-orange)]"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="pacem-card p-6">
                      <div className="text-2xl font-bold text-[var(--pacem-orange)] mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-[var(--pacem-orange)] rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Impact Section */}
      <section id="impact" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Global Impact</h2>
            <p className="pacem-section-subtitle">
              Measuring our contribution to healthcare transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="pacem-card p-8 text-center">
              <div className="text-4xl font-bold text-[var(--pacem-purple)] mb-4">
                <AnimatedCounter end={120} suffix="+" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Healthcare Facilities Equipped</h3>
              <p className="text-gray-600">Modern medical equipment and infrastructure delivered to hospitals and clinics across Africa.</p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="text-4xl font-bold text-[var(--pacem-purple)] mb-4">
                <AnimatedCounter end={2500000} suffix="+" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Lives Impacted</h3>
              <p className="text-gray-600">Patients who have received better care through our healthcare solutions and partnerships.</p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="text-4xl font-bold text-[var(--pacem-purple)] mb-4">
                <AnimatedCounter end={5000} suffix="+" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Healthcare Workers Trained</h3>
              <p className="text-gray-600">Medical professionals equipped with skills and knowledge through our training programs.</p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="text-4xl font-bold text-[var(--pacem-purple)] mb-4">
                <AnimatedCounter end={5} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Countries Served</h3>
              <p className="text-gray-600">Active operations across multiple African countries with plans for continued expansion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl mb-8 opacity-90">
            Be part of the healthcare transformation that's changing lives across Africa.
          </p>
          <Button className="pacem-btn-primary text-lg px-8 py-4">
            Explore Opportunities
          </Button>
        </div>
      </section>
    </div>
  );
};

export default AboutPacem;

