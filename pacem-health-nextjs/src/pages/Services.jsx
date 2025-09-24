import { 
  Check, 
  ArrowRight, 
  Building, 
  Cpu, 
  Shield, 
  Users, 
  Target, 
  Zap 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Services = () => {
  const coreFeatures = [
    'Reliable Supply Chains',
    'Smart Procurement',
    'Modular Infrastructure',
    'Sustainable Access',
    'Equipment Installation & Maintenance',
    'Healthcare Infrastructure Planning'
  ];

  const advancedFeatures = [
    'Digital Health Platforms',
    'Fleet Operations Management',
    'Mobile Diagnostics',
    'Health Intelligence Analytics',
    'Lifecycle Management Services',
    'Workforce Training & Development'
  ];

  const impactStats = [
    { number: 2.5, suffix: 'M+', label: 'Health Investments Managed', prefix: '$' },
    { number: 5, suffix: '+', label: 'Countries Served' },
    { number: 75000, suffix: '+', label: 'Patients Impacted' },
    { number: 120, suffix: '+', label: 'Clinics Supported' }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Africa-Focused Expertise',
      description: 'Deep understanding of African healthcare challenges with solutions designed for local contexts and conditions.'
    },
    {
      icon: Users,
      title: 'End-to-End Partnership',
      description: 'From planning to deployment to ongoing support, we\'re your partner throughout the entire healthcare system lifecycle.'
    },
    {
      icon: Shield,
      title: 'Proven Impact',
      description: 'Track record of successful deployments across multiple countries with measurable improvements in healthcare delivery.'
    },
    {
      icon: Building,
      title: 'Comprehensive Solutions',
      description: 'Complete spectrum from basic infrastructure to advanced digital systems, all integrated and working together.'
    },
    {
      icon: Zap,
      title: 'Sustainable Approach',
      description: 'Solutions designed for long-term sustainability with local capacity building and renewable energy integration.'
    },
    {
      icon: Cpu,
      title: 'Local Capacity Building',
      description: 'Training and workforce development ensures your teams can operate and maintain systems independently.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Comprehensive Health Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            From foundational infrastructure to advanced digital systems, we deliver the complete spectrum of healthcare solutions that strengthen systems and save lives across Africa.
          </p>
        </div>
      </section>

      {/* Solution Path Section */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Choose Your Solution Path</h2>
            <p className="pacem-section-subtitle">
              Whether you're building foundational health infrastructure or scaling advanced digital systems, we have the expertise and solutions to meet your needs.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Core Health Solutions */}
            <div className="pacem-card p-8">
              <div className="border-b-4 border-[var(--pacem-purple)] pb-6 mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Core Health Solutions</h3>
                <p className="text-lg text-[var(--pacem-purple)] font-semibold mb-4">
                  Building Strong Foundations for National Health
                </p>
                <p className="text-gray-600">
                  Essential infrastructure, supply chains, and foundational systems that ensure reliable healthcare delivery. Perfect for establishing robust health systems from the ground up.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {coreFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-[var(--pacem-purple)] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Link to="/services/core-health">
                <Button className="w-full pacem-btn-primary">
                  <span>Explore Core Solutions</span>
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* Advanced System Solutions */}
            <div className="pacem-card p-8">
              <div className="border-b-4 border-[var(--pacem-orange)] pb-6 mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Advanced System Solutions</h3>
                <p className="text-lg text-[var(--pacem-orange)] font-semibold mb-4">
                  Transforming Systems for Scale, Equity, and Digital Precision
                </p>
                <p className="text-gray-600">
                  Cutting-edge digital platforms, fleet management, and advanced analytics for healthcare systems ready to scale and optimize their operations.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                {advancedFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-[var(--pacem-orange)] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Link to="/services/advanced-systems">
                <Button className="w-full pacem-btn-secondary">
                  <span>Explore Advanced Solutions</span>
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {impactStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[var(--pacem-purple)] mb-2">
                  {stat.prefix && <span>{stat.prefix}</span>}
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Pacem Health */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Why Choose Pacem Health</h2>
            <p className="pacem-section-subtitle">
              We combine global expertise with local understanding to deliver healthcare solutions that work in African contexts.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div key={index} className="pacem-card p-8 text-center group hover:scale-105 transition-all duration-300">
                <div className="pacem-icon-card mb-6 mx-auto">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Health System?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how our solutions can address your specific healthcare challenges and help you build a stronger, more resilient health system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              Schedule Consultation
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Download Solutions Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

