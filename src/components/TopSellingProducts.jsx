
import React, { useEffect, useRef, useState } from "react";
import { FiShoppingBag, FiArrowUpRight } from "react-icons/fi";

const products = [
  {
    id: 1,
    name: "Handmade Wooden Bowl",
    image: "/images/wooden-bowl.jpg",
    price: "$25.00",
    rating: 4.7,
  },
  {
    id: 2,
    name: "Rustic Wooden Candle Holder",
    image: "/images/candle-holder.jpg",
    price: "$18.00",
    rating: 4.3,
  },
  {
    id: 3,
    name: "Decorative Wooden Wall Art",
    image: "/images/wall-art.jpg",
    price: "$45.00",
    rating: 4.9,
  },
];

const TopSellingProducts = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleAddToCart = (product) => {
    alert(`Added "${product.name}" to cart!`);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 px-6 md:px-12 lg:px-20 bg-[#E8E5DF]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div
          className={`text-center mb-14 transition-all duration-700 ease-out motion-reduce:transition-none ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C77B4B] mb-3">
            Customer Favourites
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#101D2B]">
            Top Selling Products
          </h2>

          <p className="mt-4 text-[#526574] max-w-xl mx-auto leading-relaxed">
            Explore our popular wooden creations, thoughtfully designed
            to add character and style to your space.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`group bg-white rounded-xl overflow-hidden border border-[#D5D9D9] shadow-sm transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(16,29,43,0.12)] hover:border-[#C77B4B]/60 motion-reduce:transition-none ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : "0ms",
              }}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-[#20374A]">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-64 object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transform-none"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-[#101D2B]/0 group-hover:bg-[#101D2B]/20 transition-colors duration-500" />

                {/* Copper Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#C77B4B]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Image Corner Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#101D2B]/80 text-[#E8E5DF] flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <FiArrowUpRight size={20} />
                </div>
              </div>

              {/* Product Details */}
              <div className="p-6 text-center">

                <h3 className="text-lg font-semibold text-[#101D2B] group-hover:text-[#C77B4B] transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Rating */}
                <p className="text-sm text-[#526574] mt-3">
                  <span className="text-[#C77B4B]">★</span>{" "}
                  {product.rating} / 5
                </p>

                {/* Price */}
                <p className="text-xl font-bold text-[#20374A] mt-3">
                  {product.price}
                </p>

                {/* Add to Cart */}
                <div className="mt-6">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="group/btn relative overflow-hidden inline-flex items-center justify-center gap-2 w-full sm:w-auto min-w-[170px] px-6 py-3.5 rounded-md bg-[#C77B4B] text-[#101D2B] font-semibold text-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(199,123,75,0.3)]"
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
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TopSellingProducts;
