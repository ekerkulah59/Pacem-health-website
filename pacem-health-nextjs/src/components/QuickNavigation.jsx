import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const QuickNavigation = ({ sections = [] }) => {
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const headerOffset = 120;
      const elementPosition = section.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="pacem-quick-nav">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-center space-x-2 overflow-x-auto">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className={`pacem-quick-nav-link whitespace-nowrap ${
                activeSection === section.id ? 'active' : ''
              }`}
            >
              {section.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickNavigation;

