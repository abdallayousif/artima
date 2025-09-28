import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Carousel = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = [
    {
      id: 1,
      icon: "🌐",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2015&q=80",
      title: t('services.webDesign.title'),
      description: t('services.webDesign.description'),
      backgroundColor: "bg-gradient-to-br from-blue-600 to-purple-700"
    },
    {
      id: 2,
      icon: "📈",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: t('services.digitalMarketing.title'),
      description: t('services.digitalMarketing.description'),
      backgroundColor: "bg-gradient-to-br from-green-600 to-teal-700"
    },
    {
      id: 3,
      icon: "🎬",
      image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: t('services.motionGraphics.title'),
      description: t('services.motionGraphics.description'),
      backgroundColor: "bg-gradient-to-br from-purple-600 to-pink-700"
    },
    {
      id: 4,
      icon: "💻",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Mobile Development",
      description: "Custom mobile applications for iOS and Android platforms with modern UI/UX design.",
      backgroundColor: "bg-gradient-to-br from-orange-600 to-red-700"
    },
    {
      id: 5,
      icon: "🔧",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Technical Support",
      description: "24/7 technical support and maintenance services for all your digital solutions.",
      backgroundColor: "bg-gradient-to-br from-indigo-600 to-blue-700"
    },
    {
      id: 6,
      icon: "📊",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80",
      title: "Analytics & Insights",
      description: "Data-driven insights and analytics to optimize your business performance.",
      backgroundColor: "bg-gradient-to-br from-cyan-600 to-blue-700"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + items.length) % items.length);
  };

  // Auto-advance slides (optional)
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const getItemPosition = (index) => {
    const totalItems = items.length;
    const position = (index - currentIndex + totalItems) % totalItems;
    
    if (position === 0 || position === 1) {
      return 'active';
    } else if (position === 2) {
      return 'right-1';
    } else if (position === 3) {
      return 'right-2';
    } else if (position === 4) {
      return 'right-3';
    } else {
      return 'hidden';
    }
  };

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Services Title */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-shadow-lg">
          {t('services.title')}
        </h2>
      </div>
      
      <ul className="slider relative w-full h-full">
        {items.map((item, index) => {
          const position = getItemPosition(index);
          const isActive = position === 'active';
          const isSecond = (index - currentIndex + items.length) % items.length === 1;

          return (
            <li
              key={item.id}
              className={`
                absolute top-1/2 transform -translate-y-1/2 transition-all duration-300 ease-in-out
                ${position === 'active' ? 'left-0 top-0 w-full h-full rounded-none transform-none opacity-100' : ''}
                ${position === 'right-1' ? 'left-1/2 w-52 h-80' : ''}
                ${position === 'right-2' ? 'left-calc-50-220 w-52 h-80' : ''}
                ${position === 'right-3' ? 'left-calc-50-440 w-52 h-80' : ''}
                ${position === 'hidden' ? 'left-calc-50-660 w-52 h-80 opacity-0' : ''}
                rounded-2xl shadow-2xl bg-cover bg-center ${item.backgroundColor}
                ${isActive ? 'z-10' : 'z-0'}
              `}
              style={{ backgroundImage: `url('${item.image}')` }}
            >
              <div 
                className="absolute inset-0 rounded-2xl shadow-[inset_0_20px_30px_rgba(255,255,255,0.3)]"
              ></div>
              
              {/* Dark overlay for better text readability */}
              <div className="absolute inset-0 bg-black bg-opacity-50 rounded-2xl"></div>
              
              {/* Content */}
              <div className={`
                absolute top-1/2 transform -translate-y-1/2 left-12 max-w-[30vw] text-white
                ${isSecond ? 'block' : 'hidden'}
                ${isSecond ? 'animate-fadeIn' : ''}
              `}>
                <div className="text-6xl mb-4">{item.icon}</div>
                <h2 className="title font-black uppercase text-white text-shadow mb-4 text-4xl md:text-5xl tracking-wide">
                  {item.title}
                </h2>
                <p className="description leading-7 mb-6 text-lg md:text-xl opacity-90">
                  {item.description}
                </p>
                <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg cursor-pointer hover:bg-white hover:text-black transition-all duration-300 font-semibold">
                  Learn More
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Navigation */}
      <nav className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 select-none">
        <button 
          onClick={prevSlide}
          className="bg-white bg-opacity-50 text-black text-opacity-70 border-2 border-black border-opacity-60 mx-1 p-3 rounded-full cursor-pointer hover:bg-opacity-30 transition-colors"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={nextSlide}
          className="bg-white bg-opacity-50 text-black text-opacity-70 border-2 border-black border-opacity-60 mx-1 p-3 rounded-full cursor-pointer hover:bg-opacity-30 transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </nav>
    </main>
  );
};

export default Carousel;