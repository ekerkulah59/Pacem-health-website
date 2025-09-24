import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, ShoppingCart, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-2">
            <nav className="hidden md:flex space-x-6 text-sm">
              <Link to="/careers" className="text-gray-600 hover:text-[var(--pacem-purple)] transition-colors">
                Careers
              </Link>
              <Link to="/investors" className="text-gray-600 hover:text-[var(--pacem-purple)] transition-colors">
                Investors
              </Link>
              <Link to="/suppliers" className="text-gray-600 hover:text-[var(--pacem-purple)] transition-colors">
                Suppliers
              </Link>
              <Link to="/contact" className="text-gray-600 hover:text-[var(--pacem-purple)] transition-colors">
                Contact us
              </Link>
            </nav>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="p-2">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <User className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <ShoppingCart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-[var(--pacem-purple)]">
              Pacem Health
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              <Link to="/products" className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors">
                Products
              </Link>
              <Link to="/services" className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors">
                Services
              </Link>
              <Link to="/support" className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors">
                Support
              </Link>
              <Link to="/shop" className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors">
                Shop
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors">
                About Us
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden p-2"
              onClick={toggleMobileMenu}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-4">
                <Link 
                  to="/products" 
                  className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Products
                </Link>
                <Link 
                  to="/services" 
                  className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Services
                </Link>
                <Link 
                  to="/support" 
                  className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Support
                </Link>
                <Link 
                  to="/shop" 
                  className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Shop
                </Link>
                <Link 
                  to="/about" 
                  className="text-gray-700 hover:text-[var(--pacem-purple)] font-medium transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About Us
                </Link>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;

