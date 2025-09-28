import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import useLanguage from '../hooks/useLanguage';

const TeamCarousel = () => {
  const { t } = useTranslation();
  const { isRTL } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const teamMembers = [
    { 
      name: "Emily Kim", 
      role: t('about.team.founder'),
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    { 
      name: "Michael Steward", 
      role: t('about.team.creativeDirector'),
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    { 
      name: "Emma Rodriguez", 
      role: t('about.team.leadDeveloper'),
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww"
    },
    { 
      name: "Julia Gimmel", 
      role: t('about.team.uxDesigner'),
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZmVzc2lvbmFsJTIwcGVvcGxlfGVufDB8fDB8fHww"
    },
    { 
      name: "Lisa Anderson", 
      role: t('about.team.marketingManager'),
      image: "https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2Zlc3Npb25hbCUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    { 
      name: "James Wilson", 
      role: t('about.team.productManager'),
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=3687&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
  ];

  const getCardPosition = (index) => {
    const offset = (index - currentIndex + teamMembers.length) % teamMembers.length;
    
    if (offset === 0) return 'center';
    if (offset === 1) return 'right-1';
    if (offset === 2) return 'right-2';
    if (offset === teamMembers.length - 1) return 'left-1';
    if (offset === teamMembers.length - 2) return 'left-2';
    return 'hidden';
  };

  const getCardStyles = (position) => {
    const baseStyles = "absolute w-64 h-96 md:w-72 md:h-[28rem] bg-white rounded-2xl overflow-hidden shadow-xl cursor-pointer transition-all duration-800 ease-out";
    
    const positionStyles = {
      'center': "z-10 scale-110 transform-gpu",
      'left-1': "z-5 -translate-x-48 md:-translate-x-56 scale-90 opacity-90 transform-gpu",
      'left-2': "z-1 -translate-x-96 md:-translate-x-[28rem] scale-80 opacity-70 transform-gpu",
      'right-1': "z-5 translate-x-48 md:translate-x-56 scale-90 opacity-90 transform-gpu",
      'right-2': "z-1 translate-x-96 md:translate-x-[28rem] scale-80 opacity-70 transform-gpu",
      'hidden': "opacity-0 pointer-events-none"
    };

    return `${baseStyles} ${positionStyles[position]}`;
  };

  const updateCarousel = (newIndex) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentIndex((newIndex + teamMembers.length) % teamMembers.length);
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 800);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        updateCarousel(currentIndex - 1);
      } else if (e.key === 'ArrowRight') {
        updateCarousel(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isAnimating]);

  // Auto-rotate (optional)
  useEffect(() => {
    const interval = setInterval(() => {
      updateCarousel(currentIndex + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div className="w-full py-20 bg-gradient-to-b from-blue-50 to-white">
      {/* Title */}
      <motion.h1 
        className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-center mb-20 tracking-tighter"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <span className="bg-gradient-to-b from-blue-900/35 to-transparent bg-clip-text text-transparent">
          {t('about.teamTitle')}
        </span>
      </motion.h1>

      {/* Carousel Container */}
      <div className="relative max-w-7xl mx-auto px-4">
        {/* Navigation Arrows */}
        <button 
          onClick={() => updateCarousel(currentIndex - 1)}
          className={`absolute top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-blue-900/60 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:bg-blue-900/80 hover:scale-110 ${
            isRTL ? 'right-4 md:right-8' : 'left-4 md:left-8'
          }`}
        >
          <span className={`transform ${isRTL ? 'rotate-180' : ''} pb-1`}>‹</span>
        </button>

        <button 
          onClick={() => updateCarousel(currentIndex + 1)}
          className={`absolute top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-blue-900/60 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:bg-blue-900/80 hover:scale-110 ${
            isRTL ? 'left-4 md:left-8' : 'right-4 md:right-8'
          }`}
        >
          <span className={`transform ${isRTL ? 'rotate-180' : ''} pb-1`}>›</span>
        </button>

        {/* Carousel Track */}
        <div className="relative h-96 md:h-[28rem] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {teamMembers.map((member, index) => {
              const position = getCardPosition(index);
              if (position === 'hidden') return null;

              return (
                <motion.div
                  key={index}
                  className={getCardStyles(position)}
                  onClick={() => updateCarousel(index)}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className={`w-full h-full object-cover transition-all duration-800 ${
                      position === 'center' ? 'filter-none' : 'filter grayscale'
                    }`}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Member Info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-3 relative inline-block">
              {teamMembers[currentIndex].name}
              <span className="absolute top-full left-1/2 transform -translate-x-1/2 w-20 h-0.5 bg-blue-900 mt-2"></span>
            </h2>
            <p className="text-gray-600 text-lg md:text-xl font-medium uppercase tracking-wider opacity-80">
              {teamMembers[currentIndex].role}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {teamMembers.map((_, index) => (
            <button
              key={index}
              onClick={() => updateCarousel(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-blue-900 scale-125' 
                  : 'bg-blue-900/20 hover:bg-blue-900/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamCarousel;