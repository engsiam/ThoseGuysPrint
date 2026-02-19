import { motion } from "framer-motion";
import { Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import clientAccolades from "@/assets/client-accolades.png";
import clientStolzmead from "@/assets/client-stolzmead.png";
import clientPac from "@/assets/client-pac.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-background/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight"
        >
          Custom Apparel
          <br />
          <span className="text-gradient-green">That Stands Out</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 md:mt-6 text-sm md:text-xl text-white/90 max-w-2xl mx-auto"
        >
          High-quality, fully personalized apparel crafted for 100% client satisfaction
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 md:mt-10 flex flex-row gap-3 sm:gap-4 justify-center"
        >
          <a
            href="#quote"
            className="bg-primary text-primary-foreground px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-lg hover:bg-primary/90 transition-colors whitespace-nowrap"
          >
            Become A Partner
          </a>
          <a
            href="#products"
            className="border-2 border-primary text-primary px-6 sm:px-10 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-lg hover:bg-primary/10 transition-colors whitespace-nowrap"
          >
            View Products
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <div className="flex -space-x-3">
            {[clientPac, clientCgs, clientAccolades, clientStolzmead, clientMad].map((src, i) => (
              <div
                key={i}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white border-2 border-[hsl(220,20%,20%)] shadow-md"
                style={{ zIndex: 5 - i }}
              >
                <img src={src} alt="Client logo" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="hidden sm:block w-[1px] h-10 bg-white" />
          <div className="flex items-center gap-2">
            <div className="flex text-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="text-xs sm:text-sm italic text-muted-foreground">Trusted by Distributors</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
