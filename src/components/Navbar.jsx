
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/collections", label: "Collections" },
    { to: "/about", label: "About" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="bg-[#101D2B] border-b border-[#20374A] sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">

        {/* Brand Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="../../dist/images/logo.jpeg"
            alt="Sajjad Wraps"
            className="h-11 w-auto object-contain rounded-lg"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative group text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? "text-[#C77B4B]"
                    : "text-[#E8E5DF] hover:text-[#E8A078]"
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative block py-2">
                  {link.label}

                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-[#C77B4B] transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Contact Button */}
        <Link
          to="/contact"
          className="hidden md:inline-flex items-center gap-2 bg-[#C77B4B] text-[#101D2B] px-5 py-3 rounded-md text-sm font-semibold transition-all duration-300 hover:bg-[#E8A078] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(199,123,75,0.25)] group"
        >
          Get in Touch
          <FiArrowUpRight className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-[#C77B4B] hover:text-[#E8A078] transition-colors duration-300"
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#101D2B] border-t border-[#20374A] px-6 py-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block py-3 text-sm font-medium border-b border-[#20374A] transition-colors duration-300 ${
                  isActive
                    ? "text-[#C77B4B]"
                    : "text-[#E8E5DF] hover:text-[#E8A078]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-5 flex items-center justify-center gap-2 w-full bg-[#C77B4B] text-[#101D2B] py-3 rounded-md font-semibold text-sm transition-all duration-300 hover:bg-[#E8A078]"
          >
            Get in Touch
            <FiArrowUpRight />
          </Link>
        </div>
      )}
    </header>
  );
}
