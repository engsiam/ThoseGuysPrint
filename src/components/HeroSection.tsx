import { SLIDES } from "@/data/slider";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import TrustedClients from "./TrustedClients";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const activeSlide = SLIDES[currentSlide];

  return (
    // CHANGED: min-h-[75vh] for mobile (75%), md:min-h-[85vh] for desktop (85% instead of 100%)
    <section className="relative w-full flex items-center justify-center overflow-hidden group min-h-[75vh] md:min-h-[85vh] py-16 md:py-0">
      {/* Background Image Slider */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={`bg-${activeSlide.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${activeSlide.image})` }}
        />
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 z-20 p-1.5 sm:p-3 rounded-full bg-black/20 hover:bg-black/60 text-white backdrop-blur-sm transition-all opacity-100 sm:opacity-0 group-hover:opacity-100"
        aria-label="Previous slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4 sm:w-6 sm:h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 z-20 p-1.5 sm:p-3 rounded-full bg-black/20 hover:bg-black/60 text-white backdrop-blur-sm transition-all opacity-100 sm:opacity-0 group-hover:opacity-100"
        aria-label="Next slide"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-4 h-4 sm:w-6 sm:h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      {/* Main Content Container */}
      <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={`content-${activeSlide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full flex flex-col items-center"
          >
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold leading-none tracking-tight text-white drop-shadow-md">
              <span className="block pb-1 md:pb-2">
                {activeSlide.titleLine1}
              </span>
              <span className="block text-[#00B050]">
                {activeSlide.titleLine2}
              </span>
            </h1>
            <p className="mt-3 md:mt-6 text-xs sm:text-base md:text-xl text-white/90 max-w-xs sm:max-w-2xl mx-auto drop-shadow-sm">
              {activeSlide.subtitle}
            </p>

            <div className="mt-6 md:mt-10 flex flex-row gap-2 sm:gap-4 justify-center items-center w-full px-2">
              <Link
                to={activeSlide.primaryBtnLink}
                className="bg-[#00B050] text-white px-4 py-2.5 sm:px-10 sm:py-4 rounded-full font-semibold text-[13px] sm:text-lg hover:bg-[#00B050]/90 transition-colors whitespace-nowrap shadow-md"
              >
                {activeSlide.primaryBtnText}
              </Link>
              <Link
                to={activeSlide.secondaryBtnLink}
                className="border-2 border-[#00B050] text-[#00B050] bg-black/30 backdrop-blur-md px-4 py-2.5 sm:px-10 sm:py-4 rounded-full font-semibold text-[13px] sm:text-lg hover:bg-[#00B050]/20 transition-colors whitespace-nowrap shadow-md"
              >
                {activeSlide.secondaryBtnText}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Trusted Clients Section */}
        <div className="mt-10 sm:mt-14 w-full">
          <TrustedClients />
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2 sm:gap-3">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-300 rounded-full shadow-sm ${
              index === currentSlide
                ? "w-3 h-3 sm:w-4 sm:h-4 bg-white"
                : "w-2 h-2 sm:w-3 sm:h-3 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
