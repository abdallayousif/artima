import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const carouselItems = [
    {
      id: 1,
      image: "https://cdn.mos.cms.futurecdn.net/dP3N4qnEZ4tCTCLq59iysd.jpg",
      title: "Lossless Youths",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim."
    },
    {
      id: 2,
      image: "https://i.redd.it/tc0aqpv92pn21.jpg",
      title: "Estrange Bond",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim."
    },
    {
      id: 3,
      image: "https://wharferj.files.wordpress.com/2015/11/bio_north.jpg",
      title: "The Gate Keeper",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim."
    },
    {
      id: 4,
      image: "https://images7.alphacoders.com/878/878663.jpg",
      title: "Last Trace Of Us",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim."
    },
    {
      id: 5,
      image: "https://theawesomer.com/photos/2017/07/simon_stalenhag_the_electric_state_6.jpg",
      title: "Urban Decay",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim."
    },
    {
      id: 6,
      image: "https://da.se/app/uploads/2015/09/simon-december1994.jpg",
      title: "The Migration",
      description: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === carouselItems.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? carouselItems.length - 1 : prevIndex - 1
    );
  };

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  const getItemPosition = (index) => {
    const diff = index - currentIndex;
    
    if (diff === 0) return 'active'; // Main active slide
    if (diff === 1 || diff === -carouselItems.length + 1) return 'next'; // First small slide
    if (diff === 2 || diff === -carouselItems.length + 2) return 'second-next'; // Second small slide
    if (diff === 3 || diff === -carouselItems.length + 3) return 'third-next'; // Third small slide
    return 'hidden'; // Hidden slides
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Main Active Slide */}
      <div className="relative w-full h-full">
        {carouselItems.map((item, index) => {
          const position = getItemPosition(index);
          
          if (position === 'active') {
            return (
              <div
                key={item.id}
                className="absolute inset-0 w-full h-full transition-all duration-500 ease-in-out"
                style={{
                  backgroundImage: `url('${item.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                
                {/* Content */}
                <div className="relative z-10 text-white max-w-2xl ml-16 h-full flex flex-col justify-center">
                  <h2 className="text-5xl font-bold uppercase mb-6 drop-shadow-2xl">
                    {item.title}
                  </h2>
                  <p className="text-lg mb-8 leading-relaxed drop-shadow-lg max-w-lg">
                    {item.description}
                  </p>
                  <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-300 w-fit">
                    Read More
                  </button>
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Small Slides Stack on Right */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-20 space-y-4">
        {carouselItems.map((item, index) => {
          const position = getItemPosition(index);
          
          if (position !== 'active' && position !== 'hidden') {
            return (
              <div
                key={item.id}
                className={`
                  relative w-40 h-24 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 transform
                  ${position === 'next' ? 'opacity-100 scale-100' : ''}
                  ${position === 'second-next' ? 'opacity-80 scale-90' : ''}
                  ${position === 'third-next' ? 'opacity-60 scale-80' : ''}
                  hover:scale-105 hover:opacity-100
                `}
                style={{
                  backgroundImage: `url('${item.image}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
                onClick={() => setCurrentIndex(index)}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-40 hover:bg-opacity-20 transition-all duration-300"></div>
                
                {/* Title for small slides */}
                <div className="absolute bottom-2 left-2 right-2">
                  <h3 className="text-white text-xs font-semibold truncate drop-shadow-md">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-4">
        <button
          onClick={prevSlide}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300 border border-white border-opacity-30 hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        
        {/* Indicators */}
        <div className="flex space-x-2">
          {carouselItems.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white scale-125' 
                  : 'bg-white bg-opacity-50 hover:bg-opacity-70'
              }`}
            />
          ))}
        </div>
        
        <button
          onClick={nextSlide}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-300 border border-white border-opacity-30 hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-4 left-4 right-4 z-20">
        <div className="w-full bg-white bg-opacity-20 rounded-full h-1">
          <div 
            className="bg-white h-1 rounded-full transition-all duration-100 ease-linear"
            style={{
              width: `${((currentIndex + 1) / carouselItems.length) * 100}%`
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Carousel;