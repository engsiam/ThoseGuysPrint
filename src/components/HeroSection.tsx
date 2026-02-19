import heroBg from "@/assets/hero-bg.jpg";
import { motion } from "framer-motion";
import TrustedClients from "./TrustedClients";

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
          High-quality, fully personalized apparel crafted for 100% client
          satisfaction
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

        <TrustedClients />
      </div>
    </section>
  );
};

export default HeroSection;
