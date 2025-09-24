import { 
  GraduationCap, 
  FileText, 
  Monitor, 
  Wrench, 
  MessageCircle, 
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Users,
  Globe,
  TrendingUp,
  Phone,
  MessageSquare,
  Ticket,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Support = () => {
  const supportStats = [
    { number: 24, suffix: '', label: '24/7 Support Available' },
    { number: 500, suffix: '+', label: 'Training Programs Delivered' },
    { number: 99, suffix: '%', label: 'System Uptime' }
  ];

  const supportCategories = [
    {
      icon: GraduationCap,
      title: 'Education & Training Support',
      description: 'Comprehensive training programs, staff onboarding, simulation labs, and digital tools orientation to build healthcare capacity.',
      features: [
        'Staff Onboarding Programs',
        'Simulation Labs & Skills Bridge',
        'Technical Training for Maintenance Teams',
        'Digital Tools Orientation (EHR, RPM, etc.)'
      ],
      buttonText: 'Explore Training Support',
      buttonColor: 'orange'
    },
    {
      icon: FileText,
      title: 'Product & Equipment Documentation',
      description: 'Complete documentation library including manuals, safety protocols, compatibility guides, and quick start resources.',
      features: [
        'Manuals & Quick Start Guides',
        'Cleaning & Disinfection Compatibility',
        'Equipment Use & Safety Protocols',
        'Interoperability & Systems Compatibility'
      ],
      buttonText: 'Access Documentation',
      buttonColor: 'orange'
    },
    {
      icon: Monitor,
      title: 'Platform & System Support',
      description: 'Digital platform assistance, knowledge hub access, data integration help, and cybersecurity support for all systems.',
      features: [
        'Pacem DocBase™ Knowledge Hub',
        'Material Compatibility & Refurb Guidelines',
        'Data Integration Help Center',
        'Product Security & Cyber Readiness'
      ],
      buttonText: 'Get Platform Support',
      buttonColor: 'orange'
    },
    {
      icon: Wrench,
      title: 'Technical Support',
      description: '24/7 equipment support, field technician dispatch, maintenance scheduling, and spare parts assistance for uninterrupted operations.',
      features: [
        '24/7 Equipment Support Line',
        'Field Technician Dispatch',
        'Maintenance Scheduling Assistance',
        'Spare Parts & Local Repair Help'
      ],
      buttonText: 'Get Technical Help',
      buttonColor: 'purple'
    },
    {
      icon: MessageCircle,
      title: 'Contact Support',
      description: 'Direct access to our support team through multiple channels including live chat, ticket system, and phone support.',
      features: [
        'Live Chat (Web + WhatsApp)',
        'Submit Support Tickets',
        'Request Immediate Help',
        'Emergency Support Line'
      ],
      buttonText: 'Contact Support',
      buttonColor: 'purple'
    }
  ];

  const whyChooseUs = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock support ensuring your health systems never face downtime without assistance.'
    },
    {
      icon: TrendingUp,
      title: 'Multi-Level Support',
      description: 'From basic documentation to advanced technical support, we cover every level of assistance needed.'
    },
    {
      icon: Globe,
      title: 'Local Expertise',
      description: 'Support teams with deep understanding of African healthcare challenges and local contexts.'
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'All support processes meet international healthcare standards and data security requirements.'
    },
    {
      icon: Users,
      title: 'Capacity Building',
      description: 'Training and knowledge transfer ensure your teams become self-sufficient over time.'
    },
    {
      icon: TrendingUp,
      title: 'Proactive Monitoring',
      description: 'Advanced monitoring systems identify and resolve issues before they impact patient care.'
    }
  ];

  const quickActions = [
    {
      icon: Phone,
      title: 'Emergency Support',
      description: 'Call our 24/7 emergency line',
      action: '+1-800-PACEM-911',
      urgent: true
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Start a conversation now',
      action: 'Start Chat',
      urgent: false
    },
    {
      icon: Ticket,
      title: 'Submit Ticket',
      description: 'Create a support request',
      action: 'Create Ticket',
      urgent: false
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Comprehensive Health System Support
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90">
            From training and documentation to technical support and platform assistance, we provide the complete support ecosystem your health system needs to thrive.
          </p>

          {/* Statistics */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {supportStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl md:text-6xl font-bold text-[var(--pacem-orange)] mb-2">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Choose Your Support Category */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Choose Your Support Category</h2>
            <p className="pacem-section-subtitle">
              Access comprehensive support resources tailored to your specific needs across all aspects of health system operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportCategories.map((category, index) => (
              <div key={index} className="pacem-card p-8">
                <div className={`pacem-icon-card mb-6 ${category.buttonColor === 'orange' ? 'bg-[var(--pacem-orange)] bg-opacity-10' : ''}`}>
                  <category.icon className={`w-8 h-8 ${category.buttonColor === 'orange' ? 'text-[var(--pacem-orange)]' : ''}`} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                <p className="text-gray-600 mb-6">{category.description}</p>
                
                <div className="space-y-3 mb-8">
                  {category.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className={`w-5 h-5 ${category.buttonColor === 'orange' ? 'text-[var(--pacem-orange)]' : 'text-[var(--pacem-purple)]'}`} />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className={`w-full ${category.buttonColor === 'orange' ? 'pacem-btn-secondary' : 'pacem-btn-primary'}`}>
                  {category.buttonText}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Need Immediate Assistance */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Need Immediate Assistance?</h2>
            <p className="pacem-section-subtitle">
              Get instant help through our quick action support channels
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <div key={index} className={`pacem-card p-6 text-center ${action.urgent ? 'border-red-200 bg-red-50' : ''}`}>
                <div className={`pacem-icon-card mb-4 mx-auto ${action.urgent ? 'bg-red-100' : ''}`}>
                  <action.icon className={`w-6 h-6 ${action.urgent ? 'text-red-600' : ''}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{action.title}</h3>
                <p className="text-gray-600 mb-4">{action.description}</p>
                <Button className={`${action.urgent ? 'bg-red-600 hover:bg-red-700 text-white' : 'pacem-btn-primary'}`}>
                  {action.action}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Pacem Health Support */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Why Choose Pacem Health Support</h2>
            <p className="pacem-section-subtitle">
              Comprehensive support designed for African healthcare systems with global expertise and local understanding.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((benefit, index) => (
              <div key={index} className="pacem-card p-6">
                <div className="pacem-icon-card mb-4">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Get the Support You Need?</h2>
          <p className="text-xl mb-8 opacity-90">
            Our comprehensive support ecosystem is designed to keep your health systems running smoothly and efficiently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              <AlertCircle className="mr-2 w-6 h-6" />
              Get Emergency Support
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Browse All Support Options
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;

