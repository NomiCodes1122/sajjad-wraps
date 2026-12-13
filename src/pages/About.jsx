
import { useState } from "react";
import { FiChevronLeft, FiChevronRight, FiArrowRight } from "react-icons/fi";

export default function About() {
  const slides = [
    {
      title: "Our Vision",
      image: "/images/vision.jpg",
      text: "To be a trusted name in interior and woodwork solutions, known for thoughtful design, skilled craftsmanship, and lasting quality. We aim to create spaces that feel balanced, functional, and timeless.",
    },
    {
      title: "Our Mission",
      image: "/images/mission.jpg",
      text: "Our mission is to deliver custom interior and woodwork solutions that reflect our clients’ needs and lifestyles. We focus on precision, honest materials, and clear communication throughout every project.",
    },
    {
      title: "Quality & Standards",
      image: "/images/quality.jpg",
      text: "We follow quality standards at every stage — from material selection to final installation. Our work is guided by integrity, consistency, and a commitment to delivering results we stand behind.",
    },
  ];

  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const prevSlide = () =>
    setIndex(index === 0 ? slides.length - 1 : index - 1);

  const nextSlide = () =>
    setIndex(index === slides.length - 1 ? 0 : index + 1);

  const values = [
    {
      number: "01",
      title: "Craftsmanship",
      text: "Every project is handled with care, precision, and attention to detail.",
    },
    {
      number: "02",
      title: "Quality Materials",
      text: "Carefully selected materials and finishes for beautiful, lasting results.",
    },
    {
      number: "03",
      title: "Thoughtful Design",
      text: "Functional and refined designs that complement everyday living.",
    },
  ];

 

  return (
    <section className="bg-[#E8E5DF] text-[#101D2B]">

      {/* ABOUT INTRO */}
      <div className="py-20 sm:py-24 px-5 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-10 md:gap-16 md:grid-cols-[0.9fr_1.5fr] items-start">
            <div>
              <span className="text-sm font-semibold tracking-[0.2em] uppercase text-[#C77B4B]">
                Get to Know Us
              </span>

              <h1 className="mt-3 text-4xl sm:text-5xl font-semibold">
                About Sajjad Wraps
              </h1>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#C77B4B]" />

              <p className="mt-6 text-lg text-[#20374A] leading-relaxed max-w-sm">
                Thoughtful interiors. Skilled craftsmanship. Spaces made to last.
              </p>
            </div>

            <div className="space-y-5 text-[#20374A] leading-8 text-[15px] sm:text-base">
              <p>
                Sajjad Wraps provides woodwork, custom furniture, wallpapers,
                wall wrapping, and interior finishing solutions. We bring
                together practical design and careful craftsmanship to create
                spaces that reflect our clients' needs.
              </p>

              <p>
                Our work combines the natural character of wood with modern
                decorative finishes. From individual furniture pieces to
                complete interior projects, we focus on material selection,
                precision, and attention to detail.
              </p>

              <p>
                We believe good interiors should look refined while remaining
                functional and comfortable. Every project is approached with
                care, clear communication, and a commitment to quality.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CEO PROFILE */}
      <div className="bg-[#101D2B] py-16 sm:py-20 px-5 sm:px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="relative max-w-lg mx-auto w-full">
            <div className="absolute -top-3 -left-3 w-24 h-24 border-t-2 border-l-2 border-[#C77B4B]" />

            <div className="relative overflow-hidden aspect-[4/5] max-h-[520px]">
              <img
                src="/images/ceo.jpeg"
                alt="CEO of Sajjad Wraps"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="absolute -bottom-3 -right-3 w-24 h-24 border-b-2 border-r-2 border-[#C77B4B]" />
          </div>

          <div className="py-5">
            <span className="text-sm font-semibold tracking-[0.2em] uppercase text-[#C77B4B]">
              Leadership
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold text-[#E8E5DF]">
              A Message from Our CEO
            </h2>

            <div className="mt-6 h-1 w-16 rounded-full bg-[#C77B4B]" />

            <p className="mt-7 text-[#91A5AF] leading-8">
              At Sajjad Wraps, our goal is to create interiors that combine
              quality, functionality, and thoughtful design. We believe every
              space deserves careful planning and skilled execution.
            </p>

            <p className="mt-5 text-[#91A5AF] leading-8">
              Our focus is on understanding our clients, choosing the right
              materials, and delivering work that reflects care and
              craftsmanship at every stage.
            </p>

            <div className="mt-9 border-t border-[#91A5AF]/20 pt-6">
              <h3 className="text-xl font-semibold text-[#E8E5DF]">
                Sajjad Khan
              </h3>
              <p className="mt-1 text-sm tracking-wide text-[#C77B4B]">
                Chief Executive Officer
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* OUR EXPERTISE */}
      <div className="py-20 sm:py-24 px-5 sm:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B]">
              What We Do
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold">
              Our Areas of Expertise
            </h2>

            <p className="mt-4 text-[#20374A] leading-relaxed">
              Interior and finishing solutions designed around quality,
              functionality, and attention to detail.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Custom Woodwork",
                text: "Furniture, cabinets, wardrobes, and tailored wooden interiors.",
              },
              {
                title: "Wallpapers",
                text: "Decorative wall finishes that bring character to interior spaces.",
              },
              {
                title: "Wall Wrapping",
                text: "Modern surface wrapping for refreshed and refined interiors.",
              },
              {
                title: "Interior Solutions",
                text: "Practical and coordinated solutions for residential and commercial spaces.",
              },
            ].map((service) => (
              <div
                key={service.title}
                className="bg-white p-7 border border-[#20374A]/10 rounded-xl hover:-translate-y-2 hover:shadow-xl hover:border-[#C77B4B]/50 transition-all duration-300"
              >
                <div className="w-10 h-1 bg-[#C77B4B] mb-6" />

                <h3 className="text-xl font-semibold mb-3">
                  {service.title}
                </h3>

                <p className="text-sm text-[#526574] leading-relaxed">
                  {service.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* OUR VALUES */}
      <div className="px-5 sm:px-10 pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto border-t border-[#20374A]/20 pt-14">
          <div className="grid gap-10 sm:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.title}
                className="border-l-2 border-[#C77B4B] pl-6 transition-transform duration-300 hover:translate-x-2"
              >
                <span className="text-sm font-semibold text-[#C77B4B]">
                  {item.number}
                </span>

                <h3 className="text-xl font-semibold mt-3 mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-[#20374A] leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* VISION / MISSION / QUALITY */}
      <div className="px-5 sm:px-10 pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto bg-[#101D2B] rounded-2xl overflow-hidden shadow-xl">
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
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-[#91A5AF]/40 text-[#E8E5DF] hover:bg-[#C77B4B] hover:border-[#C77B4B] hover:text-[#101D2B] transition-all duration-300"
                >
                  <FiChevronLeft size={21} />
                </button>

                <button
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-11 h-11 flex items-center justify-center rounded-full border border-[#91A5AF]/40 text-[#E8E5DF] hover:bg-[#C77B4B] hover:border-[#C77B4B] hover:text-[#101D2B] transition-all duration-300"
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
      </div>

     

    </section>
  );
}
