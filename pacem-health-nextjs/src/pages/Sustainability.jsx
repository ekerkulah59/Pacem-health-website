import { 
  Leaf, 
  Recycle, 
  Users, 
  Shield, 
  CheckCircle,
  ArrowRight,
  Target,
  Calendar,
  TrendingUp,
  Globe,
  Heart,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Sustainability = () => {
  const sustainabilityStats = [
    { number: 40, suffix: '%', label: 'Carbon Footprint Reduction' },
    { number: 85, suffix: '%', label: 'Waste Recycling Rate' },
    { number: 100, suffix: '%', label: 'Renewable Energy Goal' },
    { number: 2030, suffix: '', label: 'Net Zero Target Year' }
  ];

  const environmentalInitiatives = [
    {
      icon: Leaf,
      title: 'Green Operations',
      description: 'Implementing eco-friendly practices across all facilities and operations',
      progress: 75,
      initiatives: [
        'Solar-powered facilities',
        'Energy-efficient equipment',
        'Paperless operations',
        'Green transportation fleet'
      ]
    },
    {
      icon: Recycle,
      title: 'Circular Economy',
      description: 'Creating closed-loop systems for medical equipment and supplies',
      progress: 60,
      initiatives: [
        'Equipment refurbishment programs',
        'Medical waste recycling',
        'Sustainable packaging',
        'Resource recovery systems'
      ]
    },
    {
      icon: Globe,
      title: 'Climate Action',
      description: 'Leading climate resilience efforts in healthcare systems',
      progress: 80,
      initiatives: [
        'Carbon offset programs',
        'Climate-resilient infrastructure',
        'Sustainable supply chains',
        'Environmental monitoring'
      ]
    }
  ];

  const socialResponsibility = [
    {
      icon: Users,
      title: 'Community Engagement',
      description: 'Empowering local communities through healthcare initiatives',
      metrics: '500+ communities engaged'
    },
    {
      icon: Heart,
      title: 'Health Equity',
      description: 'Ensuring equal access to quality healthcare for all populations',
      metrics: '2M+ lives impacted'
    },
    {
      icon: Award,
      title: 'Workforce Development',
      description: 'Building local healthcare capacity and creating sustainable employment',
      metrics: '10K+ jobs created'
    }
  ];

  const governance = [
    {
      title: 'Board Oversight',
      description: 'Independent board with diverse expertise overseeing sustainability initiatives'
    },
    {
      title: 'Stakeholder Engagement',
      description: 'Regular consultation with communities, partners, and stakeholders'
    },
    {
      title: 'Transparency Reporting',
      description: 'Annual sustainability reports with third-party verification'
    },
    {
      title: 'Ethical Standards',
      description: 'Strict adherence to international ethical and compliance standards'
    }
  ];

  const goals2030 = [
    { goal: 'Achieve carbon neutrality', progress: 65, target: '100%' },
    { goal: 'Zero waste to landfill', progress: 45, target: '100%' },
    { goal: 'Renewable energy adoption', progress: 80, target: '100%' },
    { goal: 'Sustainable supply chain', progress: 70, target: '100%' },
    { goal: 'Community health programs', progress: 85, target: '1000 communities' },
    { goal: 'Local workforce development', progress: 75, target: '50K jobs' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Sustainability & Responsibility
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90">
            Building a sustainable future for African healthcare through environmental stewardship, social responsibility, and transparent governance.
          </p>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {sustainabilityStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-[var(--pacem-orange)] mb-2">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Stewardship */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Environmental Stewardship</h2>
            <p className="pacem-section-subtitle">
              Leading the healthcare industry in environmental responsibility and climate action
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {environmentalInitiatives.map((initiative, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6">
                  <initiative.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{initiative.title}</h3>
                <p className="text-gray-600 mb-6">{initiative.description}</p>
                
                {/* Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm font-medium text-[var(--pacem-purple)]">{initiative.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-[var(--pacem-purple)] to-[var(--pacem-orange)] h-2 rounded-full transition-all duration-300"
                      style={{ width: `${initiative.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-3">
                  {initiative.initiatives.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[var(--pacem-purple)]" />
                      <span className="text-gray-700 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Responsibility */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Social Responsibility</h2>
            <p className="pacem-section-subtitle">
              Creating positive social impact through healthcare innovation and community engagement
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {socialResponsibility.map((item, index) => (
              <div key={index} className="pacem-card p-8 text-center">
                <div className="pacem-icon-card mb-6 mx-auto">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 mb-6">{item.description}</p>
                <div className="pacem-card p-4 bg-gradient-to-br from-[var(--pacem-purple)] to-[var(--pacem-orange)] text-white">
                  <div className="text-2xl font-bold">{item.metrics}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Governance & Ethics</h2>
            <p className="pacem-section-subtitle">
              Maintaining the highest standards of governance, transparency, and ethical conduct
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {governance.map((item, index) => (
              <div key={index} className="pacem-card p-6">
                <div className="flex items-start space-x-4">
                  <div className="pacem-icon-card">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2030 Goals */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">2030 Sustainability Goals</h2>
            <p className="pacem-section-subtitle">
              Our commitment to achieving ambitious sustainability targets by 2030
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {goals2030.map((goal, index) => (
              <div key={index} className="pacem-card p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{goal.goal}</h3>
                  <span className="text-sm font-medium text-[var(--pacem-purple)]">{goal.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                  <div 
                    className="bg-gradient-to-r from-[var(--pacem-purple)] to-[var(--pacem-orange)] h-3 rounded-full transition-all duration-300"
                    style={{ width: `${goal.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Target: {goal.target}</span>
                  <Target className="w-4 h-4 text-[var(--pacem-orange)]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Join Our Sustainability Journey</h2>
          <p className="text-xl mb-8 opacity-90">
            Partner with us in building a sustainable future for African healthcare. Together, we can create lasting positive impact for people and planet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              <Leaf className="mr-2 w-6 h-6" />
              View Sustainability Report
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Partner with Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sustainability;

