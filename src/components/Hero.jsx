
import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
  {
    id: 1,
    image: "../../dist/images/hero2.jpg",
    eyebrow: "SAJJAD WRAPS",
    title: "Woodwork & Custom Interiors",
    subtitle:
      "Beautiful wooden interiors and bespoke furniture, crafted with precision and care.",
  },
  {
    id: 2,
    image: "../../dist/images/hero1.jpg",
    eyebrow: "WALLPAPER & WALL DESIGNS",
    title: "Transform Your Walls",
    subtitle:
      "Discover elegant wallpapers and creative wall designs for every space.",
  },
  {
    id: 3,
    image: "/images/hero3.jpg",
    eyebrow: "MODERN WALL WRAPPING",
    title: "A Fresh Look for Every Space",
    subtitle:
      "Quality wall wrapping and decorative finishes that bring your ideas to life.",
  },
];

const Hero = () => {
  return (
    <section className="w-full h-[75vh] min-h-[520px] max-h-[850px] relative">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        pagination={{ clickable: true }}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false,
        }}
        loop={true}
        className="hero-swiper w-full h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative w-full h-full bg-cover bg-center flex items-center justify-center text-center px-5 sm:px-10"
              style={{ backgroundImage: `url("${slide.image}")` }}
            >
              {/* Dark Blue Overlay */}
              <div className="absolute inset-0 bg-[#101D2B]/60" />

              {/* Content */}
              <div className="relative z-10 max-w-3xl mx-auto text-[#E8E5DF] px-5 py-9 sm:px-12 sm:py-12">

                <p className="text-[#E8A078] text-xs sm:text-sm font-semibold tracking-[0.25em] mb-4">
                  {slide.eyebrow}
                </p>

                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-5">
                  {slide.title}
                </h1>

                <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#E8E5DF]/90 leading-relaxed mb-8">
                  {slide.subtitle}
                </p>

                {/* Animated Button */}
                <Link
                  to="/collections"
                  className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#C77B4B] text-[#101D2B] px-7 py-3.5 rounded-md font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(199,123,75,0.3)]"
                >
                  <span className="absolute inset-0 bg-[#E8A078] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

                  <span className="relative z-10">
                    Explore Our Work
                  </span>

                  <FiArrowUpRight className="relative z-10 text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Styling */}
      <style>{`
        .hero-swiper .swiper-pagination {
          bottom: 25px !important;
        }

        .hero-swiper .swiper-pagination-bullet {
          width: 9px;
          height: 9px;
          background: #E8E5DF;
          opacity: 0.65;
          transition: all 0.3s ease;
        }

        .hero-swiper .swiper-pagination-bullet-active {
          width: 28px;
          border-radius: 6px;
          background: #C77B4B;
          opacity: 1;
        }
      `}</style>
    </section>
  );
};

export default Hero;
