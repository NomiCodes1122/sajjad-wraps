
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";
import { FiInstagram } from "react-icons/fi";
import { SiFacebook, SiTiktok } from "react-icons/si";

export default function Contact() {
  return (
    <section className="bg-[#E8E5DF] py-20 sm:py-24 px-5 sm:px-10">
      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <div className="mb-14 sm:mb-16 text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C77B4B]">
            Get in Touch
          </span>

          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold text-[#101D2B]">
            Contact Us
          </h1>

          <div className="w-16 h-1 bg-[#C77B4B] rounded-full mx-auto mt-5" />

          <p className="mt-5 text-[#20374A] leading-relaxed">
            Visit us, talk to our team, or reach out online — we’re here to help
            with your interior, woodwork, wallpaper, and wrapping needs.
          </p>
        </div>

        {/* CONTACT CARDS */}
        <div className="grid gap-7 md:grid-cols-3 items-stretch">

          {/* VISIT OUR OFFICE */}
          <div className="group bg-white rounded-2xl p-8 sm:p-9 text-center border border-[#20374A]/10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#101D2B] flex items-center justify-center text-2xl text-[#C77B4B] group-hover:bg-[#C77B4B] group-hover:text-[#101D2B] transition-colors duration-300">
              <FiMapPin />
            </div>

            <h3 className="text-xl font-semibold text-[#101D2B] mb-4">
              Visit Our Office
            </h3>

            <div className="w-10 h-0.5 bg-[#C77B4B] mx-auto mb-5 group-hover:w-16 transition-all duration-300" />

            <p className="text-[#20374A] leading-relaxed">
              Dera
              <br />
              Dubai, UAE
            </p>
          </div>

          {/* TALK TO US */}
          <div className="group relative bg-[#101D2B] rounded-2xl p-8 sm:p-10 text-center shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#C77B4B]" />

            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#20374A] flex items-center justify-center text-3xl text-[#C77B4B] group-hover:bg-[#C77B4B] group-hover:text-[#101D2B] transition-colors duration-300">
              <FiPhone />
            </div>

            <h3 className="text-2xl font-semibold text-[#E8E5DF] mb-5">
              Talk to Us
            </h3>

            <div className="w-12 h-0.5 bg-[#C77B4B] mx-auto mb-6" />

            <ul className="space-y-3 text-[#E8E5DF]">
              <li>
                <a
                  href="tel:+971556724192"
                  className="inline-flex items-center justify-center gap-2 hover:text-[#E8A078] transition-colors duration-200"
                >
                  +971 56 231 6340
                  <FiArrowUpRight size={14} />
                </a>
              </li>

              


          
            </ul>

            <p className="mt-7 text-sm text-[#91A5AF]">
              Available for calls & consultations
            </p>
          </div>

          {/* MAIL & SOCIAL */}
          <div className="group bg-white rounded-2xl p-8 sm:p-9 text-center border border-[#20374A]/10 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#101D2B] flex items-center justify-center text-2xl text-[#C77B4B] group-hover:bg-[#C77B4B] group-hover:text-[#101D2B] transition-colors duration-300">
              <FiMail />
            </div>

            <h3 className="text-xl font-semibold text-[#101D2B] mb-4">
              Mail & Reach Us
            </h3>

            <div className="w-10 h-0.5 bg-[#C77B4B] mx-auto mb-5 group-hover:w-16 transition-all duration-300" />

            <a
              href="mailto:grandpointdecor@gmail.com"
              className="inline-block text-sm sm:text-base text-[#20374A] hover:text-[#C77B4B] transition-colors duration-200 break-all"
            >
              sajjadtacnicalinteriordesionhu@gmail.com
            </a>

            <p className="mt-7 mb-4 text-sm font-medium text-[#101D2B]">
              Follow Us
            </p>

            <div className="flex justify-center gap-4">
              <a
                href="https://www.instagram.com/sajjad_hussain_302?fqnt=b3ozMmc0cGpnbzh0&utm_source=ig_contact_invite"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#101D2B] text-[#C77B4B] flex items-center justify-center text-xl hover:bg-[#C77B4B] hover:text-[#101D2B] hover:-translate-y-1 transition-all duration-300"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>

              <a
                href="https://www.tiktok.com/@sajjadhussainrwana302?_r=1&_t=ZS-9C6zVnqbrfR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#101D2B] text-[#C77B4B] flex items-center justify-center text-xl hover:bg-[#C77B4B] hover:text-[#101D2B] hover:-translate-y-1 transition-all duration-300"
                aria-label="TikTok"
              >
                <SiTiktok />
              </a>

                <a
                href="https://www.fb.com/l/6lp1kJRRR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full bg-[#101D2B] text-[#C77B4B] flex items-center justify-center text-xl hover:bg-[#C77B4B] hover:text-[#101D2B] hover:-translate-y-1 transition-all duration-300"
                aria-label="TikTok"
              >
                <SiFacebook />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
