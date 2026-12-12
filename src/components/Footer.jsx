
import { Link } from "react-router-dom";
import { FiInstagram, FiArrowUpRight } from "react-icons/fi";
import { SiFacebook, SiTiktok, SiYoutube } from "react-icons/si";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinkClass =
    "text-[#91A5AF] hover:text-[#E8A078] transition-colors duration-300";

  return (
    <footer className="bg-[#101D2B] text-[#E8E5DF] mt-16">

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14 grid gap-12 md:grid-cols-3 text-sm">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-[#C77B4B] mb-4">
            Sajjad Wraps
          </h3>

          <p className="leading-relaxed text-[#91A5AF] max-w-sm">
            Transforming spaces through quality woodwork, elegant wallpapers,
            modern wall wrapping and creative interior solutions.
          </p>

          <div className="mt-6 w-14 h-[3px] bg-[#C77B4B] rounded-full" />
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-lg font-semibold text-[#E8E5DF] mb-5">
            Explore
          </h4>

          <ul className="space-y-3">
            <li>
              <Link to="/" className={footerLinkClass}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/collections" className={footerLinkClass}>
                Collections
              </Link>
            </li>

            <li>
              <Link to="/gallery" className={footerLinkClass}>
                Gallery
              </Link>
            </li>

            <li>
              <Link to="/about" className={footerLinkClass}>
                About
              </Link>
            </li>

            <li>
              <Link to="/contact" className={footerLinkClass}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-[#E8E5DF] mb-5">
            Get in Touch
          </h4>

          <ul className="space-y-3 text-[#91A5AF]">

            <li>
              <a
                href="mailto:sajjadtacnicalinteriordesionhu@gmail.com"
                className={footerLinkClass}
              >
                sajjadtacnicalinteriordesionhu@gmail.com
              </a>
            </li>

            {/* Phone Numbers */}
            <li>
              <a href="tel:+971562316340" className={footerLinkClass}>
                +971 56 231 6340
              </a>
            </li>

            {/* WhatsApp */}
            <li className="pt-2">
              <a
                href="https://wa.me/971556724192"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C77B4B] hover:text-[#E8A078] transition-colors duration-300 group"
              >
                Chat on WhatsApp
                <FiArrowUpRight className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>
            </li>

            {/* Address */}
            <li className="pt-2 text-[#91A5AF] leading-relaxed">
              Dera,<br />
              Dubai, UAE
            </li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <a
              href="https://www.instagram.com/sajjad_hussain_302?fqnt=b3ozMmc0cGpnbzh0&utm_source=ig_contact_invite"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-lg bg-[#20374A] flex items-center justify-center text-[#E8E5DF] hover:bg-[#C77B4B] hover:text-[#101D2B] hover:-translate-y-1 transition-all duration-300"
            >
              <FiInstagram size={19} />
            </a>

            <a
              href="https://www.tiktok.com/@sajjadhussainrwana302?_r=1&_t=ZS-9C6zVnqbrfR"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-lg bg-[#20374A] flex items-center justify-center text-[#E8E5DF] hover:bg-[#C77B4B] hover:text-[#101D2B] hover:-translate-y-1 transition-all duration-300"
            >
              <SiTiktok size={19} />
            </a>

             <a
              href="https://youtube.com/@sajjadhussain-nm2ev?si=PC4xb4FIen3VXqBg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-lg bg-[#20374A] flex items-center justify-center text-[#E8E5DF] hover:bg-[#C77B4B] hover:text-[#101D2B] hover:-translate-y-1 transition-all duration-300"
            >
              <SiYoutube size={19} />
            </a>

            
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#20374A]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#91A5AF]">

          <p>
            © {currentYear} Sajjad Wraps. All rights reserved.
          </p>

          <p className="text-[#C77B4B] tracking-wide">
            Crafted with attention to detail.
          </p>

        </div>
      </div>
    </footer>
  );
}
