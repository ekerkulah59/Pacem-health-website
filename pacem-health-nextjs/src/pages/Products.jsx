import { 
  Stethoscope, 
  Package, 
  Monitor, 
  Pill, 
  Scissors, 
  Baby, 
  Video, 
  Wrench, 
  TestTube, 
  Database, 
  Truck, 
  GraduationCap,
  CheckCircle,
  ArrowRight,
  Users,
  FileText,
  Shield,
  Eye,
  UserCheck,
  Crown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import '../App.css';

const Products = () => {
  const mainCategories = [
    {
      icon: Stethoscope,
      title: 'Medical Equipment',
      description: 'Advanced diagnostic and treatment equipment for hospitals, clinics, and healthcare facilities across Africa.',
      subcategories: ['Clinic & Hospital Equipment', 'Imaging Systems', 'Patient Monitoring', 'Emergency & Mobile Units'],
      buttonText: 'Explore Equipment',
      buttonColor: 'purple'
    },
    {
      icon: Package,
      title: 'Supplies & Consumables',
      description: 'Essential medical supplies and disposables to keep healthcare facilities running smoothly and efficiently.',
      subcategories: ['Pharmaceutical Supply', 'Medical-Surgical', 'Parts & Accessories', 'Lab & Testing Solutions'],
      buttonText: 'View Supplies',
      buttonColor: 'orange'
    },
    {
      icon: Monitor,
      title: 'Digital Health Solutions',
      description: 'Innovative healthcare technology platforms that transform care delivery and improve patient outcomes.',
      subcategories: ['Digital Health Platforms', 'Telehealth & Diagnostics', 'Training & Workforce Kits', 'Healthcare IT'],
      buttonText: 'Discover Digital',
      buttonColor: 'purple'
    }
  ];

  const completePortfolio = [
    {
      icon: Stethoscope,
      title: 'Clinic & Hospital Equipment',
      description: 'Essential medical equipment for primary care facilities and hospitals'
    },
    {
      icon: Pill,
      title: 'Pharmaceutical Supply',
      description: 'Reliable pharmaceutical distribution and supply chain management'
    },
    {
      icon: Scissors,
      title: 'Medical-Surgical',
      description: 'Surgical instruments and medical devices for clinical procedures'
    },
    {
      icon: Baby,
      title: 'Maternal & Infant Care',
      description: 'Specialized equipment and supplies for maternal and child health'
    },
    {
      icon: Video,
      title: 'Telehealth & Diagnostics',
      description: 'Remote healthcare delivery and diagnostic solutions'
    },
    {
      icon: Wrench,
      title: 'Parts & Accessories',
      description: 'Replacement parts and accessories for medical equipment'
    },
    {
      icon: TestTube,
      title: 'Lab & Testing Solutions',
      description: 'Laboratory equipment and diagnostic testing solutions'
    },
    {
      icon: Database,
      title: 'Digital Health Platforms',
      description: 'Integrated digital health systems and electronic health records'
    },
    {
      icon: Truck,
      title: 'Emergency & Mobile Units',
      description: 'Mobile healthcare units and emergency response equipment'
    },
    {
      icon: GraduationCap,
      title: 'Training & Workforce Kits',
      description: 'Healthcare training programs and workforce development solutions'
    }
  ];

  const accessLevels = [
    {
      icon: Eye,
      title: 'Public Access',
      description: 'Basic product information and general specifications available to all visitors.',
      features: [
        'Product categories overview',
        'General specifications',
        'Contact information',
        'Catalog request forms'
      ],
      buttonText: 'Request Catalog',
      buttonStyle: 'outline'
    },
    {
      icon: UserCheck,
      title: 'Registered User',
      description: 'Enhanced product details and technical specifications for registered healthcare professionals.',
      features: [
        'Detailed product specifications',
        'Technical documentation',
        'Training materials',
        'Support resources',
        'Product comparison tools'
      ],
      buttonText: 'Register Now',
      buttonStyle: 'secondary'
    },
    {
      icon: Crown,
      title: 'Partner Portal',
      description: 'Full access to pricing, inventory, and ordering systems for authorized partners.',
      features: [
        'Real-time pricing',
        'Inventory availability',
        'Online ordering system',
        'Order tracking',
        'Dedicated support',
        'Custom configurations'
      ],
      buttonText: 'Partner Login',
      buttonStyle: 'primary'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pacem-hero">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-8">
            Medical Solutions for Every Need
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto opacity-90">
            Discover our comprehensive range of medical equipment and supplies designed to enhance healthcare delivery across Africa and beyond.
          </p>
        </div>
      </section>

      {/* Our Product Categories */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Our Product Categories</h2>
            <p className="pacem-section-subtitle">
              From essential equipment to cutting-edge digital care, Pacem Health delivers what healthcare systems need to thrive.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mainCategories.map((category, index) => (
              <div key={index} className="pacem-card p-8">
                <div className={`pacem-icon-card mb-6 ${category.buttonColor === 'orange' ? 'bg-[var(--pacem-orange)] bg-opacity-10' : ''}`}>
                  <category.icon className={`w-8 h-8 ${category.buttonColor === 'orange' ? 'text-[var(--pacem-orange)]' : ''}`} />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{category.title}</h3>
                <p className="text-gray-600 mb-6">{category.description}</p>
                
                <div className="space-y-3 mb-8">
                  {category.subcategories.map((sub, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className={`w-5 h-5 ${category.buttonColor === 'orange' ? 'text-[var(--pacem-orange)]' : 'text-[var(--pacem-purple)]'}`} />
                      <span className="text-gray-700">{sub}</span>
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

      {/* Complete Product Portfolio */}
      <section className="pacem-section bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Complete Product Portfolio</h2>
            <p className="pacem-section-subtitle">
              Comprehensive healthcare solutions covering every aspect of medical care delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completePortfolio.map((product, index) => (
              <div key={index} className="pacem-card p-6 hover:shadow-lg transition-shadow">
                <div className="pacem-icon-card mb-4">
                  <product.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{product.title}</h3>
                <p className="text-gray-600 text-sm">{product.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Access Levels */}
      <section className="pacem-section">
        <div className="max-w-7xl mx-auto">
          <div className="pacem-section-header">
            <h2 className="pacem-section-title">Product Access Levels</h2>
            <p className="pacem-section-subtitle">
              Choose the access level that best fits your organization's needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {accessLevels.map((level, index) => (
              <div key={index} className="pacem-card p-8">
                <div className="pacem-icon-card mb-6">
                  <level.icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{level.title}</h3>
                <p className="text-gray-600 mb-6">{level.description}</p>
                
                <div className="space-y-3 mb-8">
                  {level.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-[var(--pacem-purple)]" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className={`w-full ${
                  level.buttonStyle === 'primary' ? 'pacem-btn-primary' :
                  level.buttonStyle === 'secondary' ? 'pacem-btn-secondary' :
                  'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}>
                  {level.buttonText}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="pacem-section pacem-gradient text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Need Help Finding the Right Solution?</h2>
          <p className="text-xl mb-8 opacity-90">
            Our team of experts is here to help you find the perfect medical equipment and supplies for your needs.
          </p>
          <Button className="pacem-btn-primary text-lg px-8 py-4">
            Contact Our Team
            <ArrowRight className="ml-2 w-6 h-6" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Products;

