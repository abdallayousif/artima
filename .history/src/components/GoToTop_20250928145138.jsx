import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const GoToTop = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  // Show button when page is scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Button animation variants
  const buttonVariants = {
    hidden: {
      opacity: 0,
      scale: 0,
      y: 100,
      rotate: isRTL ? 90 : -90
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    hover: {
      scale: 1.1,
      y: -5,
      rotate: isRTL ? -5 : 5,
      boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
      transition: {
        duration: 0.3
      }
    },
    tap: {
      scale: 0.9,
      transition: {
        duration: 0.1
      }
    }
  };

  // Floating animation for continuous attention
  const floatingVariants = {
    float: {
      y: [0, -8, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          className={`fixed z-50 w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-primary to-blue-600 text-white shadow-2xl border-2 border-white/20 backdrop-blur-sm transform-gpu preserve-3d ${
            isRTL ? 'left-6 md:left-8' : 'right-6 md:right-8'
          } bottom-6 md:bottom-8`}
          variants={buttonVariants}
          initial="hidden"
          animate={["visible", "float"]}
          exit="hidden"
          whileHover="hover"
          whileTap="tap"
          onClick={scrollToTop}
          aria-label={t('goToTop.ariaLabel')}
        >
          {/* Main arrow icon */}
          <motion.div
            className="flex items-center justify-center"
            whileHover={{ y: -2 }}
          >
            <svg 
              className="w-6 h-6 md:w-7 md:h-7" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M5 15l7-7 7 7" 
              />
            </svg>
          </motion.div>

          {/* Pulse effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-primary/30"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* Tooltip */}
          <motion.div
            className={`absolute bottom-full mb-2 hidden md:block ${
              isRTL ? 'right-0' : 'left-0'
            }`}
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            whileHover={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <div className={`bg-gray-900 text-white text-xs py-1 px-2 rounded-lg whitespace-nowrap ${
              isRTL ? 'mr-2' : 'ml-2'
            }`}>
              {t('goToTop.tooltip')}
              <div className={`absolute top-full ${
                isRTL ? 'right-3' : 'left-3'
              } w-2 h-2 bg-gray-900 transform rotate-45 -mt-1`} />
            </div>
          </motion.div>

          {/* Progress indicator (optional) */}
          <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <motion.circle
              cx="50"
              cy="50"
              r="48"
              stroke="currentColor"
              strokeWidth="2"
              fill="transparent"
              strokeDasharray="301.59"
              strokeDashoffset="301.59"
              initial={{ strokeDashoffset: 301.59 }}
              animate={{ 
                strokeDashoffset: 301.59 * (1 - Math.min(window.pageYOffset / (document.body.scrollHeight - window.innerHeight), 1))
              }}
              transition={{ duration: 0.3 }}
              className="text-white/30"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default GoToTop;