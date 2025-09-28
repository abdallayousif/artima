import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const slides = [
  {
    title: "Lossless Youths",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image: "https://cdn.mos.cms.futurecdn.net/dP3N4qnEZ4tCTCLq59iysd.jpg",
  },
  {
    title: "Estrange Bond",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image: "https://i.redd.it/tc0aqpv92pn21.jpg",
  },
  {
    title: "The Gate Keeper",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image: "https://wharferj.files.wordpress.com/2015/11/bio_north.jpg",
  },
  {
    title: "Last Trace Of Us",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image: "https://images7.alphacoders.com/878/878663.jpg",
  },
  {
    title: "Urban Decay",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image:
      "https://theawesomer.com/photos/2017/07/simon_stalenhag_the_electric_state_6.jpg",
  },
  {
    title: "The Migration",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image: "https://da.se/app/uploads/2015/09/simon-december1994.jpg",
  },
];

export default function Service() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const getSideSlides = () => {
    // Get next 3 slides to display as thumbnails
    const thumbs = [];
    for (let i = 1; i <= 3; i++) {
      thumbs.push(slides[(activeIndex + i) % slides.length]);
    }
    return thumbs;
  };

  return (
    <main className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Background image (active slide) */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${slides[activeIndex].image})` }}
      ></div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content of active slide */}
      <div className="relative z-10 max-w-lg px-6 text-white">
        <h2 className="text-3xl font-bold uppercase mb-4">
          “{slides[activeIndex].title}”
        </h2>
        <p className="text-sm leading-relaxed mb-6">
          {slides[activeIndex].description}
        </p>
        <button className="px-4 py-2 border border-white rounded-md hover:bg-white hover:text-black transition">
          Read More
        </button>
      </div>

      {/* Thumbnails on the right */}
      <div className="relative z-10 flex space-x-4 ml-8">
        {getSideSlides().map((thumb, i) => (
          <div
            key={i}
            className="w-40 h-60 bg-cover bg-center rounded-xl shadow-lg transform transition hover:scale-105 cursor-pointer"
            style={{ backgroundImage: `url(${thumb.image})` }}
          ></div>
        ))}
      </div>

      {/* Navigation arrows */}
      <nav className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-4 z-20">
        <button
          onClick={prevSlide}
          className="bg-white/50 hover:bg-white/30 border border-black/60 p-3 rounded-full"
        >
          <ChevronLeftIcon className="h-6 w-6 text-black" />
        </button>
        <button
          onClick={nextSlide}
          className="bg-white/50 hover:bg-white/30 border border-black/60 p-3 rounded-full"
        >
          <ChevronRightIcon className="h-6 w-6 text-black" />
        </button>
      </nav>
    </main>
  );
}
