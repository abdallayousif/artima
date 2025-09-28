import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const slides = [
  {
    title: "Lossless Youths",
    description:
      "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tempore fuga voluptatum, iure corporis inventore praesentium nisi. Id laboriosam ipsam enim.",
    image:
      "https://cdn.mos.cms.futurecdn.net/dP3N4qnEZ4tCTCLq59iysd.jpg",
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
  const [index, setIndex] = useState(0);

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <main className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Slides */}
      <ul className="relative w-full h-full flex items-center justify-center">
        {slides.map((slide, i) => {
          // Calculate position
          const isActive = i === index;
          const offset = (i - index + slides.length) % slides.length;

          return (
            <li
              key={i}
              className={`
                absolute top-1/2 -translate-y-1/2 rounded-2xl shadow-lg transition-all duration-700
                ${isActive ? "w-full h-full left-0 rounded-none shadow-none z-10" : ""}
                ${offset === 1 ? "left-1/2 w-52 h-72 z-5" : ""}
                ${offset === 2 ? "left-[calc(50%+220px)] w-52 h-72 opacity-80" : ""}
                ${offset === 3 ? "left-[calc(50%+440px)] w-52 h-72 opacity-50" : ""}
                ${offset > 3 ? "opacity-0 pointer-events-none" : ""}
              `}
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Content only for active slide */}
              {isActive && (
                <div className="absolute top-1/2 left-12 -translate-y-1/2 max-w-md text-white drop-shadow-lg animate-fadeIn">
                  <h2 className="text-3xl font-extrabold uppercase">
                    {slide.title}
                  </h2>
                  <p className="mt-4 mb-6 text-sm leading-relaxed">
                    {slide.description}
                  </p>
                  <button className="px-4 py-2 border border-white rounded-md hover:bg-white hover:text-black transition">
                    Read More
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Navigation */}
      <nav className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-4 z-20">
        <button
          onClick={prevSlide}
          className="bg-white/50 hover:bg-white/30 border border-black/60 p-3 rounded-full"
        >
          <ArrowLeft className="text-black" />
        </button>
        <button
          onClick={nextSlide}
          className="bg-white/50 hover:bg-white/30 border border-black/60 p-3 rounded-full"
        >
          <ArrowRight className="text-black" />
        </button>
      </nav>
    </main>
  );
}
