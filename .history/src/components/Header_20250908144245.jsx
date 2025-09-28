import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useTranslation();
  const { language, changeLanguage, isRTL } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.portfolio'), href: '#portfolio' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  const LanguageSwitcher = () => {
    return (
      <div className="flex items-center">
        <button
          onClick={() => changeLanguage('en')}
          className={`px-2 py-1 rounded-l-md ${language === 'en' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          EN
        </button>
        <button
          onClick={() => changeLanguage('ar')}
          className={`px-2 py-1 rounded-r-md ${language === 'ar' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'}`}
        >
          AR
        </button>
      </div>
    );
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
          {/* Logo and Language Switcher - Always on left */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-primary mr-4">Artima</div>
            <div className="hidden md:block">
              <LanguageSwitcher />
            </div>
          </div>
          
          {/* Desktop Navigation - Right side for EN, Left side for AR */}
          <nav className={`hidden md:flex items-center space-x-8 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
            {navItems.map((item, index) => (
              <a 
                key={index} 
                href={item.href}
                className="text-dark hover:text-primary transition-colors"
                style={{ 
                  textAlign: isRTL ? 'right' : 'left',
                  fontFamily: isRTL ? '"Noto Sans Arabic", sans-serif' : 'inherit'
                }}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="md:hidden mr-4">
              <LanguageSwitcher />
            </div>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.nav 
            className="md:hidden mt-4 pb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`flex flex-col space-y-3 ${isRTL ? 'rtl-direction' : ''}`}>
              {navItems.map((item, index) => (
                <a 
                  key={index} 
                  href={item.href}
                  className="text-dark hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                  style={{ 
                    textAlign: isRTL ? 'right' : 'left',
                    fontFamily: isRTL ? '"Noto Sans Arabic", sans-serif' : 'inherit'
                  }}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;