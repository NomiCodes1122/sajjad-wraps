
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

export default function PreviousWorkSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const images = [
    "/images/wallpaper-1.jpg",
    "/images/wall-cladding-1.jpg",
    "/images/tv-unit-1.jpg",
    "/images/gallery-19.jpeg",
    "/images/wall-cladding-7.jpg",
    "/images/carpenter-5.jpg",
    "/images/wpc-panel-1.jpg",
    "/images/wpc-flooring-1.jpg",
    "/images/tv-unit-4.jpg",
    
  ];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#E8E5DF] py-20 px-6 sm:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div
          className={`mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#C77B4B] uppercase mb-3">
              Our Portfolio
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#101D2B]">
              Our Recent Work
            </h2>

            <p className="mt-3 text-[#526574] max-w-xl leading-relaxed">
              Explore our woodwork, interior designs and decorative
              wall projects, completed with care and precision.
            </p>
          </div>

          <Link
            to="/gallery"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#C77B4B] hover:text-[#A85E35] transition-colors group"
          >
            View All Projects
            <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        {/* Animated Image Grid */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {images.map((src, index) => (
            <Link
              to="/gallery"
              key={index}
              aria-label={`View project ${index + 1} in gallery`}
              className={`group relative block overflow-hidden rounded-xl bg-[#20374A] shadow-sm transition-all duration-700 ease-out motion-reduce:transition-none ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 120}ms` : "0ms",
              }}
            >
              <img
                src={src}
                alt={`PrimeCraft interior and woodwork project ${index + 1}`}
                loading="lazy"
                className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-[#101D2B]/10 group-hover:bg-[#101D2B]/25 transition-colors duration-500" />

              {/* Electric Copper Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#C77B4B]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          ))}
        </div>

        {/* Mobile View More */}
        <div
          className={`mt-9 flex justify-center sm:hidden transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: isVisible ? "750ms" : "0ms" }}
        >
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-3 bg-[#C77B4B] text-[#101D2B] px-6 py-3.5 rounded-md font-semibold text-sm transition-all duration-300 hover:bg-[#E8A078] hover:-translate-y-1 hover:shadow-lg"
          >
            View Full Gallery
            <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}
