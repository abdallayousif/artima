import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = [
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
                rounded-2xl shadow-2xl bg-cover bg-center
                ${isActive ? 'z-10' : 'z-0'}
              `}
              style={{ backgroundImage: `url('${item.image}')` }}
            >
              <div 
                className="absolute inset-0 rounded-2xl shadow-[inset_0_20px_30px_rgba(255,255,255,0.3)]"
              ></div>
              
              {/* Content */}
              <div className={`
                absolute top-1/2 transform -translate-y-1/2 left-12 max-w-[30vw] text-white
                ${isSecond ? 'block' : 'hidden'}
                ${isSecond ? 'animate-fadeIn' : ''}
              `}>
                <h2 className="title font-black uppercase text-white text-shadow mb-4">
                  {item.title}
                </h2>
                <p className="description leading-7 mb-6 text-sm opacity-90">
                  {item.description}
                </p>
                <button className="bg-black bg-opacity-10 text-white border-2 border-white rounded px-3 py-2 cursor-pointer hover:bg-opacity-20 transition-colors">
                  Read More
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