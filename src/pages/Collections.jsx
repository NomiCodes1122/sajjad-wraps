
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

export default function Collections() {
  const categoriesData = {
    All: [
      "/images/wallpaper-1.jpg",
      "/images/wall-cladding-1.jpg",
      "/images/kitchen-cab2.jpg",
      "/images/carpenter-5.jpg",
      "/images/gallery-1.jpeg",
      "/images/tv-unit-1.jpg",
      "/images/kitchen-cab1.jpg",
      "/images/wall-wrap-1.jpg",
    ],

    "Wallpaper Installation": [
      "/images/wallpaper-1.jpg",
      "/images/wallpaper-2.jpg",
      "/images/wallpaper-3.jpg",
      "/images/wallpaper-4.png",
      "/images/wallpaper-5.jpg",
      "/images/wallpaper-6.jpg",
      "/images/wallpaper-7.jpg",
      "/images/wallpaper-8.jpg",
    ],

    "Wall Wrapping": [
      "/images/wall-wrap-1.jpg",
      "/images/wall-wrap-2.jpg",
      "/images/wall-wrap-3.jpg",
      "/images/wall-wrap-4.jpg",
      "/images/wall-wrap-5.jpg",
      "/images/wall-wrap-6.jpg",
      "/images/wall-wrap-7.jpg",
      "/images/wall-wrap-8.jpg",
    ],

    Furniture: [
      "/images/ferniture-1.webp",
      "/images/ferniture-2.webp",
      "/images/ferniture-3.webp",
      "/images/ferniture-4.webp",
      "/images/ferniture-5.webp",
      "/images/ferniture-6.webp",
      "/images/ferniture-7.webp",
      "/images/ferniture-8.webp",
    ],

    Decor: [
      "/images/decor-1.jpg",
      "/images/decor-2.jpg",
      "/images/decor-3.jpg",
      "/images/decor-4.jpg",
      "/images/decor-5.jpg",
      "/images/decor-6.jpg",
      "/images/decor-7.jpg",
      "/images/decor-8.jpg",
    ],

    "Wall Cladding": [
      "/images/wall-cladding-1.jpg",
      "/images/wall-cladding-2.jpg",
      "/images/wall-cladding-3.jpg",
      "/images/wall-cladding-4.jpg",
      "/images/wall-cladding-5.jpg",
      "/images/wall-cladding-6.jpg",
      "/images/wall-cladding-7.jpg",
      "/images/wall-cladding-8.jpg",
    ],

    "Wooden Cabinet": [
      "/images/wooden-cabinet-1.jpg",
      "/images/wooden-cabnet-2.webp",
      "/images/wooden-cabnet-3.webp",
      "/images/wooden-cabinet-1.jpg",
      "/images/wooden-cabnet-5.webp",
      "/images/wooden-cabnet-6.webp",
      "/images/wooden-cabnet-7.webp",
      "/images/wooden-cabnet-8.webp",
    ],

    "TV Units": [
      "/images/tv-unit-1.jpg",
      "/images/tv-unit-2.jpg",
      "/images/tv-unit-3.jpg",
      "/images/tv-unit-4.jpg",
      "/images/tv-unit-5.jpg",
      "/images/tv-unit-6.jpg",
      "/images/tv-unit-7.jpg",
      "/images/tv-unit-8.jpg",
    ],

    "Custom Work": [
      "/images/custom-1.jpg",
      "/images/custom-2.jpg",
      "/images/custom-3.jpg",
      "/images/custom-4.jpg",
      "/images/custom-5.jpg",
      "/images/custom-6.jpg",
      "/images/wooden-cabnet-7.webp",
      "/images/custom-8.jpg",
    ],

    Carpenter: [
      "/images/carpenter-1.jpg",
      "/images/carpenter-2.jpg",
      "/images/carpenter-3.jpg",
      "/images/carpenter-4.jpg",
      "/images/carpenter-5.jpg",
      "/images/carpenter-6.jpg",
      "/images/carpenter-7.jpg",
      "/images/carpenter-8.jpg",
      
      
    ],

    "3D Pictures": [
      "/images/3d-1.jpg",
      "/images/3d-2.jpg",
      "/images/3d-3.jpg",
      "/images/3d-4.jpg",
      "/images/3d-5.jpg",
      "/images/3d-6.jpg",
      "/images/3d-7.jpg",
      "/images/3d-8.jpg"
    ],

"SPC Flooring": [
  "/images/spc-flooring-1.jpg",
  "/images/spc-flooring-2.jpg",
  "/images/spc-flooring-3.jpg",
  "/images/spc-flooring-4.jpg",
  "/images/spc-flooring-5.jpg",
  "/images/spc-flooring-6.jpg",
  "/images/spc-flooring-7.jpg",
  "/images/spc-flooring-8.jpg",
],

"WPC Flooring": [
  "/images/wpc-flooring-1.jpg",
  "/images/wpc-flooring-2.jpg",
  "/images/wpc-flooring-3.jpg",
  "/images/wpc-flooring-4.jpg",
  "/images/wpc-flooring-5.jpg",
  "/images/wpc-flooring-6.jpg",
  "/images/wpc-flooring-7.jpg",
  "/images/wpc-flooring-8.jpg"
],
    "WPC Panel": [
      "/images/wpc-panel-1.jpg",
      "/images/wpc-panel-2.jpg",
      "/images/wall-cladding-3.jpg",
      "/images/wall-cladding-4.jpg",
      "/images/wall-cladding-5.jpg",
      "/images/wall-cladding-6.jpg",
      "/images/wall-cladding-7.jpg",
      "/images/wall-cladding-8.jpg",
    ],
  };

  const categories = Object.keys(categoriesData);

  const [activeCategory, setActiveCategory] = useState("All");

  const images = categoriesData[activeCategory];

  return (
    <section className="bg-[#E8E5DF] min-h-screen py-16 sm:py-20 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B]">
            Our Portfolio
          </span>

          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#101D2B]">
            Explore Our Work
          </h1>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#C77B4B] mx-auto" />

          <p className="mt-5 text-[#20374A] leading-relaxed">
            Discover our craftsmanship across woodwork, wall finishes,
            flooring, and modern interior solutions.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#526574] text-center mb-5">
            Browse Our Categories
          </p>

          <div className="flex flex-wrap justify-center gap-2.5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`px-4 py-2.5 rounded-md text-sm font-medium border transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#101D2B] text-[#E8A078] border-[#C77B4B] shadow-md"
                    : "bg-white/70 text-[#20374A] border-[#20374A]/10 hover:bg-[#101D2B] hover:text-[#E8A078] hover:border-[#C77B4B]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* SELECTED CATEGORY */}
        <div className="flex items-center justify-between gap-4 mb-7 border-b border-[#20374A]/15 pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#101D2B]">
              {activeCategory}
            </h2>

           
          </div>

          <div className="hidden sm:flex items-center gap-2 text-sm text-[#C77B4B] font-medium">
            <span>PrimeCraft Portfolio</span>
            <FiArrowUpRight size={18} />
          </div>
        </div>

        {/* IMAGE GALLERY */}
        {images.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {images.map((src, index) => (
              <div
                key={`${activeCategory}-${src}-${index}`}
                className="group relative overflow-hidden rounded-xl bg-[#20374A] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="overflow-hidden h-64">
                  <img
                    src={src}
                    alt={`${activeCategory} project ${index + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-[#101D2B]/10 group-hover:bg-[#101D2B]/20 transition-colors duration-300 pointer-events-none" />

                {/* COPPER HOVER EFFECT */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#C77B4B]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-24 px-5 text-center bg-white/50 rounded-xl border border-[#20374A]/10">
            <h3 className="text-xl font-semibold text-[#101D2B]">
              Projects Coming Soon
            </h3>

            <p className="mt-3 text-sm text-[#526574] max-w-md mx-auto leading-relaxed">
              We are preparing our latest {activeCategory} projects.
              Check back soon to explore our work.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
