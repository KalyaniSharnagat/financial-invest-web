import React, { useState, useEffect } from 'react';
import { Menu, X, TrendingUp } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isDarkSection, setIsDarkSection] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 50);

      // Detect current section and background color
      const heroSection = document.getElementById('hero');
      const featuresSection = document.getElementById('features');
      const aboutSection = document.getElementById('about');
      const screenshotsSection = document.getElementById('screenshots');
      const contactSection = document.getElementById('contact');

      const sections = [
        { id: 'hero', element: heroSection, isDark: true },
        { id: 'features', element: featuresSection, isDark: false },
        { id: 'about', element: aboutSection, isDark: false },
        { id: 'screenshots', element: screenshotsSection, isDark: false },
        { id: 'contact', element: contactSection, isDark: false }
      ];

      const currentSection = sections.find(section => {
        if (section.element) {
          const rect = section.element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
        setIsDarkSection(currentSection.isDark);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getHeaderStyles = () => {
    if (isScrolled) {
      return isDarkSection
        ? 'bg-white bg-opacity-10 backdrop-blur-lg border-b border-white border-opacity-20 shadow-2xl'
        : 'bg-white bg-opacity-95 backdrop-blur-lg border-b border-gray-200 shadow-lg';
    }
    return 'bg-transparent';
  };

  const getTextColor = (isActive = false) => {
    const baseClasses = 'transition-all font-semibold hover:scale-105 transform duration-300';

    if (isDarkSection) {
      return isActive
        ? `text-cyan-400 ${baseClasses} border-b-2 border-cyan-400 pb-1`
        : `text-white hover:text-cyan-300 ${baseClasses}`;
    } else {
      return isActive
        ? `text-blue-600 ${baseClasses} border-b-2 border-blue-600 pb-1`
        : `text-slate-700 hover:text-slate-900 ${baseClasses}`;
    }
  };

  const getLogoTextColor = () => {
    return 'text-slate-900';
  };

  const getMobileButtonColor = () => {
    return isDarkSection
      ? 'text-white hover:bg-white/10'
      : 'text-slate-700 hover:bg-slate-100';
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${getHeaderStyles()}`}>
      <div className="max-w-7xl mx-auto px-2 xs:px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center py-1.5 xs:py-2 sm:py-3">
          {/* Logo */}
          <div className="flex items-center space-x-3 group">
            <img
              src="/image.png"
              alt="InvestPro Logo"
              className="w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 object-contain group-hover:scale-110 transition-transform duration-300"
            />

          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6 2xl:space-x-8">
            <a href="#hero" className={`${getTextColor(activeSection === 'hero')} text-sm xl:text-base whitespace-nowrap`}>Home</a>
            <a href="#features" className={`${getTextColor(activeSection === 'features')} text-sm xl:text-base whitespace-nowrap`}>Features</a>
            <a href="#about" className={`${getTextColor(activeSection === 'about')} text-sm xl:text-base whitespace-nowrap`}>About</a>
            <a href="#screenshots" className={`${getTextColor(activeSection === 'screenshots')} text-sm xl:text-base whitespace-nowrap`}>Screenshots</a>
            <a href="#contact" className={`${getTextColor(activeSection === 'contact')} text-sm xl:text-base whitespace-nowrap`}>Contact</a>
            <button
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1.5 lg:px-4 lg:py-2 xl:px-6 xl:py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 shadow-lg text-sm xl:text-base whitespace-nowrap"
            >
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-1.5 xs:p-2 rounded-lg transition-colors duration-300 ${getMobileButtonColor()} touch-manipulation`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ?
              <X size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6" /> :
              <Menu size={18} className="xs:w-5 xs:h-5 sm:w-6 sm:h-6" />
            }
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`lg:hidden py-2 xs:py-3 rounded-2xl mt-1.5 xs:mt-2 mx-1 xs:mx-2 border transition-all duration-300 ${isDarkSection
            ? 'bg-white bg-opacity-10 backdrop-blur-lg border-white border-opacity-20'
            : 'bg-white bg-opacity-95 backdrop-blur-lg border-gray-200'
            }`}>
            <nav className="flex flex-col space-y-0.5 xs:space-y-1 px-2 xs:px-4">
              <a href="#hero" className={`py-2.5 xs:py-3 px-2 rounded-lg ${getTextColor(activeSection === 'hero')} text-sm xs:text-base touch-manipulation transition-colors`} onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#features" className={`py-2.5 xs:py-3 px-2 rounded-lg ${getTextColor(activeSection === 'features')} text-sm xs:text-base touch-manipulation transition-colors`} onClick={() => setIsMenuOpen(false)}>Features</a>
              <a href="#about" className={`py-2.5 xs:py-3 px-2 rounded-lg ${getTextColor(activeSection === 'about')} text-sm xs:text-base touch-manipulation transition-colors`} onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#screenshots" className={`py-2.5 xs:py-3 px-2 rounded-lg ${getTextColor(activeSection === 'screenshots')} text-sm xs:text-base touch-manipulation transition-colors`} onClick={() => setIsMenuOpen(false)}>Screenshots</a>
              <a href="#contact" className={`py-2.5 xs:py-3 px-2 rounded-lg ${getTextColor(activeSection === 'contact')} text-sm xs:text-base touch-manipulation transition-colors`} onClick={() => setIsMenuOpen(false)}>Contact</a>
              <div className="pt-2 mt-2 border-t border-gray-200/20">
                <button
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 xs:px-6 py-2.5 xs:py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg text-sm xs:text-base touch-manipulation"
                >
                  Get Started
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;