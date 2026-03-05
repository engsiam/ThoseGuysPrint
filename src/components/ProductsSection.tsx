import { motion } from "framer-motion";

import AmericanFootball from "@/assets/AmericanFootball-Cat-01-1.jpg";
import baseball from "@/assets/BaseBall-Cat-01.jpg";
import basketball from "@/assets/BasketBall-Cat-01.jpg";
import bomber from "@/assets/Bomber-Jacket.webp";
import hockey from "@/assets/Hockey-Cat-01-1.jpg";
import letterman from "@/assets/LettermanJacket-Cat-01.jpg";
import seeMoreBg from "@/assets/see-more-bg.png";
import football from "@/assets/Soccer-Cat-01.jpg";
import { Link } from "react-router-dom";

const MotionLink = motion(Link);

const products = [
  { name: "Letterman", image: letterman, link: "/lettermanjacket" },
  { name: "Bomber", image: bomber, link: "/bomberjacket" },
  { name: "Basketball", image: basketball, link: "/basketball-jersey" },
  { name: "Hockey", image: hockey, link: "/hockey-jerseys" },
  { name: "Baseball", image: baseball, link: "/baseball" },
  { name: "Football", image: AmericanFootball, link: "/football-jerseys" },
  { name: "Soccer", image: football, link: "/soccer-jersey" },
];

const ProductsSection = () => {
  return (
    <section
      id="products"
      className="section-padding bg-gradient-to-br from-[hsl(120,40%,95%)] via-[hsl(130,35%,93%)] to-[hsl(140,30%,90%)]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
            What We Do
          </h2>
          <p className="mt-4 text-[hsl(0,0%,35%)] text-lg max-w-xl mx-auto">
            Custom apparel production designed to meet your client's needs
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <MotionLink
              to={product.link}
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl"
            >
              <div className="aspect-[4/4] overflow-hidden rounded-xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                <h3 className="font-display text-xl md:text-2xl font-bold text-white uppercase tracking-wider drop-shadow-md bg-black/50 px-2 py-1 rounded">
                  {product.name}
                </h3>
              </div>
            </MotionLink>
          ))}

          <MotionLink
            to="/portfolio"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
            className="aspect-[4/4] rounded-xl overflow-hidden relative flex items-center justify-center cursor-pointer group"
          >
            <img
              src={seeMoreBg}
              alt="See more products"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Darkened overlay that gets slightly darker on hover to make the green pop */}
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/75 transition-colors duration-300" />

            {/* Content Wrapper */}
            <div className="group cursor-pointer inline-flex items-center gap-3 relative">
              {/* Text */}
              <div className="relative">
                <span
                  className="font-display text-xl md:text-4xl font-black text-white 
                     group-hover:text-[#00B050] transition-colors duration-300 tracking-wider"
                >
                  SEE MORE
                </span>

                {/* Underline */}
                <div
                  className="absolute left-0 -bottom-1 w-full h-[3px] 
                    bg-[#00B050] scale-x-0 origin-left 
                    group-hover:scale-x-100 
                    transition-transform duration-300 ease-out"
                ></div>
              </div>

              {/* Hand Icon (Always Visible) */}
              <svg
                className="w-7 h-7 text-[#00B050] transition-transform duration-300 group-hover:translate-x-1"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 13V4.5a1.5 1.5 0 0 1 3 0V12" />
                <path d="M11 11.5v-2a1.5 1.5 0 0 1 3 0v2" />
                <path d="M14 10.5v-1a1.5 1.5 0 0 1 3 0v2" />
                <path d="M17 11.5v-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-2c-2.5 0-5-2-5-5v-5.5a1.5 1.5 0 0 1 3 0v3" />
              </svg>
            </div>
          </MotionLink>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
