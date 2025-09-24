import { 
  Building2, 
  Pill, 
  Stethoscope, 
  Baby, 
  Monitor, 
  Settings, 
  FlaskConical, 
  Smartphone, 
  Truck, 
  GraduationCap,
  Home,
  Bot,
  Users,
  ArrowRight,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Homepage = () => {
  const healthSolutions = [
    {
      icon: Building2,
      title: 'Clinic & Hospital Equipment',
      description: 'Essential medical equipment for healthcare facilities'
    },
    {
      icon: Pill,
      title: 'Pharmaceutical Supply',
      description: 'Reliable pharmaceutical distribution and supply chain'
    },
    {
      icon: Stethoscope,
      title: 'Medical-Surgical',
      description: 'Surgical instruments and medical devices'
    },
    {
      icon: Baby,
      title: 'Maternal & Infant Care',
      description: 'Specialized equipment for maternal and child health'
    },
    {
      icon: Monitor,
      title: 'Telehealth & Diagnostics',
      description: 'Digital health solutions and diagnostic tools'
    },
    {
      icon: Settings,
      title: 'Parts & Accessories',
      description: 'Replacement parts and medical accessories'
    },
    {
      icon: FlaskConical,
      title: 'Lab & Testing Solutions',
      description: 'Laboratory equipment and testing solutions'
    },
    {
      icon: Smartphone,
      title: 'Digital Health Platforms',
      description: 'Comprehensive digital health management systems'
    },
    {
      icon: Truck,
      title: 'Emergency & Mobile Units',
      description: 'Mobile healthcare and emergency response units'
    },
    {
      icon: GraduationCap,
      title: 'Training & Workforce Kits',
      description: 'Healthcare training and capacity building programs'
    }
  ];

  const newsCards = [
    {
      icon: Home,
      title: 'New Healthcare Facilities',
      description: 'Expanding access through strategic facility partnerships across Africa'
    },
    {
      icon: Bot,
      title: 'AI-Powered Diagnostics',
      description: 'Revolutionary diagnostic tools powered by artificial intelligence'
    },
    {
      icon: Users,
      title: 'Community Partnerships',
      description: 'Building stronger healthcare networks through local collaboration'
    }
  ];

  const impactStats = [
    { number: 2500000, suffix: '+', label: 'Lives Impacted' },
    { number: 120, suffix: '+', label: 'Healthcare Facilities' },
    { number: 5, suffix: '', label: 'Countries Served' },
    { number: 15000, suffix: '+', label: 'Healthcare Workers Trained' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              Powering Africa's Health Future —{' '}
              <span className="text-[var(--pacem-orange)]">Backed by Global Innovation</span>
            </h1>
            
            <div className="max-w-4xl mx-auto space-y-6 text-xl md:text-2xl mb-12 opacity-90">
              <p>
                At Pacem Health, we partner with ministries, funders, and frontline communities to build resilient health systems.
              </p>
              <p>
                From rural clinics to national digital platforms, we deliver the critical elements that strengthen healthcare from the ground up.
              </p>
              <p>
                With every export and deployment, we advance a future where equitable care isn't a hope — it's a reality.
              </p>
            </div>

            <Button className="pacem-btn-primary text-xl px-12 py-6">
              <span>Explore Our Impact</span>
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border border-white rounded-full"></div>
          <div className="absolute top-40 right-20 w-24 h-24 border border-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white rounded-full"></div>
          <div className="absolute bottom-40 right-1/3 w-20 h-20 border border-white rounded-full"></div>
        </div>
      </section>

      {/* Health Solutions Section */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Explore Our Health Solutions</h2>
            <p className="pacem-section-subtitle">
              From essential equipment to cutting-edge digital care, Pacem Health delivers what healthcare systems need to thrive — across Africa and beyond.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {healthSolutions.map((solution, index) => (
              <div key={index} className="pacem-card p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="pacem-icon-card mb-6 mx-auto">
                  <solution.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{solution.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's New Section */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">What's New at Pacem Health</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {newsCards.map((card, index) => (
              <div key={index} className="pacem-gradient p-8 rounded-2xl text-white text-center group hover:scale-105 transition-all duration-300">
                <div className="w-20 h-20 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <card.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-lg opacity-90">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement Section */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                Delivering Health Access at Scale — With{' '}
                <span className="text-[var(--pacem-purple)]">Precision</span>,{' '}
                <span className="text-[var(--pacem-orange)]">Purpose</span>, and{' '}
                <span className="text-[var(--pacem-purple)]">Partnership</span>
              </h2>
              
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  At Pacem Health, we're reimagining what's possible for underserved health systems.
                </p>
                <p>
                  Our comprehensive approach spans exports, facility development, logistics, and digital care — bringing together every element needed to strengthen healthcare from the ground up.
                </p>
                <p>
                  Whether it's a rural clinic in Liberia or a telehealth pilot in the U.S., we design, deliver, and equip systems that work. Because access isn't a privilege — it's our priority.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {impactStats.map((stat, index) => (
                <div key={index} className="pacem-card p-6 text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Snapshot Section */}
      <section className="pacem-section pacem-gradient text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Pacem Health: Impact Snapshot</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="pacem-stat-card bg-white bg-opacity-20">
              <span className="pacem-stat-number">
                <AnimatedCounter end={2500000} suffix="+" />
              </span>
              <span className="pacem-stat-label">Lives Impacted</span>
            </div>
            <div className="pacem-stat-card bg-white bg-opacity-20">
              <span className="pacem-stat-number">
                <AnimatedCounter end={120} suffix="+" />
              </span>
              <span className="pacem-stat-label">Healthcare Facilities</span>
            </div>
            <div className="pacem-stat-card bg-white bg-opacity-20">
              <span className="pacem-stat-number">
                <AnimatedCounter end={5} />
              </span>
              <span className="pacem-stat-label">Countries Served</span>
            </div>
            <div className="pacem-stat-card bg-white bg-opacity-20">
              <span className="pacem-stat-number">
                <AnimatedCounter end={15000} suffix="+" />
              </span>
              <span className="pacem-stat-label">Healthcare Workers Trained</span>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-sm font-semibold text-[var(--pacem-orange)] mb-4">For Careers</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Join the Mission. Build Systems That Save Lives.
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Whether you're a supply chain expert, health tech innovator, or field operations leader — there's a place for you at Pacem Health.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Help us scale access, drive innovation, and strengthen care delivery where it's needed most.
              </p>
              <Button className="pacem-btn-primary">
                Explore Career Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            
            <div className="pacem-card p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={200} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-600">Team Members</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={15} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-600">Open Positions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={25} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-600">Countries Represented</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={92} suffix="%" />
                  </div>
                  <div className="text-sm text-gray-600">Employee Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investors Section */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="pacem-card p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Market Growth</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">+285%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Countries Expanding</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Partnership ROI</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">+150%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Digital Platform Users</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">500K+</span>
                </div>
              </div>
            </div>
            
            <div>
              <div className="text-sm font-semibold text-[var(--pacem-orange)] mb-4">Investors</div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Partner with Us to Build Africa's Health Future.
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Pacem Health is unlocking high-growth opportunities at the intersection of healthcare, infrastructure, and technology.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our expanding export partnerships, facility projects, and digital care initiatives are built for long-term impact and measurable returns.
              </p>
              <Button className="pacem-btn-primary">
                Investment Opportunities
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Highlight Section */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto text-center">
          <div className="text-sm font-semibold text-[var(--pacem-orange)] mb-4">Closing Statement (Innovation Highlight)</div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
            We Build with <span className="text-[var(--pacem-purple)]">Precision</span>. 
            We Scale with <span className="text-[var(--pacem-orange)]">Purpose</span>.
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-600 mb-12">
            <p>
              As a global health partner, Pacem Health delivers innovation with intent — blending medical precision, logistics expertise, and people-first design to strengthen healthcare systems.
            </p>
            <p>
              From cross-border supply chains to community-centered clinics, our mission is clear: bring care where it's needed most, and build what lasts.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="pacem-section pacem-gradient text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Connected With Pacem Health</h2>
          <p className="text-xl mb-8 opacity-90">
            Be the first to hear about new initiatives, country launches, innovations, and partnership opportunities across Africa and beyond.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white text-gray-900 border-0"
            />
            <Button className="bg-[var(--pacem-orange)] hover:bg-orange-600 text-white px-8">
              <Mail className="w-5 h-5 mr-2" />
              Sign Up
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;

