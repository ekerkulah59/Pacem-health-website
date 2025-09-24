import { 
  Smartphone, 
  Truck, 
  Microscope, 
  BarChart3, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  Target,
  Zap,
  Globe,
  Settings,
  Monitor,
  Database,
  Cpu,
  Wrench,
  GraduationCap,
  Recycle,
  Building
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import QuickNavigation from '../components/QuickNavigation';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const AdvancedSystemSolutions = () => {
  const quickNavSections = [
    { id: 'overview', title: 'Overview' },
    { id: 'system-transformation', title: 'System Transformation' },
    { id: 'transformational-tools', title: 'Transformational Tools' },
    { id: 'lifecycle-management', title: 'Lifecycle Management' },
    { id: 'compliance-oversight', title: 'Compliance & Oversight' },
    { id: 'specialized-support', title: 'Specialized Support' },
    { id: 'workforce-training', title: 'Workforce Training' },
    { id: 'sustainable-solutions', title: 'Sustainable Solutions' }
  ];

  const transformationalTools = [
    {
      icon: Smartphone,
      title: 'Digital Health Platforms',
      description: 'Interoperable tools like EHRs and immunization registries built for African realities.',
      features: ['Electronic Health Records', 'Immunization registries', 'Patient management systems', 'Interoperability standards']
    },
    {
      icon: Truck,
      title: 'Fleet Operations',
      description: 'Real-time managed transportation of goods, patients, and personnel — powered by logistics tech.',
      features: ['Real-time tracking', 'Route optimization', 'Asset management', 'Logistics coordination']
    },
    {
      icon: Microscope,
      title: 'Mobile Diagnostics',
      description: 'Portable diagnostic units that extend specialized care into hard-to-reach communities.',
      features: ['Portable diagnostic equipment', 'Remote testing capabilities', 'Community outreach', 'Specialized care extension']
    },
    {
      icon: BarChart3,
      title: 'Health Intelligence',
      description: 'Centralized data dashboards that turn field activity into actionable insights.',
      features: ['Data visualization', 'Predictive analytics', 'Performance monitoring', 'Decision support systems']
    }
  ];

  const advancedStats = [
    { number: 50, suffix: '+', label: 'Digital Platforms Deployed' },
    { number: 1000, suffix: '+', label: 'Fleet Assets Managed' },
    { number: 500, suffix: 'K+', label: 'Digital Health Records' },
    { number: 99, suffix: '%', label: 'System Uptime' }
  ];

  const lifecycleServices = [
    {
      icon: Monitor,
      title: 'Pacem Asset360™',
      description: 'A centralized digital platform that tracks location, usage, service history, and risk status across your entire health facility equipment fleet.',
      features: ['Asset tracking', 'Usage monitoring', 'Service history', 'Risk assessment']
    },
    {
      icon: Shield,
      title: 'SecureMed™ CyberShield',
      description: 'Comprehensive cybersecurity protection for healthcare systems and digital infrastructure.',
      features: ['Threat protection', 'Data security', 'Compliance monitoring', 'Incident response']
    },
    {
      icon: Cpu,
      title: 'Predict+ Service Engine™',
      description: 'Predictive maintenance system that prevents equipment failures before they occur.',
      features: ['Predictive analytics', 'Maintenance scheduling', 'Failure prevention', 'Cost optimization']
    },
    {
      icon: Settings,
      title: 'LocalParts Network',
      description: 'Localized parts delivery and inventory management for medical equipment maintenance.',
      features: ['Parts inventory', 'Local sourcing', 'Rapid delivery', 'Cost efficiency']
    }
  ];

  const specializedSupport = [
    {
      icon: Wrench,
      title: 'Biomedical Engineers',
      description: 'Expert biomedical engineering support for complex medical equipment and systems.'
    },
    {
      icon: Shield,
      title: 'Compliance Auditors',
      description: 'Regulatory compliance expertise for healthcare standards and international requirements.'
    },
    {
      icon: Database,
      title: 'Digital Systems Advisors',
      description: 'Strategic guidance for digital health platform implementation and optimization.'
    },
    {
      icon: Building,
      title: 'Clinical Infrastructure Consultants',
      description: 'Specialized consulting for healthcare facility design and workflow optimization.'
    }
  ];

  const workforcePrograms = [
    {
      icon: GraduationCap,
      title: 'Pacem Learn™',
      description: 'A blended training platform with instructor-led, virtual, and self-paced modules covering maternal care, diagnostics, facility operations, and digital health usage.',
      features: ['Blended learning', 'Virtual modules', 'Self-paced training', 'Comprehensive curricula']
    },
    {
      icon: Database,
      title: 'Pacem DocBase™',
      description: 'Comprehensive documentation and knowledge management system for healthcare teams.',
      features: ['Knowledge management', 'Documentation system', 'Best practices', 'Training resources']
    },
    {
      icon: Target,
      title: 'SkillBridge™',
      description: 'Skills assessment and development program for healthcare professionals.',
      features: ['Skills assessment', 'Development planning', 'Competency tracking', 'Career advancement']
    },
    {
      icon: Zap,
      title: 'TechUp Training™',
      description: 'Technical training programs for medical equipment operation and maintenance.',
      features: ['Technical training', 'Equipment operation', 'Maintenance skills', 'Certification programs']
    }
  ];

  const sustainablePrograms = [
    {
      icon: Recycle,
      title: 'Pacem Renew™',
      description: 'Certified, fully serviced refurbished equipment solutions tailored to budget-constrained hospitals — ensuring quality, safety, and service support.',
      features: ['Certified refurbishment', 'Quality assurance', 'Safety standards', 'Service support']
    },
    {
      icon: Shield,
      title: 'PacemProtect™',
      description: 'Comprehensive protection and warranty programs for medical equipment and systems.',
      features: ['Equipment protection', 'Extended warranties', 'Service guarantees', 'Risk mitigation']
    },
    {
      icon: Settings,
      title: 'FlexServ™',
      description: 'Flexible service agreements designed for ministry and NGO operational requirements.',
      features: ['Flexible agreements', 'Predictable costs', 'Ministry-focused', 'NGO operations']
    },
    {
      icon: Target,
      title: 'Asset Re-Life Advisory',
      description: 'Strategic advisory for equipment lifecycle extension and asset optimization.',
      features: ['Lifecycle planning', 'Asset optimization', 'Cost efficiency', 'Strategic guidance']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Quick Navigation */}
      <QuickNavigation sections={quickNavSections} />

      {/* Hero Section */}
      <section id="overview" className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Advanced System Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            As you scale digital care and optimize your fleet, we deliver the insight and systems that make healthcare faster, smarter, and more connected.
          </p>
        </div>
      </section>

      {/* What Is Advanced System Solutions */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">What Is Advanced System Solutions?</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6">
                Advanced System Solutions represent the cutting-edge digital transformation tools and intelligent systems that enable healthcare organizations to scale efficiently, optimize operations, and deliver precision care across national programs.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our advanced services bring strategy to execution, combining predictive fleet operations, digital health platforms, and nation-scale deployment planning to move healthcare systems from short-term projects to long-term transformation.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Digital transformation tools</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Intelligent system integration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Predictive fleet operations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Nation-scale deployment planning</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {advancedStats.map((stat, index) => (
                <div key={index} className="pacem-card p-6 text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-orange)] mb-2">
                    <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Advanced System Solutions Matter */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Advanced System Solutions Matter</h2>
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-600">
            <p>
              As Africa's health needs grow, so must the systems that serve them. But growth without integration risks fragmentation. That's why future-ready infrastructure must go beyond hardware — it must be intelligent, connected, and built to adapt.
            </p>
            <p>
              Our advanced solutions help governments align funding, technology, and logistics for sustainable transformation.
            </p>
          </div>
        </div>
      </section>

      {/* System Transformation Section */}
      <section id="system-transformation" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Transforming Systems for Scale, Equity, and Digital Precision</h2>
            <p className="pacem-section-subtitle">
              Building intelligent, connected infrastructure that adapts to Africa's growing health needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  As Africa's health needs grow, so must the systems that serve them. But growth without integration risks fragmentation. That's why future-ready infrastructure must go beyond hardware — it must be intelligent, connected, and built to adapt.
                </p>
                <p>
                  Our advanced services bring strategy to execution. Whether it's predictive fleet operations, digital health platforms, or nation-scale deployment planning, Pacem supports the full lifecycle of modern care.
                </p>
                <p>
                  We help governments align funding, technology, and logistics — moving from short-term projects to long-term transformation. Our integrated approach ensures that every digital investment works together to create resilient, scalable healthcare systems.
                </p>
                <p>
                  From AI-powered diagnostics to real-time fleet management, our solutions are designed for African realities while leveraging global best practices.
                </p>
              </div>
            </div>

            <div className="pacem-card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Transformation Impact</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">System Efficiency Gain</span>
                  <span className="text-2xl font-bold text-[var(--pacem-orange)]">65%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Digital Integration</span>
                  <span className="text-2xl font-bold text-[var(--pacem-orange)]">95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Cost Optimization</span>
                  <span className="text-2xl font-bold text-[var(--pacem-orange)]">40%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Scalability Factor</span>
                  <span className="text-2xl font-bold text-[var(--pacem-orange)]">10x</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformational Tools Section */}
      <section id="transformational-tools" className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Transformational Tools for Tomorrow's Health Systems</h2>
            <p className="pacem-section-subtitle">
              Four key service areas that power digital health transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {transformationalTools.map((tool, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6 bg-[var(--pacem-orange)] bg-opacity-10">
                  <tool.icon className="w-8 h-8 text-[var(--pacem-orange)]" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{tool.title}</h3>
                <p className="text-gray-600 mb-6">{tool.description}</p>
                
                <div className="space-y-3">
                  {tool.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[var(--pacem-orange)]" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifecycle Management Section */}
      <section id="lifecycle-management" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Pacem Lifecycle Management Services</h2>
            <p className="pacem-section-subtitle">
              Protect your health investments. Maximize uptime. Optimize long-term value.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {lifecycleServices.map((service, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[var(--pacem-purple)]" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Oversight Section */}
      <section id="compliance-oversight" className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Healthcare Compliance & Oversight Services
              </h2>
              <p className="text-xl text-[var(--pacem-orange)] font-semibold mb-6">
                Donor, clinical, and regulatory assurance built into every engagement
              </p>
              
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Comprehensive compliance support ensuring adherence to international standards and regulatory requirements across all healthcare operations.
                </p>
                <p>
                  Our expert team provides export/import regulatory advisory, clinical SOP audits, and donation acceptance reviews aligned with WHO, USAID, AfDB, and national health authorities.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Export/import regulatory advisory</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Clinical SOP audits</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Donation acceptance reviews</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-orange)]" />
                  <span className="text-gray-700">Documentation alignment</span>
                </div>
              </div>
            </div>

            <div className="pacem-card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Compliance Standards</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">WHO Guidelines</span>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">USAID Standards</span>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">AfDB Requirements</span>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <span className="font-medium text-gray-700">National Health Authorities</span>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Support Section */}
      <section id="specialized-support" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Specialized Health Systems Support</h2>
            <p className="pacem-section-subtitle">
              Deploy expert teams where strategic capacity is needed most
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specializedSupport.map((support, index) => (
              <div key={index} className="pacem-card p-8 text-center">
                <div className="pacem-icon-card mb-6 mx-auto">
                  <support.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{support.title}</h3>
                <p className="text-gray-600">{support.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-8">
              Flexible deployment of healthcare specialists for short-term or long-term expertise embedding
            </p>
            <Button className="pacem-btn-secondary">
              Request Specialized Support
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Workforce Training Section */}
      <section id="workforce-training" className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Pacem Workforce Training & Capacity Development</h2>
            <p className="pacem-section-subtitle">
              Hands-on. Digital-ready. Designed for Africa's frontline health systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {workforcePrograms.map((program, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6">
                  <program.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                
                <div className="space-y-3">
                  {program.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[var(--pacem-purple)]" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-8">
              Immersive simulation, blended learning, real-world mentorship with mobile training labs, virtual modules, and custom curricula
            </p>
          </div>
        </div>
      </section>

      {/* Sustainable Solutions Section */}
      <section id="sustainable-solutions" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Pacem Sustainable Solutions Program</h2>
            <p className="pacem-section-subtitle">
              Long-term health impact starts with durable systems and smart reinvestment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {sustainablePrograms.map((program, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6 bg-green-100">
                  <program.icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{program.title}</h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                
                <div className="space-y-3">
                  {program.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-gray-600 mb-8">
              Smart asset reuse, cost-efficient maintenance, materials lifecycle planning with refurb-ready strategies, renewable-powered installations, and donation vetting
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Health Systems?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how our Advanced System Solutions can scale your healthcare operations and deliver precision care across your programs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              Schedule Advanced Consultation
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Download Advanced Solutions Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdvancedSystemSolutions;

