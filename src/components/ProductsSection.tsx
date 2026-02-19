import { motion } from "framer-motion";

import letterman from "@/assets/LettermanJacket-Cat-01.jpg";
import seeMoreBg from "@/assets/see-more-bg.png";
import bomber from "@/assets/Bomber-Jacket.webp";
import basketball from "@/assets/BasketBall-Cat-01.jpg";
import hockey from "@/assets/Hockey-Cat-01-1.jpg";
import baseball from "@/assets/BaseBall-Cat-01.jpg";
import football from "@/assets/Soccer-Cat-01.jpg";
import soccer from "@/assets/product-soccer.jpg";

const products = [
  { name: "Letterman", image: letterman },
  { name: "Bomber", image: bomber },
  { name: "Basketball", image: basketball },
  { name: "Hockey", image: hockey },
  { name: "Baseball", image: baseball },
  { name: "Football", image: football },
  { name: "Soccer", image: soccer },
];

const ProductsSection = () => {
  return (
    <section id="products" className="section-padding bg-gradient-to-br from-[hsl(120,40%,95%)] via-[hsl(130,35%,93%)] to-[hsl(140,30%,90%)]">
      <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold text-[hsl(0,0%,15%)]">What We Do</h2>
        <p className="mt-4 text-[hsl(0,0%,35%)] text-lg max-w-xl mx-auto">
          Custom apparel production designed to meet your client's needs
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-xl cursor-pointer"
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
              <h3 className="font-display text-xl md:text-2xl font-bold text-white uppercase tracking-wider drop-shadow-md">{product.name}</h3>
            </div>
          </motion.div>
        ))}

        <motion.a
          href="#quote"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
          className="aspect-[4/4] rounded-xl overflow-hidden relative flex items-center justify-center cursor-pointer group"
        >
          <img src={seeMoreBg} alt="See more products" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
          <span className="relative font-display text-xl md:text-2xl font-bold text-white tracking-wider">
            SEE MORE
          </span>
        </motion.a>
      </div>
      </div>
    </section>
  );
};

export default ProductsSection;
