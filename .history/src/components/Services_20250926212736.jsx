import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ServiceCarousel = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});

  const services = [
    {
      id: 1,
      icon: "🌐",
      title: t('services.webDesign.title'),
      description: t('services.webDesign.description'),
      backgroundImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80",
      backgroundColor: "bg-gradient-to-br from-blue-600 to-purple-700"
    },
    {
      id: 2,
      icon: "📈",
      title: t('services.digitalMarketing.title'),
      description: t('services.digitalMarketing.description'),
      backgroundImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      backgroundColor: "bg-gradient-to-br from-green-600 to-teal-700"
    },
    {
      id: 3,
      icon: "🎬",
      title: t('services.motionGraphics.title'),
      description: t('services.motionGraphics.description'),
      backgroundImage: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      backgroundColor: "bg-gradient-to-br from-purple-600 to-pink-700"
    },
    {
      id: 4,
      icon: "💻",
      title: "Mobile Development",
      description: "Custom mobile applications for iOS and Android platforms with modern UI/UX design.",
      backgroundImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      backgroundColor: "bg-gradient-to-br from-orange-600 to-red-700"
    },
    {
      id: 5,
      icon: "🔧",
      title: "Technical Support",
      description: "24/7 technical support and maintenance services for all your digital solutions.",
      backgroundImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      backgroundColor: "bg-gradient-to-br from-indigo-600 to-blue-700"
    },
    {
      id: 6,
      icon: "📊",
      title: "Analytics & Insights",
      description: "Data-driven insights and analytics to optimize your business performance.",
      backgroundImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      backgroundColor: "bg-gradient-to-br from-cyan-600 to-blue-700"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % services.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + services.length) % services.length);
  };

  const handleImageError = (serviceId) => {
    setImageErrors(prev => ({ ...prev, [serviceId]: true }));
  };

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="services" className="relative w-full h-screen overflow-hidden">
      <div className="relative w-full h-full">
        {services.map((service, index) => {
          const isActive = index === currentIndex;
          const isNext = index === (currentIndex + 1) % services.length;
          const isPrev = index === (currentIndex - 1 + services.length) % services.length;
          
          let positionClass = '';
          if (isActive) {
            positionClass = 'left-0 top-0 w-full h-full transform-none rounded-none shadow-none opacity-100';
          } else if (isNext) {
            positionClass = 'left-1/2 top-1/2 transform -translate-y-1/2 w-52 h-80 md:w-64 md:h-96 lg:w-80 lg:h-[24rem]';
          } else if (isPrev) {
            positionClass = 'left-1/2 top-1/2 transform -translate-y-1/2 -translate-x-full w-52 h-80 md:w-64 md:h-96 lg:w-80 lg:h-[24rem]';
          } else {
            positionClass = 'left-1/2 top-1/2 transform -translate-y-1/2 w-52 h-80 md:w-64 md:h-96 lg:w-80 lg:h-[24rem] opacity-0';
          }

          return (
            <motion.div
              key={service.id}
              className={`absolute ${positionClass} ${isActive ? 'bg-cover' : 'bg-cover'} bg-center rounded-2xl shadow-2xl transition-all duration-300 ease-in-out ${service.backgroundColor}`}
              style={{
                backgroundImage: imageErrors[service.id] ? 'none' : `url(${service.backgroundImage})`,
                backgroundSize: isActive ? 'cover' : 'cover',
                backgroundPosition: 'center center',
                backgroundRepeat: 'no-repeat',
                boxShadow: isActive ? 'none' : 'inset 0 20px 30px rgba(255,255,255,0.3)'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: isActive ? 1 : (index === currentIndex + 1 ? 0.8 : 0.3) }}
              transition={{ duration: 0.75 }}
            >
              {/* Hidden image for error handling */}
              <img 
                src={service.backgroundImage} 
                alt="" 
                className="hidden"
                onError={() => handleImageError(service.id)}
              />
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-2xl"></div>
              
              {/* Content */}
              <div className={`absolute top-1/2 left-12 transform -translate-y-1/2 text-white max-w-md ${
                isActive ? 'opacity-100' : 'opacity-0 hidden'
              }`}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.75, delay: 0.3 }}
                >
                  <div className="text-6xl mb-4">{service.icon}</div>
                  <h2 className="text-4xl md:text-5xl font-black uppercase mb-4 tracking-wide">
                    {service.title}
                  </h2>
                  <p className="text-lg md:text-xl leading-relaxed mb-8 text-gray-200">
                    {service.description}
                  </p>
                  <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:text-black transition-all duration-300 font-semibold">
                    Learn More
                  </button>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation */}
      <nav className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex space-x-4">
        <button
          onClick={prevSlide}
          className="bg-white bg-opacity-50 text-black p-3 rounded-full border-2 border-black border-opacity-60 hover:bg-opacity-30 transition-all duration-300"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="bg-white bg-opacity-50 text-black p-3 rounded-full border-2 border-black border-opacity-60 hover:bg-opacity-30 transition-all duration-300"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </nav>

      {/* Dots indicator */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {services.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-white scale-125' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

const Services = () => {
  const { t } = useTranslation();

  return (
    <div className="relative">
      <motion.h2 
        className="absolute top-8 left-1/2 transform -translate-x-1/2 text-4xl md:text-5xl font-bold text-white text-center z-20"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        {t('services.title')}
      </motion.h2>
      <ServiceCarousel />
    </div>
  );
};

export default Services;