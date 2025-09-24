import Link from 'next/link';

export default function Contact() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background"></div>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Contact Us</h1>
            <div className="hero-text">
              <p>Get in touch with our team for inquiries, support, partnerships, or any questions about our services across Africa and beyond.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-4">How Can We Help You?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">Whether you&apos;re a healthcare provider, government partner, supplier, or community organization, we&apos;re here to support your healthcare initiatives.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-sm font-medium text-gray-600">Support Available</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl font-bold text-purple-600 mb-2">&lt;4hrs</div>
              <div className="text-sm font-medium text-gray-600">Response Time</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
              <div className="text-sm font-medium text-gray-600">African Countries</div>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl font-bold text-purple-600 mb-2">12</div>
              <div className="text-sm font-medium text-gray-600">Languages Supported</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-gray-50 max-w-7xl mx-auto px-6">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">Reach out to us through multiple channels across our global offices</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg mb-6 mx-auto">
                <i className="fas fa-phone text-white text-lg"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Phone Support</h3>
              <div className="space-y-4 mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Africa Regional Office:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">+27 21 456 7890</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Global Headquarters:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">+1 (555) 123-PACEM</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Emergency Hotline:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">+1 (555) 911-HELP</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed text-center">24/7 phone support for urgent healthcare needs and technical emergencies</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg mb-6 mx-auto">
                <i className="fas fa-envelope text-white text-lg"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Email Support</h3>
              <div className="space-y-4 mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">General Inquiries:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">info@pacemhealth.com</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Partnership Opportunities:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">partnerships@pacemhealth.com</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Technical Support:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">support@pacemhealth.com</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed text-center">Email support with typical response within 4 hours during business days</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg mb-6 mx-auto">
                <i className="fas fa-comments text-white text-lg"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">Live Chat & Messaging</h3>
              <div className="space-y-4 mb-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Website Chat:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">Available 16 hours daily</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">WhatsApp Business:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">+27 82 555 PACEM</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-2">
                  <span className="font-medium text-gray-700 text-sm sm:text-base">Languages:</span>
                  <span className="text-purple-600 font-medium text-sm sm:text-base">English, French, Portuguese, Swahili</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed text-center">Real-time chat support in local languages for immediate assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-white max-w-7xl mx-auto px-6">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold text-gray-900 mb-4">Office Locations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">Our regional offices across Africa and global headquarters</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Africa Regional Headquarters</h3>
                <span className="text-purple-600 font-medium text-sm">Cape Town, South Africa</span>
              </div>
              <div className="flex items-start gap-3 mb-6">
                <i className="fas fa-map-marker-alt text-purple-600 mt-1 flex-shrink-0"></i>
                <div className="text-gray-600">
                  <p>Health Innovation Center</p>
                  <p>77 Nelson Mandela Boulevard</p>
                  <p>Cape Town, 8001</p>
                  <p>South Africa</p>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <i className="fas fa-phone text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">+27 21 456 7890</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-envelope text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">africa@pacemhealth.com</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 italic">Serving: Southern & Eastern Africa</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">West Africa Operations</h3>
                <span className="text-purple-600 font-medium text-sm">Accra, Ghana</span>
              </div>
              <div className="flex items-start gap-3 mb-6">
                <i className="fas fa-map-marker-alt text-purple-600 mt-1 flex-shrink-0"></i>
                <div className="text-gray-600">
                  <p>Pacem Health West Africa</p>
                  <p>45 Independence Avenue</p>
                  <p>Accra, GA-456-7890</p>
                  <p>Ghana</p>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <i className="fas fa-phone text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">+233 30 456 7890</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-envelope text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">westafrica@pacemhealth.com</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 italic">Serving: West & Central Africa</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">East Africa Operations</h3>
                <span className="text-purple-600 font-medium text-sm">Nairobi, Kenya</span>
              </div>
              <div className="flex items-start gap-3 mb-6">
                <i className="fas fa-map-marker-alt text-purple-600 mt-1 flex-shrink-0"></i>
                <div className="text-gray-600">
                  <p>Pacem Health East Africa</p>
                  <p>Riverside Drive, Westlands</p>
                  <p>Nairobi, 00100</p>
                  <p>Kenya</p>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <i className="fas fa-phone text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">+254 20 456 7890</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-envelope text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">eastafrica@pacemhealth.com</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 italic">Serving: East Africa & Horn of Africa</p>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg hover:border-purple-500 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Global Headquarters</h3>
                <span className="text-purple-600 font-medium text-sm">Boston, USA</span>
              </div>
              <div className="flex items-start gap-3 mb-6">
                <i className="fas fa-map-marker-alt text-purple-600 mt-1 flex-shrink-0"></i>
                <div className="text-gray-600">
                  <p>Pacem Health Inc.</p>
                  <p>One Health Plaza, Suite 2000</p>
                  <p>Boston, MA 02101</p>
                  <p>United States</p>
                </div>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <i className="fas fa-phone text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">+1 (555) 123-PACEM</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-envelope text-purple-600 w-4 flex-shrink-0"></i>
                  <span className="text-gray-700 font-medium">global@pacemhealth.com</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 italic">Global operations & partnerships</p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="support-channels">
        <div className="container">
          <div className="section-header">
            <h2>Support Channels</h2>
            <p>Multiple ways to get the help you need, when you need it</p>
          </div>
          
          <div className="channels-grid">
            <div className="channel-card">
              <i className="fas fa-life-ring"></i>
              <h3>Technical Support</h3>
              <p>Get help with medical equipment, digital platforms, and technical issues affecting patient care.</p>
              <ul>
                <li>Equipment troubleshooting</li>
                <li>Software support</li>
                <li>Network connectivity issues</li>
                <li>System maintenance</li>
              </ul>
              <Link href="/support/technical-support" className="channel-link">Access Technical Support</Link>
            </div>
            
            <div className="channel-card">
              <i className="fas fa-graduation-cap"></i>
              <h3>Training & Education</h3>
              <p>Access training resources, documentation, and educational materials for healthcare workers.</p>
              <ul>
                <li>Online training modules</li>
                <li>Certification programs</li>
                <li>User guides and manuals</li>
                <li>Best practices documentation</li>
              </ul>
              <Link href="/support/education-training" className="channel-link">View Training Resources</Link>
            </div>
            
            <div className="channel-card">
              <i className="fas fa-handshake"></i>
              <h3>Partnership Support</h3>
              <p>Connect with our partnership team to explore collaboration opportunities and joint initiatives.</p>
              <ul>
                <li>Partnership development</li>
                <li>Joint venture opportunities</li>
                <li>Supplier applications</li>
                <li>Strategic alliances</li>
              </ul>
              <Link href="/partnerships" className="channel-link">Explore Partnerships</Link>
            </div>
            
            <div className="channel-card">
              <i className="fas fa-users-cog"></i>
              <h3>Community Support</h3>
              <p>Join our community forums and connect with other healthcare professionals using our solutions.</p>
              <ul>
                <li>User community forums</li>
                <li>Knowledge sharing</li>
                <li>Peer support networks</li>
                <li>Success story sharing</li>
              </ul>
              <Link href="/community" className="channel-link">Join Community</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Business Inquiries */}
      <section className="business-inquiries">
        <div className="container">
          <div className="section-header">
            <h2>Business Inquiries</h2>
            <p>Connect with the right team for your specific business needs</p>
          </div>
          
          <div className="inquiry-types">
            <div className="inquiry-type">
              <div className="inquiry-header">
                <i className="fas fa-hospital"></i>
                <h3>Healthcare Providers</h3>
              </div>
              <p>Hospitals, clinics, and healthcare systems looking to implement our solutions</p>
              <div className="inquiry-contact">
                <strong>Contact:</strong> <span>providers@pacemhealth.com</span>
              </div>
              <div className="inquiry-contact">
                <strong>Phone:</strong> <span>+27 21 456 7891</span>
              </div>
            </div>
            
            <div className="inquiry-type">
              <div className="inquiry-header">
                <i className="fas fa-flag"></i>
                <h3>Government & NGOs</h3>
              </div>
              <p>Ministries of health, international organizations, and non-governmental organizations</p>
              <div className="inquiry-contact">
                <strong>Contact:</strong> <span>government@pacemhealth.com</span>
              </div>
              <div className="inquiry-contact">
                <strong>Phone:</strong> <span>+27 21 456 7892</span>
              </div>
            </div>
            
            <div className="inquiry-type">
              <div className="inquiry-header">
                <i className="fas fa-truck"></i>
                <h3>Suppliers & Vendors</h3>
              </div>
              <p>Companies interested in becoming suppliers or technology partners</p>
              <div className="inquiry-contact">
                <strong>Contact:</strong> <span>suppliers@pacemhealth.com</span>
              </div>
              <div className="inquiry-contact">
                <strong>Phone:</strong> <span>+27 21 456 7893</span>
              </div>
            </div>
            
            <div className="inquiry-type">
              <div className="inquiry-header">
                <i className="fas fa-newspaper"></i>
                <h3>Media & Press</h3>
              </div>
              <p>Journalists, researchers, and media organizations</p>
              <div className="inquiry-contact">
                <strong>Contact:</strong> <span>media@pacemhealth.com</span>
              </div>
              <div className="inquiry-contact">
                <strong>Phone:</strong> <span>+1 (555) 123-MEDIA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="emergency-contact">
        <div className="container">
          <div className="emergency-alert">
            <div className="alert-icon">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="alert-content">
              <h2>Healthcare Emergency Support</h2>
              <p>For critical healthcare emergencies or urgent technical issues that could impact patient safety, contact our 24/7 emergency response team immediately.</p>
              <div className="emergency-contacts">
                <a href="tel:+1-555-911-HELP" className="emergency-button">
                  <i className="fas fa-phone"></i>
                  Emergency Hotline: +1 (555) 911-HELP
                </a>
                <a href="mailto:emergency@pacemhealth.com" className="emergency-button secondary">
                  <i className="fas fa-envelope"></i>
                  emergency@pacemhealth.com
                </a>
              </div>
              <p className="emergency-note">Available 24/7 with response time under 15 minutes for critical issues</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-700 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold mb-6">Ready to Transform Healthcare Together?</h2>
          <p className="text-xl max-w-4xl mx-auto mb-12 leading-relaxed opacity-95">Whether you&apos;re looking to improve patient outcomes, strengthen health systems, or explore partnership opportunities, we&apos;re here to help. Get in touch today and let&apos;s build a healthier future for Africa together.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link href="/partnership-inquiry" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center gap-2 min-w-[200px] justify-center">
              <span>Start a Partnership</span>
              <i className="fas fa-handshake"></i>
            </Link>
            <Link href="/technical-demo" className="bg-white hover:bg-gray-100 text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex items-center gap-2 min-w-[200px] justify-center">
              <span>Request a Demo</span>
              <i className="fas fa-play"></i>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
