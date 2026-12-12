
import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

export default function PreviousWorkSection() {
  const images = [
    "/images/gallery-1 (1).jpeg",
    "/images/gallery-1 (10).jpeg",
    "/images/gallery-1 (11).jpeg",
    "/images/gallery-1 (12).jpeg",
    "/images/gallery-1 (13).jpeg",
    "/images/gallery-1 (14).jpeg",
  ];

  return (
    <section className="bg-[#E8E5DF] py-20 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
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

        {/* Image Grid */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
          {images.map((src, index) => (
            <Link
              to="/gallery"
              key={index}
              className="group relative block overflow-hidden rounded-xl bg-[#20374A] shadow-sm"
              aria-label={`View project ${index + 1} in gallery`}
            >
              <img
                src={src}
                alt={`Sajjad Wraps interior and woodwork project ${index + 1}`}
                loading="lazy"
                className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B]/80 via-[#101D2B]/10 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Hover Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center justify-between translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-sm font-semibold text-[#E8E5DF]">
                  View Project
                </span>

                <span className="w-10 h-10 rounded-full bg-[#C77B4B] text-[#101D2B] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                  <FiArrowUpRight className="text-xl" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View More */}
        <div className="mt-9 flex justify-center sm:hidden">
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
