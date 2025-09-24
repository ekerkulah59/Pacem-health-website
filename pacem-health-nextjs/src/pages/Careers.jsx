import { Briefcase, Users, Heart, Globe, Award, TrendingUp, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import QuickNavigation from '../components/QuickNavigation';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Careers = () => {
  const quickNavSections = [
    { id: 'hero', title: 'Overview' },
    { id: 'culture', title: 'Our Culture' },
    { id: 'benefits', title: 'Benefits' },
    { id: 'opportunities', title: 'Opportunities' },
    { id: 'process', title: 'Application Process' },
    { id: 'diversity', title: 'Diversity & Inclusion' }
  ];

  const benefits = [
    {
      icon: Heart,
      title: 'Health & Wellness',
      description: 'Comprehensive health insurance, mental health support, and wellness programs for you and your family.',
      features: ['Medical, dental, vision coverage', 'Mental health resources', 'Fitness memberships', 'Wellness stipends']
    },
    {
      icon: TrendingUp,
      title: 'Professional Growth',
      description: 'Continuous learning opportunities, mentorship programs, and career advancement paths.',
      features: ['Learning & development budget', 'Conference attendance', 'Internal mentorship', 'Leadership training']
    },
    {
      icon: Clock,
      title: 'Work-Life Balance',
      description: 'Flexible working arrangements, generous time off, and family-friendly policies.',
      features: ['Flexible work hours', 'Remote work options', 'Generous PTO', 'Parental leave']
    },
    {
      icon: Globe,
      title: 'Global Impact',
      description: 'Work on meaningful projects that transform healthcare across Africa and beyond.',
      features: ['Mission-driven work', 'Community impact', 'Global collaboration', 'Innovation projects']
    }
  ];

  const jobOpenings = [
    {
      title: 'Senior Software Engineer',
      department: 'Technology',
      location: 'Lagos, Nigeria',
      type: 'Full-time',
      skills: ['React', 'Node.js', 'Python', 'AWS'],
      description: 'Lead development of our digital health platform and AI-powered healthcare solutions.'
    },
    {
      title: 'Healthcare Program Manager',
      department: 'Operations',
      location: 'Accra, Ghana',
      type: 'Full-time',
      skills: ['Project Management', 'Healthcare', 'Stakeholder Management', 'Data Analysis'],
      description: 'Manage healthcare implementation programs across multiple African countries.'
    },
    {
      title: 'Business Development Manager',
      department: 'Sales',
      location: 'Nairobi, Kenya',
      type: 'Full-time',
      skills: ['Sales', 'Healthcare Industry', 'Relationship Building', 'Strategic Planning'],
      description: 'Drive business growth and establish partnerships with healthcare organizations.'
    },
    {
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'Remote',
      type: 'Full-time',
      skills: ['Figma', 'User Research', 'Prototyping', 'Healthcare UX'],
      description: 'Design intuitive interfaces for healthcare professionals and patients.'
    }
  ];

  const applicationSteps = [
    {
      step: 1,
      title: 'Apply Online',
      description: 'Submit your application through our careers portal with your resume and cover letter.'
    },
    {
      step: 2,
      title: 'Initial Screening',
      description: 'Our talent team will review your application and conduct an initial phone screening.'
    },
    {
      step: 3,
      title: 'Technical Assessment',
      description: 'Complete a role-specific assessment or case study relevant to the position.'
    },
    {
      step: 4,
      title: 'Team Interviews',
      description: 'Meet with team members and hiring managers through virtual or in-person interviews.'
    },
    {
      step: 5,
      title: 'Final Decision',
      description: 'Receive feedback and, if successful, discuss offer details and next steps.'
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
              <Briefcase className="w-10 h-10" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Careers at Pacem Health
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
              Join our diverse team of innovators, problem-solvers, and healthcare pioneers building the future of healthcare across Africa.
            </p>
          </div>

          {/* Hero Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={200} suffix="+" />
              </span>
              <span className="pacem-stat-label">Team Members</span>
            </div>
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={15} suffix="+" />
              </span>
              <span className="pacem-stat-label">Open Positions</span>
            </div>
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={85} suffix="%" />
              </span>
              <span className="pacem-stat-label">Employee Satisfaction</span>
            </div>
            <div className="pacem-stat-card">
              <span className="pacem-stat-number">
                <AnimatedCounter end={5} />
              </span>
              <span className="pacem-stat-label">Countries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Culture Section */}
      <section id="culture" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Our Culture</h2>
            <p className="pacem-section-subtitle">
              A collaborative environment where innovation thrives and every voice matters
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Where Purpose Meets Passion</h3>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  At Pacem Health, we believe that the best work happens when people are passionate about their mission. Our team is united by a shared commitment to transforming healthcare across Africa, and this purpose drives everything we do.
                </p>
                <p>
                  We foster a culture of innovation, collaboration, and continuous learning. Whether you're a seasoned professional or just starting your career, you'll find opportunities to grow, contribute, and make a meaningful impact on communities across the continent.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full"></div>
                  <span className="text-gray-700">Innovation-driven environment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full"></div>
                  <span className="text-gray-700">Collaborative team culture</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full"></div>
                  <span className="text-gray-700">Continuous learning opportunities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-[var(--pacem-purple)] rounded-full"></div>
                  <span className="text-gray-700">Mission-driven work</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={92} suffix="%" />
                </div>
                <div className="text-sm text-gray-600">Employee Retention</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={4.8} suffix="/5" />
                </div>
                <div className="text-sm text-gray-600">Culture Rating</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={78} suffix="%" />
                </div>
                <div className="text-sm text-gray-600">Internal Promotions</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={25} suffix="+" />
                </div>
                <div className="text-sm text-gray-600">Countries Represented</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Benefits & Perks</h2>
            <p className="pacem-section-subtitle">
              Comprehensive benefits designed to support your well-being and career growth
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 mb-6">{benefit.description}</p>
                <ul className="space-y-2">
                  {benefit.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-[var(--pacem-orange)] rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Opportunities Section */}
      <section id="opportunities" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Open Positions</h2>
            <p className="pacem-section-subtitle">
              Explore current opportunities to join our mission
            </p>
          </div>

          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                      <span className="px-3 py-1 bg-[var(--pacem-purple)] text-white text-sm rounded-full">
                        {job.department}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {job.type}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-4 text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{job.location}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4">{job.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1 bg-orange-100 text-orange-700 text-sm rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-6 lg:mt-0 lg:ml-8">
                    <Button className="pacem-btn-primary">
                      Apply Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">Don't see a role that fits? We're always looking for talented individuals.</p>
            <Button className="pacem-btn-primary">
              Submit General Application
            </Button>
          </div>
        </div>
      </section>

      {/* Application Process Section */}
      <section id="process" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Application Process</h2>
            <p className="pacem-section-subtitle">
              Our streamlined hiring process designed to find the best fit for both you and our team
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[var(--pacem-purple)] to-[var(--pacem-orange)] hidden lg:block"></div>
            
            <div className="space-y-12">
              {applicationSteps.map((step, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`w-full lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8 lg:text-left'}`}>
                    <div className="pacem-card p-6">
                      <div className="text-2xl font-bold text-[var(--pacem-orange)] mb-2">Step {step.step}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 hidden lg:block">
                    <div className="w-8 h-8 bg-[var(--pacem-orange)] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{step.step}</span>
                    </div>
                  </div>
                  
                  <div className="w-full lg:w-1/2 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Diversity & Inclusion Section */}
      <section id="diversity" className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Diversity & Inclusion</h2>
            <p className="pacem-section-subtitle">
              Building a diverse team that reflects the communities we serve
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Strength Through Diversity</h3>
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  We believe that diverse perspectives drive innovation and better outcomes for the communities we serve. Our commitment to diversity and inclusion is reflected in our hiring practices, workplace culture, and leadership development programs.
                </p>
                <p>
                  We actively work to create an environment where everyone feels valued, respected, and empowered to contribute their unique perspectives and experiences to our mission.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={52} suffix="%" />
                </div>
                <div className="text-sm text-gray-600">Women in Leadership</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={25} suffix="+" />
                </div>
                <div className="text-sm text-gray-600">Countries Represented</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={15} suffix="+" />
                </div>
                <div className="text-sm text-gray-600">Languages Spoken</div>
              </div>
              <div className="pacem-card p-6 text-center">
                <div className="text-3xl font-bold text-[var(--pacem-purple)] mb-2">
                  <AnimatedCounter end={68} suffix="%" />
                </div>
                <div className="text-sm text-gray-600">Local Hires</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join us in transforming healthcare across Africa and building a healthier future for all.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              View Open Positions
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Learn More About Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;

