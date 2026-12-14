
import { useState } from "react";
import {
  FiPlus,
  FiMinus,
  FiArrowUpRight,
  FiMessageCircle,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const faqCategories = [
  {
    name: "General",
    questions: [
      {
        question: "What is PrimeCraft?",
        answer:
          "PrimeCraft is an interior design and renovation service provider specializing in carpentry, wallpaper installation, wall wrapping, painting, and customized interior solutions.",
      },
      {
        question: "Where is PrimeCraft located?",
        answer:
          "PrimeCraft serves customers in Dubai, UAE. Contact our team to discuss your location and project requirements.",
      },
      {
        question: "How can I contact PrimeCraft?",
        answer:
          "You can contact us through our website contact page, phone, or WhatsApp. Our team will help you discuss your project.",
      },
    ],
  },
  {
    name: "Services",
    questions: [
      {
        question: "What services does PrimeCraft offer?",
        answer:
          "Our services include carpentry, furniture work, wallpaper installation, wall wrapping, wall cladding, SPC and WPC flooring, WPC panels, 3D pictures, TV units, and custom interior work.",
      },
      {
        question: "Do you provide custom furniture and carpentry?",
        answer:
          "Yes. We provide customized carpentry and furniture solutions based on your space, design preferences, and project requirements.",
      },
      {
        question: "Do you install wallpaper and wall wraps?",
        answer:
          "Yes. We provide wallpaper installation and wall wrapping services to enhance and transform interior spaces.",
      },
      {
        question: "Can I request a customized interior design?",
        answer:
          "Yes. You can discuss your ideas and requirements with our team. We can help you explore suitable designs and solutions for your space.",
      },
    ],
  },
  {
    name: "Pricing & Booking",
    questions: [
      {
        question: "How can I get a project quotation?",
        answer:
          "Contact our team with your project details, measurements, and reference images if available. We will discuss your requirements and provide a quotation.",
      },
      {
        question: "Do you offer free consultations?",
        answer:
          "Please contact our team to confirm consultation availability and any applicable charges for your project.",
      },
      {
        question: "How do I book a service?",
        answer:
          "You can reach us through our Contact page or WhatsApp. Share your project details and our team will guide you through the next steps.",
      },
    ],
  },
  {
    name: "Projects & Installation",
    questions: [
      {
        question: "How long does a project take?",
        answer:
          "Project timelines depend on the type of service, size of the space, materials, and complexity of the work. We can provide an estimated timeline after reviewing your requirements.",
      },
      {
        question: "Can I share reference pictures of my desired design?",
        answer:
          "Yes. You can share reference pictures, inspiration designs, and measurements with our team to help us understand your expectations.",
      },
      {
        question: "Can I see examples of your previous work?",
        answer:
          "Yes. Visit our Gallery and Collections pages to explore examples of our interior, carpentry, and renovation projects.",
      },
    ],
  },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("General");
  const [openQuestion, setOpenQuestion] = useState(0);

  const selectedCategory = faqCategories.find(
    (category) => category.name === activeCategory
  );

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenQuestion(0);
  };

  return (
    <div className="bg-[#101D2B] text-[#E8E5DF] min-h-screen">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#20374A]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(199,123,75,0.13),transparent_45%)]" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 py-24 md:py-32 text-center">
          <p className="text-[#C77B4B] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
            PrimeCraft Support
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Frequently Asked{" "}
            <span className="text-[#C77B4B]">Questions</span>
          </h1>

          <p className="text-[#91A5AF] max-w-2xl mx-auto text-base sm:text-lg leading-8">
            Find answers to common questions about our interior design,
            carpentry, renovation, and installation services.
          </p>

          <div className="w-20 h-[2px] bg-[#C77B4B] mx-auto mt-8" />
        </div>
      </section>

      {/* FAQ Content */}
      <section className="max-w-5xl mx-auto px-6 sm:px-10 py-20 md:py-24">

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {faqCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => handleCategoryChange(category.name)}
              className={`px-5 py-3 rounded-md text-sm font-semibold transition-all duration-300 ${
                activeCategory === category.name
                  ? "bg-[#C77B4B] text-[#101D2B] shadow-lg shadow-[#C77B4B]/10"
                  : "bg-[#20374A] text-[#E8E5DF] hover:bg-[#2B465C]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Questions */}
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <p className="text-[#C77B4B] text-xs uppercase tracking-[0.2em] font-semibold mb-2">
              Explore Answers
            </p>

            <h2 className="text-2xl sm:text-3xl font-bold">
              {selectedCategory.name}
            </h2>
          </div>

          <div className="space-y-4">
            {selectedCategory.questions.map((item, index) => {
              const isOpen = openQuestion === index;

              return (
                <div
                  key={item.question}
                  className={`border rounded-lg overflow-hidden transition-all duration-300 ${
                    isOpen
                      ? "border-[#C77B4B]/70 bg-[#20374A]"
                      : "border-[#20374A] bg-[#142536] hover:border-[#C77B4B]/40"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                    className="w-full flex items-center justify-between gap-5 text-left p-5 sm:p-6"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-sm sm:text-base font-semibold leading-7 ${
                        isOpen ? "text-[#E8A078]" : "text-[#E8E5DF]"
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-[#C77B4B] text-[#101D2B]"
                          : "bg-[#101D2B] text-[#C77B4B]"
                      }`}
                    >
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#91A5AF] leading-7 border-t border-[#C77B4B]/20">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-[#20374A] bg-[#142536]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 py-20 text-center">
          <div className="w-14 h-14 rounded-full bg-[#C77B4B]/10 text-[#C77B4B] flex items-center justify-center mx-auto mb-6">
            <FiMessageCircle size={25} />
          </div>

          <p className="text-[#C77B4B] text-xs uppercase tracking-[0.25em] font-semibold mb-4">
            Need More Information?
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mb-5">
            Still Have Questions?
          </h2>

          <p className="text-[#91A5AF] max-w-xl mx-auto leading-7 mb-9">
            Our team is ready to help you discuss your project and find
            the right interior solution.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#C77B4B] text-[#101D2B] px-7 py-4 rounded-md font-bold text-sm transition-all duration-300 hover:bg-[#E8A078] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#C77B4B]/20"
          >
            Contact Our Team
            <FiArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
