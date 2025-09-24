import { 
  Heart, 
  Users, 
  Globe, 
  Award, 
  CheckCircle,
  ArrowRight,
  Target,
  Calendar,
  MapPin,
  DollarSign,
  BookOpen,
  Handshake
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Foundation = () => {
  const foundationStats = [
    { number: 50, suffix: '+', label: 'Programs Launched' },
    { number: 25, suffix: '', label: 'Countries Reached' },
    { number: 2, suffix: 'M+', label: 'Lives Impacted' },
    { number: 150, suffix: '+', label: 'Partner Organizations' }
  ];

  const programs = [
    {
      title: 'Healthcare Access Initiative',
      description: 'Expanding healthcare access to underserved communities across rural Africa',
      countries: ['Kenya', 'Uganda', 'Tanzania', 'Rwanda'],
      impact: '500K+ people served',
      status: 'Active'
    },
    {
      title: 'Medical Training Scholarships',
      description: 'Supporting the next generation of African healthcare professionals',
      countries: ['Nigeria', 'Ghana', 'Senegal', 'Mali'],
      impact: '2,500+ students supported',
      status: 'Active'
    },
    {
      title: 'Emergency Response Network',
      description: 'Building rapid response capabilities for health emergencies',
      countries: ['DRC', 'Chad', 'CAR', 'Sudan'],
      impact: '50+ emergency responses',
      status: 'Expanding'
    }
  ];

  const partnerships = [
    {
      category: 'International Organizations',
      partners: ['WHO', 'UNICEF', 'World Bank', 'African Union']
    },
    {
      category: 'Academic Institutions',
      partners: ['University of Cape Town', 'Makerere University', 'University of Ghana', 'Cairo University']
    },
    {
      category: 'Local NGOs',
      partners: ['Partners in Health', 'Médecins Sans Frontières', 'AMREF Health Africa', 'PATH']
    },
    {
      category: 'Government Agencies',
      partners: ['Ministry of Health Kenya', 'Ghana Health Service', 'Rwanda Biomedical Centre', 'PEPFAR']
    }
  ];

  const getInvolvedOptions = [
    {
      icon: DollarSign,
      title: 'Make a Donation',
      description: 'Support our programs with a financial contribution',
      action: 'Donate Now'
    },
    {
      icon: Users,
      title: 'Volunteer',
      description: 'Join our team of dedicated volunteers',
      action: 'Apply to Volunteer'
    },
    {
      icon: Handshake,
      title: 'Partner with Us',
      description: 'Collaborate on healthcare initiatives',
      action: 'Become a Partner'
    },
    {
      icon: BookOpen,
      title: 'Grant Applications',
      description: 'Apply for foundation grants and funding',
      action: 'Apply for Grants'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Pacem Health Foundation
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90">
            Advancing health equity across Africa through strategic partnerships, innovative programs, and sustainable community-driven solutions.
          </p>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {foundationStats.map((stat, index) => (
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

      {/* Our Mission */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                The Pacem Health Foundation is dedicated to creating lasting change in African healthcare systems through strategic investments, capacity building, and innovative partnerships.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We believe that sustainable healthcare transformation requires community ownership, local leadership, and long-term commitment to building resilient health systems.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Community-driven healthcare solutions</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Sustainable capacity building programs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-[var(--pacem-purple)]" />
                  <span className="text-gray-700">Strategic partnerships for maximum impact</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="pacem-card p-6 text-center">
                <Heart className="w-12 h-12 text-[var(--pacem-purple)] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Health Equity</h3>
                <p className="text-gray-600">Ensuring equal access to quality healthcare for all</p>
              </div>
              <div className="pacem-card p-6 text-center">
                <Globe className="w-12 h-12 text-[var(--pacem-orange)] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Global Impact</h3>
                <p className="text-gray-600">Creating ripple effects across African communities</p>
              </div>
              <div className="pacem-card p-6 text-center">
                <Users className="w-12 h-12 text-[var(--pacem-purple)] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Community Focus</h3>
                <p className="text-gray-600">Empowering local communities to lead change</p>
              </div>
              <div className="pacem-card p-6 text-center">
                <Award className="w-12 h-12 text-[var(--pacem-orange)] mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Excellence</h3>
                <p className="text-gray-600">Maintaining highest standards in all programs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Programs */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Our Programs</h2>
            <p className="pacem-section-subtitle">
              Comprehensive initiatives addressing critical healthcare challenges across Africa
            </p>
          </div>

          <div className="space-y-8">
            {programs.map((program, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2">
                    <div className="flex items-center space-x-3 mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{program.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        program.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {program.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-6">{program.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {program.countries.map((country, idx) => (
                        <span key={idx} className="px-3 py-1 bg-[var(--pacem-purple)] bg-opacity-10 text-[var(--pacem-purple)] rounded-full text-sm">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="pacem-card p-6 bg-gradient-to-br from-[var(--pacem-purple)] to-[var(--pacem-orange)] text-white">
                      <Target className="w-8 h-8 mx-auto mb-3" />
                      <div className="text-2xl font-bold mb-2">{program.impact}</div>
                      <div className="text-sm opacity-90">Total Impact</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Our Partners</h2>
            <p className="pacem-section-subtitle">
              Collaborating with leading organizations to maximize our impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {partnerships.map((partnership, index) => (
              <div key={index} className="pacem-card p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{partnership.category}</h3>
                <div className="space-y-3">
                  {partnership.partners.map((partner, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[var(--pacem-purple)]" />
                      <span className="text-gray-700">{partner}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Get Involved</h2>
            <p className="pacem-section-subtitle">
              Join us in transforming healthcare across Africa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {getInvolvedOptions.map((option, index) => (
              <div key={index} className="pacem-card p-6 text-center">
                <div className="pacem-icon-card mb-4 mx-auto">
                  <option.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{option.title}</h3>
                <p className="text-gray-600 mb-6">{option.description}</p>
                <Button className="pacem-btn-primary w-full">
                  {option.action}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join the Pacem Health Foundation in creating lasting change across African healthcare systems. Together, we can build a healthier future for all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              <Heart className="mr-2 w-6 h-6" />
              Support Our Mission
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Learn More About Our Work
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Foundation;

