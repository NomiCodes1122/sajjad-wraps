
export default function Gallery() {
  const images = [
    "/images/gallery-1.jpeg",
    "/images/gallery-2.jpeg",
    "/images/gallery-3.jpeg",
    "/images/gallery-4.jpeg",
    "/images/gallery-5.jpeg",
    "/images/gallery-6.jpeg",
    "/images/gallery-7.jpeg",
    "/images/gallery-8.jpeg",
    "/images/gallery-9.jpeg",
    "/images/gallery-13.jpeg",
    "/images/gallery-11.jpeg",
    "/images/gallery-16.jpeg",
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
                  alt={`Sajjad Wraps interior project ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* SUBTLE IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-[#101D2B]/10 group-hover:bg-[#101D2B]/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
