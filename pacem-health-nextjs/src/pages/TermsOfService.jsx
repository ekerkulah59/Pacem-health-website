import React, { useState, useEffect } from 'react';
import { ChevronRight, FileText, Shield, Users, Globe, Scale, AlertTriangle, Phone, Mail, MapPin } from 'lucide-react';

const TermsOfService = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', title: 'Agreement Overview', icon: FileText },
    { id: 'definitions', title: 'Definitions & Scope', icon: Globe },
    { id: 'availability', title: 'Service Availability', icon: Shield },
    { id: 'responsibilities', title: 'User Responsibilities', icon: Users },
    { id: 'intellectual', title: 'Intellectual Property', icon: Scale },
    { id: 'data', title: 'Data Protection', icon: Shield },
    { id: 'modifications', title: 'Service Modifications', icon: AlertTriangle },
    { id: 'financial', title: 'Financial Terms', icon: FileText },
    { id: 'liability', title: 'Limitation of Liability', icon: Scale },
    { id: 'termination', title: 'Termination', icon: AlertTriangle },
    { id: 'disputes', title: 'Dispute Resolution', icon: Scale },
    { id: 'contact', title: 'Contact Information', icon: Phone }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map(section => 
        document.getElementById(section.id)
      ).filter(Boolean);

      const currentSection = sectionElements.find(element => {
        const rect = element.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-orange-500 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-white/10 rounded-full backdrop-blur-sm">
                <Scale className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Terms of Service
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-8">
              Legal framework governing the use of Pacem Health's healthcare technology solutions across Africa
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                <span className="font-semibold">Effective Date:</span> January 1, 2025
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
                <span className="font-semibold">Last Updated:</span> January 1, 2025
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Navigation Sidebar */}
          <div className="lg:w-1/4">
            <div className="sticky top-32 bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Table of Contents</h3>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-purple-100 text-purple-700 border-l-4 border-purple-500'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-4 w-4 flex-shrink-0" />
                      <span className="text-sm font-medium">{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="p-8 space-y-12">
                
                {/* Agreement Overview */}
                <section id="overview" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <FileText className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Agreement Overview</h2>
                  </div>
                  <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                    <p>
                      These Terms of Service constitute a legally binding agreement between you and Pacem Health regarding your use of our healthcare technology solutions, digital platforms, medical equipment, training programs, and related services. By accessing or using any Pacem Health services, you acknowledge that you have read, understood, and agree to be bound by these terms and all applicable laws and regulations.
                    </p>
                    <p>
                      Pacem Health is committed to transforming healthcare across Africa through innovative technology solutions, comprehensive training programs, and strategic partnerships with healthcare providers, government agencies, and international organizations. These Terms of Service establish the framework for our professional relationships while ensuring the highest standards of healthcare service delivery, data protection, and regulatory compliance.
                    </p>
                  </div>
                </section>

                {/* Definitions and Scope */}
                <section id="definitions" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Globe className="h-6 w-6 text-orange-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Definitions and Scope</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-purple-900 mb-4">Service Definitions</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span><strong>Healthcare Technology Solutions:</strong> Medical equipment, diagnostic devices, EHR systems, telemedicine platforms</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span><strong>Digital Platforms:</strong> Web applications, mobile apps, cloud services, digital interfaces</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span><strong>Training Services:</strong> Medical training, simulation learning, certification programs</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span><strong>Professional Services:</strong> Consulting, technical support, system implementation</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-orange-900 mb-4">User Categories</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span><strong>Healthcare Providers:</strong> Hospitals, clinics, health centers, medical practices</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span><strong>Healthcare Professionals:</strong> Doctors, nurses, technicians, administrators</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span><strong>Government Entities:</strong> Health ministries, public health agencies, regulatory bodies</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span><strong>Partner Organizations:</strong> International health organizations, NGOs, academic institutions</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Service Availability */}
                <section id="availability" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Shield className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Service Availability and Performance Standards</h2>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-orange-50 p-6 rounded-xl mb-6">
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                      <div>
                        <div className="text-3xl font-bold text-purple-600 mb-2">99.5%</div>
                        <div className="text-gray-700 font-medium">System Uptime</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                        <div className="text-gray-700 font-medium">Critical Support</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-purple-600 mb-2">15min</div>
                        <div className="text-gray-700 font-medium">Emergency Response</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                    <p>
                      Pacem Health recognizes the critical nature of healthcare technology and commits to maintaining high availability and performance standards for all systems and services. Our healthcare platforms are designed to operate with 99.5% uptime, with comprehensive monitoring, redundancy, and disaster recovery procedures to ensure continuous availability for patient care and health system operations.
                    </p>
                    <p>
                      We implement robust infrastructure management practices including real-time system monitoring, proactive maintenance scheduling, and rapid response procedures for any service disruptions. Our technical teams maintain 24/7 monitoring capabilities with escalation procedures to address critical issues that could impact patient care or health system functionality.
                    </p>
                  </div>
                </section>

                {/* User Responsibilities */}
                <section id="responsibilities" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Users className="h-6 w-6 text-orange-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">User Responsibilities and Acceptable Use</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white border border-purple-200 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-purple-900 mb-4">Healthcare Professional Obligations</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span>Maintain current professional licenses and certifications</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span>Adhere to medical ethics and professional standards</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span>Ensure accurate data entry and appropriate system usage</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-purple-600 mt-1 flex-shrink-0" />
                          <span>Report system issues and patient safety concerns immediately</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div className="bg-white border border-orange-200 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-orange-900 mb-4">Organizational Responsibilities</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span>Maintain appropriate governance structures and policies</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span>Ensure staff receive appropriate system training</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span>Implement data backup and security procedures</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <ChevronRight className="h-4 w-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span>Maintain business continuity planning</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </section>

                {/* Intellectual Property */}
                <section id="intellectual" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Scale className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Intellectual Property Rights and Licensing</h2>
                  </div>
                  
                  <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                    <p>
                      Pacem Health retains all intellectual property rights in our healthcare technology solutions, including software, algorithms, databases, user interfaces, documentation, and related materials. These proprietary assets represent significant investment in research, development, and innovation specifically designed for African healthcare environments.
                    </p>
                    <p>
                      Our proprietary medical algorithms, diagnostic protocols, and clinical decision support tools are protected by intellectual property rights and trade secrets. Users receive limited licenses to use these technologies solely for authorized healthcare purposes in accordance with these Terms of Service.
                    </p>
                  </div>
                </section>

                {/* Data Protection */}
                <section id="data" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Shield className="h-6 w-6 text-orange-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Data Protection and Privacy Compliance</h2>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-orange-50 p-6 rounded-xl mb-6">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-3">
                          <Shield className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">Healthcare Data Processing</h3>
                        <p className="text-sm text-gray-600">Strict compliance with healthcare regulations and data protection laws</p>
                      </div>
                      <div className="text-center">
                        <div className="p-3 bg-orange-100 rounded-full w-fit mx-auto mb-3">
                          <Globe className="h-8 w-8 text-orange-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">Cross-Border Management</h3>
                        <p className="text-sm text-gray-600">Appropriate safeguards for international data transfers</p>
                      </div>
                      <div className="text-center">
                        <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-3">
                          <Users className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">Patient Rights</h3>
                        <p className="text-sm text-gray-600">Comprehensive consent management and privacy controls</p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Information */}
                <section id="contact" className="scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Phone className="h-6 w-6 text-purple-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">Contact Information and Support</h2>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-purple-900 mb-4">Customer Service & Technical Support</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-purple-600" />
                          <span className="text-gray-700">support@pacemhealth.com</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-purple-600" />
                          <span className="text-gray-700">+1-800-PACEM-HELP</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-purple-600 mt-1" />
                          <span className="text-gray-700">24/7 Emergency Support Available</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                      <h3 className="text-xl font-semibold text-orange-900 mb-4">Legal & Compliance</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-orange-600" />
                          <span className="text-gray-700">legal@pacemhealth.com</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-orange-600" />
                          <span className="text-gray-700">+1-800-PACEM-LEGAL</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-orange-600 mt-1" />
                          <span className="text-gray-700">Compliance Office Available</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Footer Notice */}
                <div className="bg-gradient-to-r from-purple-100 to-orange-100 p-6 rounded-xl text-center">
                  <p className="text-gray-700 italic">
                    These Terms of Service reflect Pacem Health's commitment to providing exceptional healthcare technology solutions while maintaining the highest standards of legal compliance, professional service, and user protection. We encourage users to review these terms regularly and contact us with any questions or concerns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;

