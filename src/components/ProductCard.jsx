
import React, { useEffect, useRef, useState } from "react";
import { FiShoppingBag, FiArrowUpRight } from "react-icons/fi";

const ProductCard = ({ product }) => {
  const rating = Math.max(0, Math.min(5, Number(product.rating) || 0));

  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    if (!card) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(card);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`group bg-white border border-[#D5D9D9] rounded-xl overflow-hidden shadow-sm transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#C77B4B]/60 hover:shadow-[0_18px_40px_rgba(16,29,43,0.12)] motion-reduce:transition-none ${
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-10"
      }`}
    >

      {/* Product Image */}
      <div className="relative overflow-hidden bg-[#20374A]">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-52 object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
        />

        <div className="absolute inset-0 bg-[#101D2B]/0 group-hover:bg-[#101D2B]/10 transition-colors duration-500" />
      </div>

      {/* Product Details */}
      <div className="p-5">

        <h3 className="text-lg font-semibold text-[#101D2B] transition-colors duration-300 group-hover:text-[#C77B4B]">
          {product.title}
        </h3>

        {/* Price */}
        <p className="text-xl font-bold text-[#20374A] mt-2">
          ${product.price}
        </p>

        {/* Rating */}
        <div
          className="flex items-center gap-1 mt-3 text-sm"
          aria-label={`Rating ${rating} out of 5`}
        >
          <span className="text-[#C77B4B] tracking-wider">
            {"★".repeat(Math.floor(rating))}
            {"☆".repeat(5 - Math.floor(rating))}
          </span>

          <span className="text-[#526574] ml-1">
            {rating.toFixed(1)} / 5
          </span>
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          className="group/btn relative overflow-hidden mt-5 w-full flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#C77B4B] text-[#101D2B] font-semibold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(199,123,75,0.3)]"
        >
          <span className="absolute inset-0 bg-[#E8A078] -translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500 ease-out" />

          <FiShoppingBag className="relative z-10 text-lg" />

          <span className="relative z-10">
            Add to Cart
          </span>

          <FiArrowUpRight className="relative z-10 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
        </button>

      </div>
    </div>
  );
};

export default ProductCard;
