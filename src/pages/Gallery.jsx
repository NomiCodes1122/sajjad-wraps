
import { FiArrowUpRight } from "react-icons/fi";

export default function Gallery() {
  const images = [
    "/images/gallery-1 (15).jpeg",
    "/images/gallery-1 (16).jpeg",
    "/images/gallery-1 (17).jpeg",
    "/images/gallery-1 (18).jpeg",
    "/images/gallery-1 (19).jpeg",
    "/images/gallery-1 (20).jpeg",
    "/images/gallery-1 (21).jpeg",
    "/images/gallery-1 (22).jpeg",
    "/images/gallery-1 (23).jpeg",
    "/images/gallery-1 (24).jpeg",
    "/images/gallery-1 (10).jpeg",
    "/images/gallery-1 (11).jpeg",
  ];

  return (
    <section className="bg-[#E8E5DF] py-20 sm:py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="mb-12 sm:mb-14">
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

        {/* IMAGE GRID */}
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {images.map((src, index) => (
            <div
              key={src}
              className="group relative overflow-hidden rounded-xl bg-[#101D2B] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="h-64 sm:h-60 lg:h-64 overflow-hidden">
                <img
                  src={src}
                  alt={`Sajjad Wraps project ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B]/70 via-transparent to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300" />

              {/* IMAGE NUMBER */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span className="text-sm font-medium text-white">
                  Project {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#C77B4B] text-[#101D2B] flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <FiArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>

        {/* FOOTER NOTE */}
        <div className="mt-12 pt-7 border-t border-[#20374A]/15 flex flex-col sm:flex-row justify-between gap-3">
          <p className="text-sm text-[#20374A]">
            Sajjad Wraps — Craftsmanship in every detail.
          </p>

          <p className="text-sm text-[#91A5AF]">
            {images.length} Project Images
          </p>
        </div>

      </div>
    </section>
  );
}
