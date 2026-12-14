
import { useEffect, useRef, useState } from "react";

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const images = [
    "/images/wpc-panel-1.jpg",
    "/images/wpc-flooring-1.jpg",
    "/images/gallery-3.jpeg",
    "/images/carpenter-5.jpg",
    "/images/wallpaper-1.jpg",
    "/images/gallery-21.jpeg",
    "/images/wall-cladding-1.jpg",
    "/images/gallery-8.jpeg",
    "/images/gallery-18.jpeg",
    "/images/gallery-13.jpeg",
    "/images/gallery-11.jpeg",
    "/images/3d-1.jpg",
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
      { threshold: 0.08 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#E8E5DF] py-20 sm:py-24 px-5 sm:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div
          className={`mb-12 sm:mb-14 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B]">
            Our Portfolio
          </span>

          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#101D2B]">
            Gallery
          </h1>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#C77B4B]" />

          <p className="mt-5 max-w-2xl text-[#20374A] leading-relaxed">
            A closer look at our craftsmanship, materials, and attention to
            detail across woodwork and interior projects.
          </p>
        </div>

        {/* ANIMATED IMAGE GRID */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {images.map((src, index) => (
            <div
              key={src}
              className={`group relative overflow-hidden rounded-xl bg-[#101D2B] shadow-sm hover:shadow-xl transition-all duration-700 ease-out hover:-translate-y-1 motion-reduce:transition-none ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              <div className="h-64 sm:h-60 lg:h-64 overflow-hidden">
                <img
                  src={src}
                  alt={`PrimeCraft interior project ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
                />
              </div>

              {/* SUBTLE IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-[#101D2B]/10 group-hover:bg-[#101D2B]/20 transition-colors duration-300 pointer-events-none" />

              {/* COPPER HOVER EFFECT */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#C77B4B]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
