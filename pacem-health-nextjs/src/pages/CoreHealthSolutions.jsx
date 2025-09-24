import { 
  Building, 
  Truck, 
  Settings, 
  BarChart3, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  Target,
  Zap,
  Globe
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import QuickNavigation from '../components/QuickNavigation';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const CoreHealthSolutions = () => {
  const quickNavSections = [
    { id: 'overview', title: 'Overview' },
    { id: 'building-foundations', title: 'Building Foundations' },
    { id: 'service-areas', title: 'Service Areas' },
    { id: 'equipment-maintenance', title: 'Equipment & Maintenance' },
    { id: 'infrastructure-planning', title: 'Infrastructure Planning' },
    { id: 'supply-chain', title: 'Supply Chain' },
    { id: 'data-management', title: 'Data Management' }
  ];

  const serviceAreas = [
    {
      icon: Building,
      title: 'Healthcare Infrastructure Development',
      description: 'Comprehensive facility planning, design, and construction management for hospitals, clinics, and health centers.',
      features: ['Facility master planning', 'Clinical workflow engineering', 'Equipment layout optimization', 'Project readiness advisory']
    },
    {
      icon: Truck,
      title: 'Supply Chain Management',
      description: 'End-to-end supply chain solutions ensuring reliable delivery of medical supplies and equipment.',
      features: ['Procurement optimization', 'Inventory management', 'Distribution networks', 'Quality assurance']
    },
    {
      icon: Settings,
      title: 'Equipment Installation & Maintenance',
      description: 'Professional installation, calibration, and ongoing maintenance of medical equipment.',
      features: ['Equipment installation', 'Preventive maintenance', 'Technical support', 'Spare parts management']
    },
    {
      icon: BarChart3,
      title: 'Health System Analytics',
      description: 'Data-driven insights to optimize health system performance and resource allocation.',
      features: ['Performance monitoring', 'Resource optimization', 'Outcome tracking', 'Predictive analytics']
    }
  ];

  const foundationStats = [
    { number: 150, suffix: '+', label: 'Healthcare Facilities Built' },
    { number: 25, suffix: '+', label: 'Supply Chain Networks' },
    { number: 500, suffix: '+', label: 'Equipment Installations' },
    { number: 98, suffix: '%', label: 'System Uptime' }
  ];

  const whyChooseCore = [
    {
      icon: Shield,
      title: 'Proven Reliability',
      description: 'Track record of building healthcare systems that operate consistently under challenging conditions.'
    },
    {
      icon: Target,
      title: 'Local Expertise',
      description: 'Deep understanding of African healthcare challenges with solutions designed for local contexts.'
    },
    {
      icon: Zap,
      title: 'Sustainable Design',
      description: 'Infrastructure and systems designed for long-term sustainability and local capacity building.'
    },
    {
      icon: Globe,
      title: 'Comprehensive Integration',
      description: 'Seamless integration with existing systems and alignment with national health policies.'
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
            Core Health Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            Whether you're building supply routes or managing essential goods, we ensure your health system stays agile, equipped, and impact-ready.
          </p>
        </div>
      </section>

      {/* What Is Core Health Solutions */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">What Is Core Health Solutions?</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6">
                Core Health Solutions represent the foundational systems and infrastructure that form the backbone of reliable healthcare delivery across Africa. These essential services ensure that health systems can operate consistently, efficiently, and sustainably.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our comprehensive approach addresses the critical building blocks of healthcare infrastructure: from reliable supply chains and smart procurement to modular infrastructure and sustainable access solutions.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Foundational infrastructure development</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Reliable supply chain management</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Equipment installation and maintenance</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Sustainable access solutions</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {foundationStats.map((stat, index) => (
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

      {/* Building Foundations Section */}
      <section id="building-foundations" className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Building Strong Foundations for National Health
              </h2>
              <p className="text-xl text-[var(--pacem-purple)] font-semibold mb-6">
                reliably and equitably
              </p>
              
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Care delivery starts with the basics: supply chains that work, equipment that lasts, and frontline teams equipped to serve. These fundamentals determine whether a health system can respond to everyday needs — and whether it can scale when crisis hits.
                </p>
                <p>
                  But too often, these essentials break down under pressure, leaving facilities understocked and underserved.
                </p>
                <p>
                  Pacem Health helps ministries and partners build what lasts: resilient supply networks, reliable equipment systems, and sustainable infrastructure development.
                </p>
              </div>
            </div>

            <div className="pacem-card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Comprehensive Services</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full mt-2"></div>
                  <span className="text-gray-700">Facility master planning</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full mt-2"></div>
                  <span className="text-gray-700">Clinical workflow engineering</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full mt-2"></div>
                  <span className="text-gray-700">Equipment layout optimization</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full mt-2"></div>
                  <span className="text-gray-700">Project readiness advisory</span>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-purple-50 rounded-lg">
                <p className="text-gray-700 font-medium">
                  We integrate WHO guidelines, health policy objectives, and demographic projections to ensure each facility is future-proof, scalable, and cost-effective.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section id="service-areas" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Core Service Areas</h2>
            <p className="pacem-section-subtitle">
              Comprehensive solutions covering every aspect of healthcare infrastructure development
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {serviceAreas.map((area, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6">
                  <area.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{area.title}</h3>
                <p className="text-gray-600 mb-6">{area.description}</p>
                
                <div className="space-y-3">
                  {area.features.map((feature, idx) => (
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

      {/* Equipment & Maintenance Section */}
      <section id="equipment-maintenance" className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="pacem-card p-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={500} suffix="+" />
                  </div>
                  <div className="text-sm text-gray-600">Equipment Installations</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={98} suffix="%" />
                  </div>
                  <div className="text-sm text-gray-600">Uptime Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={24} suffix="/7" />
                  </div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                    <AnimatedCounter end={72} suffix="h" />
                  </div>
                  <div className="text-sm text-gray-600">Response Time</div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Equipment & Maintenance Excellence
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Professional installation, calibration, and ongoing maintenance ensure your medical equipment operates at peak performance when lives depend on it.
                </p>
                <p>
                  Our certified technicians provide comprehensive support from initial setup through the entire equipment lifecycle, minimizing downtime and maximizing reliability.
                </p>
              </div>
              
              <div className="mt-8">
                <Button className="pacem-btn-primary">
                  Learn More About Equipment Services
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Planning Section */}
      <section id="infrastructure-planning" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Infrastructure Planning</h2>
            <p className="pacem-section-subtitle">
              Strategic planning that builds healthcare systems for the future
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="pacem-card p-8 text-center">
              <div className="w-16 h-16 bg-[var(--pacem-purple)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building className="w-8 h-8 text-[var(--pacem-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Facility Design</h3>
              <p className="text-gray-600">
                From energy planning to infection control zoning, every layout balances clinical function, operational efficiency, and community need.
              </p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="w-16 h-16 bg-[var(--pacem-purple)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-[var(--pacem-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Workflow Optimization</h3>
              <p className="text-gray-600">
                Clinical workflow engineering ensures efficient patient flow and optimal staff productivity in every facility design.
              </p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="w-16 h-16 bg-[var(--pacem-purple)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-[var(--pacem-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Future-Proof Planning</h3>
              <p className="text-gray-600">
                Integration of WHO guidelines, health policy objectives, and demographic projections for scalable, sustainable facilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Supply Chain Section */}
      <section id="supply-chain" className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Reliable Supply Chain Networks
              </h2>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  Build supply chains that work under pressure. Our end-to-end supply chain solutions ensure reliable delivery of medical supplies and equipment when and where they're needed most.
                </p>
                <p>
                  From procurement optimization to last-mile delivery, we create resilient networks that keep healthcare facilities fully stocked and operational.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Smart procurement systems</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Inventory management optimization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Distribution network design</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Quality assurance protocols</span>
                </div>
              </div>
            </div>

            <div className="pacem-card p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Supply Chain Impact</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Delivery Reliability</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">99.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Cost Reduction</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">35%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Stock-out Prevention</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">95%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Network Coverage</span>
                  <span className="text-2xl font-bold text-[var(--pacem-purple)]">25+ Countries</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Management Section */}
      <section id="data-management" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Health System Data Management</h2>
            <p className="pacem-section-subtitle">
              Transform data into actionable insights for better health outcomes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="pacem-card p-8 text-center">
              <div className="w-16 h-16 bg-[var(--pacem-purple)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <BarChart3 className="w-8 h-8 text-[var(--pacem-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Performance Analytics</h3>
              <p className="text-gray-600">
                Real-time monitoring and analysis of health system performance metrics and key indicators.
              </p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="w-16 h-16 bg-[var(--pacem-purple)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-[var(--pacem-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Resource Optimization</h3>
              <p className="text-gray-600">
                Data-driven insights to optimize resource allocation and improve operational efficiency.
              </p>
            </div>

            <div className="pacem-card p-8 text-center">
              <div className="w-16 h-16 bg-[var(--pacem-purple)] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-[var(--pacem-purple)]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Predictive Analytics</h3>
              <p className="text-gray-600">
                Advanced analytics to predict health trends and prevent system bottlenecks before they occur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Core Health */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Why Choose Core Health Solutions</h2>
            <p className="pacem-section-subtitle">
              Building healthcare foundations that last
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseCore.map((item, index) => (
              <div key={index} className="pacem-card p-8 text-center">
                <div className="pacem-icon-card mb-6 mx-auto">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Build Strong Health Foundations?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how our Core Health Solutions can strengthen your healthcare infrastructure and improve patient outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              Schedule Consultation
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Download Core Solutions Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CoreHealthSolutions;

