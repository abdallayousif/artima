import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import useLanguage from '../hooks/useLanguage';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const { isRTL } = useLanguage();

  const navItems = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.portfolio'), href: '#portfolio' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-slate-200"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <div className="relative flex items-center justify-between py-3">
          {/* Left: Logo */}
          <a href="#home" className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <img src="/vite.svg" alt="Artima Logo" className="h-8 w-8" />
            <span className="text-xl font-semibold tracking-tight text-slate-900">Artima</span>
          </a>

          {/* Mobile: language switcher near left side */}
          <div className="md:hidden absolute left-1/2 -translate-x-[35%]">
            <LanguageSwitcher />
          </div>

          {/* Center: Desktop Nav (fixed center, RTL-aware direction) */}
          <nav
            className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-label="Primary"
          >
            <ul className={`flex ${isRTL ? "" : 'flex-row'} items-center gap-8`}> 
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-slate-900/90 hover:text-primary transition-colors text-sm font-medium"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Language switcher and mobile menu button */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden md:inline-flex">
              <LanguageSwitcher />
            </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="order-2 md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 shrink-0"
              aria-label="Toggle navigation"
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
            className="md:hidden pb-4"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className={`flex flex-col items-end text-right gap-3 px-1`}>
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="block py-2 text-slate-900/90 hover:text-primary transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};

export default Header;