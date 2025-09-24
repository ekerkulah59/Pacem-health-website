import { 
  GraduationCap, 
  Award, 
  Settings, 
  Thermometer, 
  Monitor, 
  RefreshCw, 
  CheckCircle,
  ArrowRight,
  ShoppingCart,
  Package,
  Users,
  Clock,
  Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedCounter from '../components/AnimatedCounter';
import '../App.css';

const Shop = () => {
  const shopStats = [
    { number: 2500, suffix: '', label: 'Products Available' },
    { number: 15, suffix: '', label: 'Countries Served' },
    { number: 95, suffix: '%', label: 'Customer Satisfaction' },
    { number: 24, suffix: '', label: 'Hour Support' }
  ];

  const shopCategories = [
    {
      icon: GraduationCap,
      title: 'Training Kits & Simulation Tools',
      description: 'Comprehensive training equipment and simulation tools designed to build healthcare capacity and improve clinical skills.',
      features: [
        'Medical simulation mannequins',
        'Skills training kits',
        'Educational resources',
        'Hands-on learning tools'
      ],
      buttonText: 'Explore Training Tools',
      buttonColor: 'orange'
    },
    {
      icon: Award,
      title: 'Certifications & Career Advancement',
      description: 'Professional certification programs and career development resources to advance healthcare careers across Africa.',
      features: [
        'Professional certifications',
        'Continuing education',
        'Career development programs',
        'Skills assessment tools'
      ],
      buttonText: 'View Certifications',
      buttonColor: 'orange'
    },
    {
      icon: Settings,
      title: 'Parts & Accessories',
      description: 'Genuine replacement parts, accessories, and consumables to keep your medical equipment running at peak performance.',
      features: [
        'Genuine replacement parts',
        'Medical accessories',
        'Consumables & supplies',
        'Maintenance kits'
      ],
      buttonText: 'Browse Parts',
      buttonColor: 'orange'
    },
    {
      icon: Thermometer,
      title: 'Cold Chain & Transport Supplies',
      description: 'Temperature-controlled storage and transport solutions to maintain the integrity of vaccines and medical supplies.',
      features: [
        'Cold storage equipment',
        'Transport containers',
        'Temperature monitoring',
        'Logistics solutions'
      ],
      buttonText: 'Explore Cold Chain',
      buttonColor: 'purple'
    },
    {
      icon: Monitor,
      title: 'Digital Health & Data Tools',
      description: 'Cutting-edge digital health platforms, data analytics tools, and software solutions for modern healthcare delivery.',
      features: [
        'Digital health platforms',
        'Data analytics tools',
        'EHR systems',
        'Telemedicine solutions'
      ],
      buttonText: 'View Digital Tools',
      buttonColor: 'purple'
    },
    {
      icon: RefreshCw,
      title: 'Refurbished Equipment',
      description: 'Certified refurbished medical equipment offering quality healthcare solutions at accessible prices for all facilities.',
      features: [
        'Certified refurbished equipment',
        'Quality assurance testing',
        'Warranty coverage',
        'Cost-effective solutions'
      ],
      buttonText: 'Browse Refurbished',
      buttonColor: 'purple'
    }
  ];

  const whyShopWithUs = [
    {
      icon: Package,
      title: 'Quality Guaranteed',
      description: 'All products undergo rigorous quality testing and certification processes.'
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: 'Our healthcare specialists provide guidance throughout your purchase journey.'
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Efficient logistics network ensures timely delivery across Africa.'
    },
    {
      icon: Star,
      title: 'Trusted by Thousands',
      description: 'Over 2,500 healthcare facilities trust our solutions and services.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Shop Pacem Health Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90">
            Discover our comprehensive marketplace of healthcare solutions, training resources, and equipment designed to strengthen health systems across Africa and beyond.
          </p>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {shopStats.map((stat, index) => (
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

      {/* Shop by Category */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Shop by Category</h2>
            <p className="pacem-section-subtitle">
              Explore our comprehensive range of healthcare solutions, training resources, and equipment tailored for African health systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shopCategories.map((category, index) => (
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

      {/* Why Shop With Us */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Why Shop With Pacem Health</h2>
            <p className="pacem-section-subtitle">
              Experience the difference of working with Africa's leading healthcare solutions provider
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyShopWithUs.map((benefit, index) => (
              <div key={index} className="pacem-card p-6 text-center">
                <div className="pacem-icon-card mb-4 mx-auto">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Featured Products</h2>
            <p className="pacem-section-subtitle">
              Discover our most popular healthcare solutions and equipment
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="pacem-card p-6">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <GraduationCap className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Advanced Training Simulator</h3>
              <p className="text-gray-600 mb-4">High-fidelity medical training simulator for emergency procedures</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-[var(--pacem-purple)]">$12,500</span>
                <Button className="pacem-btn-primary">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>

            <div className="pacem-card p-6">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <Thermometer className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Cold Chain Storage Unit</h3>
              <p className="text-gray-600 mb-4">Professional vaccine storage with temperature monitoring</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-[var(--pacem-purple)]">$8,750</span>
                <Button className="pacem-btn-primary">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>

            <div className="pacem-card p-6">
              <div className="bg-gray-200 h-48 rounded-lg mb-4 flex items-center justify-center">
                <Monitor className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Digital Health Platform</h3>
              <p className="text-gray-600 mb-4">Complete EHR system with telemedicine capabilities</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-[var(--pacem-purple)]">$15,000</span>
                <Button className="pacem-btn-primary">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Healthcare System?</h2>
          <p className="text-xl mb-8 opacity-90">
            Get personalized recommendations and quotes for your healthcare facility's specific needs. Our experts are ready to help you find the right solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="pacem-btn-primary text-lg px-8 py-4">
              <ShoppingCart className="mr-2 w-6 h-6" />
              Start Shopping
            </Button>
            <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-[var(--pacem-purple)]">
              Get Expert Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;

