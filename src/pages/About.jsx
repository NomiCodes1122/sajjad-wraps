
import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function About() {
  const slides = [
    {
      title: "Our Vision",
      image: "/images/vision.jpg",
      text:
        "To be a trusted name in interior and woodwork solutions, known for thoughtful design, skilled craftsmanship, and lasting quality. We aim to create spaces that feel balanced, functional, and timeless.",
    },
    {
      title: "Our Mission",
      image: "/images/mission.jpg",
      text:
        "Our mission is to deliver custom interior and woodwork solutions that reflect our clients’ needs and lifestyles. We focus on precision, honest materials, and clear communication throughout every project.",
    },
    {
      title: "Quality & Policy",
      image: "/images/quality.jpg",
      text:
        "We follow strict quality standards at every stage — from material selection to final installation. Our work is guided by integrity, consistency, and a commitment to delivering results we stand behind.",
    },
  ];

  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const prevSlide = () =>
    setIndex(index === 0 ? slides.length - 1 : index - 1);

  const nextSlide = () =>
    setIndex(index === slides.length - 1 ? 0 : index + 1);

  return (
    <section className="bg-[#E8E5DF] py-20 sm:py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* ABOUT INTRO */}
        <div className="grid gap-10 md:gap-16 md:grid-cols-[1fr_2fr] items-start mb-20">
          <div>
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-[#C77B4B]">
              Get to Know Us
            </span>

            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#101D2B]">
              About Us
            </h1>

            <div className="mt-6 h-1 w-20 rounded-full bg-[#C77B4B]" />

            <p className="mt-6 text-base text-[#20374A] leading-relaxed max-w-sm">
              Creating beautiful spaces through skilled woodwork, wallpapers,
              wall wrapping, and thoughtful interior solutions.
            </p>
          </div>

          <div className="space-y-6 text-[#20374A] leading-8 text-[15px] sm:text-base">
            <p>
              Sajjad Wraps creates handcrafted wooden furniture and decor with
              a focus on quality, simplicity, and long-lasting design. Each
              piece is made with attention to detail, using carefully selected
              materials and traditional techniques.
            </p>

            <p>
              Our work is rooted in respect for natural wood—its texture, grain,
              and character. Alongside our woodwork, we bring new life to
              interiors through carefully selected wallpapers, wall wrapping,
              and decorative finishes.
            </p>

            <p>
              From furniture to complete interior solutions, every project
              reflects our commitment to craftsmanship and honest work. We aim
              to create spaces that feel natural, functional, and meaningful
              in everyday use.
            </p>
          </div>
        </div>

        {/* OUR VALUES */}
        <div className="border-t border-[#20374A]/20 pt-14 mb-20 sm:mb-24">
          <div className="grid gap-10 sm:grid-cols-3">
            {[
              {
                title: "Craftsmanship",
                text:
                  "Every project is handled with care, focusing on precision, detail, and lasting quality.",
              },
              {
                title: "Quality Materials",
                text:
                  "We focus on carefully selected materials and finishes that enhance the beauty of every space.",
              },
              {
                title: "Thoughtful Design",
                text:
                  "Our designs balance appearance and functionality to complement everyday living.",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className="group border-l-2 border-[#C77B4B] pl-6 transition-all duration-300 hover:translate-x-2"
              >
                <span className="text-sm font-semibold text-[#C77B4B]">
                  0{i + 1}
                </span>

                <h3 className="text-xl font-semibold text-[#101D2B] mt-3 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[#20374A] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* VISION / MISSION / QUALITY */}
        <div className="bg-[#101D2B] rounded-2xl overflow-hidden shadow-xl mb-20 sm:mb-28">
          <div className="grid md:grid-cols-2 min-h-[420px]">
            <div className="relative min-h-[280px] md:min-h-full overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#101D2B]/20" />
            </div>

            <div className="flex flex-col justify-center px-7 sm:px-12 lg:px-14 py-12 sm:py-14">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B] mb-4">
                Our Philosophy
              </span>

              <h2 className="text-3xl sm:text-4xl font-semibold text-[#E8E5DF] mb-6">
                {slide.title}
              </h2>

              <div className="w-16 h-1 rounded-full bg-[#C77B4B] mb-6" />

              <p className="text-[#91A5AF] leading-relaxed max-w-xl">
                {slide.text}
              </p>

              <div className="flex items-center gap-4 mt-10">
                <button
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-[#91A5AF]/40 text-[#E8E5DF] hover:bg-[#C77B4B] hover:border-[#C77B4B] hover:text-[#101D2B] transition-all duration-300 hover:-translate-x-1"
                >
                  <FiChevronLeft size={21} />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-[#91A5AF]/40 text-[#E8E5DF] hover:bg-[#C77B4B] hover:border-[#C77B4B] hover:text-[#101D2B] transition-all duration-300 hover:translate-x-1"
                >
                  <FiChevronRight size={21} />
                </button>

                <span className="ml-2 text-sm text-[#91A5AF]">
                  0{index + 1} / 0{slides.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* OUR TEAM */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B]">
              The People Behind Our Work
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#101D2B]">
              Our Team
            </h2>

            <div className="w-16 h-1 bg-[#C77B4B] rounded-full mx-auto mt-5" />

            <p className="mt-5 text-[#20374A] leading-relaxed">
              A dedicated team of designers, craftsmen, and installers working
              together to deliver quality interior and woodwork solutions.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-3">
            {[
              {
                image: "images/manager.jpeg",
                alt: "Design and Planning Manager",
                role: "Design & Planning Manager",
              },
              {
                image: "images/workshop.jpeg",
                alt: "Workshop Team",
                role: "Workshop Manager",
              },
              {
                image: "/images/installation.jpeg",
                alt: "On-Site Installation Team",
                role: "On-Site Installation",
              },
            ].map((member) => (
              <div
                key={member.role}
                className="group bg-white rounded-xl overflow-hidden border border-[#20374A]/10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-[280px] overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 border-t-2 border-transparent group-hover:border-[#C77B4B] transition-colors duration-300">
                  <p className="text-base font-semibold text-[#101D2B]">
                    {member.role}
                  </p>
                  <div className="mt-3 w-10 h-0.5 bg-[#C77B4B] group-hover:w-16 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
