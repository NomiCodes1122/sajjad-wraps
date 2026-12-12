
import React from "react";
import { FiMessageSquare, FiArrowUpRight } from "react-icons/fi";

const testimonials = [
  {
    id: 1,
    name: "Sheikh Khalid Bin Muhammad",
    review:
      "Absolutely love the handcrafted products! The quality is amazing and the delivery was quick.",
  },
  {
    id: 2,
    name: "Sheikh Yousaf Al Mazroi",
    review:
      "Beautiful wooden pieces! They give such a warm and aesthetic vibe to my home.",
  },
  {
    id: 3,
    name: "Sheikha Mariam",
    review:
      "Top-notch craftsmanship and super friendly customer service. Highly recommend!",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#101D2B] py-20 px-6 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C77B4B] uppercase mb-3">
            Client Experiences
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-[#E8E5DF]">
            What Our Customers Say
          </h2>

          <p className="mt-4 text-[#91A5AF] leading-relaxed">
            Discover what our customers think about their experience
            with our craftsmanship and services.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="group relative bg-[#20374A] border border-[#30495B] rounded-xl p-7 sm:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#C77B4B] hover:shadow-[0_15px_35px_rgba(0,0,0,0.25)]"
            >
              {/* Quote Icon */}
              <div className="flex items-center justify-between mb-7">
                <div className="w-11 h-11 rounded-lg bg-[#C77B4B]/15 flex items-center justify-center text-[#C77B4B] transition-all duration-300 group-hover:bg-[#C77B4B] group-hover:text-[#101D2B]">
                  <FiMessageSquare size={21} />
                </div>

                <span className="text-5xl leading-none font-serif text-[#C77B4B]/40">
                  ”
                </span>
              </div>

              {/* Review */}
              <p className="text-base text-[#E8E5DF] leading-relaxed mb-8">
                “{t.review}”
              </p>

              {/* Customer */}
              <div className="pt-5 border-t border-[#91A5AF]/20 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-[#E8E5DF]">
                    {t.name}
                  </h3>
                  <p className="text-xs text-[#91A5AF] mt-1">
                    Customer
                  </p>
                </div>

                <FiArrowUpRight className="text-xl text-[#C77B4B] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
