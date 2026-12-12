
import { FiPhone } from "react-icons/fi";

export default function CallButton() {
  return (
    <a
      href="tel:+971562316340"
      aria-label="Call Sajjad Wraps"
      className="fixed bottom-24 right-6 z-50 group"
    >
      {/* Outer Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-[#C77B4B]/40 animate-[ping_2s_ease-out_infinite]" />

      {/* Secondary Pulse Ring */}
      <span className="absolute inset-0 rounded-full border-2 border-[#E8A078]/60 animate-[ping_2s_ease-out_infinite_1s]" />

      {/* Floating Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#C77B4B] text-[#101D2B] shadow-[0_5px_20px_rgba(199,123,75,0.35)] transition-all duration-300 animate-[float_3s_ease-in-out_infinite] group-hover:scale-110 group-hover:bg-[#E8A078] group-hover:shadow-[0_8px_28px_rgba(199,123,75,0.5)]">

        <FiPhone
          size={24}
          className="transition-transform duration-300 group-hover:rotate-12"
        />
      </span>

      {/* Tooltip */}
      <span className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-[#20374A] px-3 py-2 text-xs font-semibold text-[#E8E5DF] opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Call Us
      </span>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </a>
  );
}
