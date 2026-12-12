
import { useState } from "react";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";

export default function Collections() {
  const categoriesData = {
    All: [
      "/images/ferniture-4.webp",
      "/images/wooden-cabnet-3.webp",
      "/images/kitchen-cab2.jpg",
      "/images/ceiling-gyp-2.jpg",
      "/images/custom-7.jpg",
      "/images/glass-part4.jpg",
      "/images/kitchen-cab1.jpg",
      "/images/ceiling-gyp-4.jpg",
    ],

"Wallpaper Installation": [
  "/images/wallpaper-1.jpg",
  "../../dist/images/wallpaper-2.jpg",
  "../../dist/images/wallpaper-3.jpg",
  "../../dist/images/wallpaper-4.jpg",
  "../../dist/images/wallpaper-5.jpg",
  "../../dist/images/wallpaper-6.jpg",
  "../../dist/images/wallpaper-7.jpg",
  "../../dist/images/wallpaper-8.jpg",
],

"Wall Wrapping": [
  "../../dist/images/wall-wrap-1.jpg",
  "../../dist/images/wall-wrap-2.jpg",
  "../../dist/images/wall-wrap-3.jpg",
  "../../dist/images/wall-wrap-4.jpg",
  "../../dist/images/wall-wrap-5.jpg",
  "../../dist/images/wall-wrap-6.jpg",
  "../../dist/images/wall-wrap-7.jpg",
  "../../dist/images/wall-wrap-8.jpg",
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
      "/images/wooden-cabnet-1.webp",
      "/images/wooden-cabnet-2.webp",
      "/images/wooden-cabnet-3.webp",
      "/images/wooden-cabnet-4.webp",
      "/images/wooden-cabnet-5.webp",
      "/images/wooden-cabnet-6.webp",
      "/images/wooden-cabnet-7.webp",
      "/images/wooden-cabnet-8.webp",
    ],

    "Kitchen Cabinet": [
      "/images/kitchen-cab1.jpg",
      "/images/kitchen-cab2.jpg",
      "/images/kitchen-cab3.jpg",
      "/images/kitchen-cab4.jpg",
      "/images/kitchen-cab5.jpg",
      "/images/kitchen-cab6.jpg",
      "/images/kitchen-cab7.jpg",
      "/images/kitchen-cab8.jpg",
    ],

    Wardrobe: [
      "/images/wardrobe1.webp",
      "/images/wardrobe2.webp",
      "/images/wardrobe3.webp",
      "/images/wardrobe4.webp",
      "/images/wardrobe5.webp",
      "/images/wardrobe6.webp",
      "/images/wardrobe7.webp",
      "/images/wardrobe8.webp",
    ],

    "Glass Partition": [
      "/images/glass-part1.jpg",
      "/images/glass-part2.jpg",
      "/images/glass-part3.jpg",
      "/images/glass-part4.jpg",
      "/images/glass-part5.jpg",
      "/images/glass-part6.jpg",
      "/images/glass-part7.jpg",
      "/images/glass-part8.jpg",
    ],

    "Ceiling & Gypsum Work": [
      "/images/ceiling-gyp-1.jpg",
      "/images/ceiling-gyp-2.jpg",
      "/images/ceiling-gyp-3.jpg",
      "/images/ceiling-gyp-4.jpg",
      "/images/ceiling-gyp-5.jpg",
      "/images/ceiling-gyp-6.jpg",
      "/images/ceiling-gyp-7.jpg",
      "/images/ceiling-gyp-8.jpg",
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

    "Office Interiors": [
      "/images/office-int-1.webp",
      "/images/office-int-2.webp",
      "/images/office-int-3.webp",
      "/images/office-int-4.webp",
      "/images/office-int-5.webp",
      "/images/office-int-6.webp",
      "/images/office-int-7.webp",
      "/images/office-int-8.webp",
    ],

    "Custom Work": [
      "/images/custom-1.jpg",
      "/images/custom-2.jpg",
      "/images/custom-3.jpg",
      "/images/custom-4.jpg",
      "/images/custom-5.jpg",
      "/images/custom-6.jpg",
      "/images/custom-7.jpg",
      "/images/custom-8.jpg",
    ],
  };

  const categories = Object.keys(categoriesData);

  const [activeCategory, setActiveCategory] = useState("All");
  const [isOpen, setIsOpen] = useState(false);

  const images = categoriesData[activeCategory];

  const selectCategory = (category) => {
    setActiveCategory(category);
    setIsOpen(false);
  };

  return (
    <section className="bg-[#E8E5DF] min-h-screen py-20 sm:py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="mb-12 sm:mb-14">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B]">
            Our Portfolio
          </span>

          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#101D2B]">
            Our Work
          </h1>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#C77B4B]" />

          <p className="mt-5 max-w-2xl text-[#20374A] leading-relaxed">
            Explore our completed projects across furniture, woodwork,
            decorative finishes, and modern interior solutions.
          </p>
        </div>

        {/* MOBILE CATEGORY DROPDOWN */}
        <div className="md:hidden mb-8 relative z-20">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className="w-full flex items-center justify-between px-5 py-4 bg-[#101D2B] rounded-lg text-sm font-medium text-[#E8E5DF] border border-[#20374A] hover:border-[#C77B4B] transition-colors duration-300"
          >
            <span>{activeCategory}</span>

            <FiChevronDown
              size={20}
              className={`text-[#C77B4B] transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && (
            <ul className="absolute left-0 right-0 mt-2 bg-[#101D2B] rounded-lg shadow-xl border border-[#20374A] overflow-hidden max-h-72 overflow-y-auto">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => selectCategory(category)}
                    className={`w-full text-left px-5 py-3 text-sm transition-colors duration-200 ${
                      activeCategory === category
                        ? "text-[#E8A078] bg-[#20374A] font-semibold"
                        : "text-[#E8E5DF] hover:bg-[#20374A] hover:text-[#E8A078]"
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid gap-8 md:gap-12 md:grid-cols-[230px_1fr]">

          {/* DESKTOP CATEGORY SIDEBAR */}
          <aside className="hidden md:block">
            <div className="sticky top-24">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#91A5AF] mb-5 px-4">
                Browse Categories
              </h3>

              <ul className="space-y-1">
                {categories.map((category) => (
                  <li key={category}>
                    <button
                      onClick={() => selectCategory(category)}
                      className={`group w-full flex items-center justify-between text-left px-4 py-3 rounded-md text-sm font-medium transition-all duration-300 ${
                        activeCategory === category
                          ? "bg-[#101D2B] text-[#E8A078] border-l-4 border-[#C77B4B]"
                          : "text-[#20374A] hover:bg-white/70 hover:text-[#C77B4B]"
                      }`}
                    >
                      <span>{category}</span>

                      {activeCategory === category && (
                        <FiArrowUpRight size={16} />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* IMAGE GALLERY */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#101D2B]">
                  {activeCategory}
                </h2>

                <p className="text-sm text-[#91A5AF] mt-1">
                  {images.length} projects
                </p>
              </div>

              <div className="hidden sm:block h-px flex-1 bg-[#20374A]/15 ml-8" />
            </div>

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
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101D2B]/65 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between">
                    <span className="text-sm font-medium text-white opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      {activeCategory}
                    </span>

                    <span className="w-9 h-9 rounded-full bg-[#C77B4B] text-[#101D2B] flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <FiArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
