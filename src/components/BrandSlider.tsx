import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// --- Assets Imports ---
import AnheuserBuschLogo from "@/assets/Anheuser-Busch.webp";
import BlueLogo from "@/assets/Blue-Logo.webp";
import CocacolaLogo from "@/assets/Cocacola-Logo.webp";
import DraftKingLogo from "@/assets/Draft-Kings-Logo.webp";
import fanduelLogo from "@/assets/Fanduel-Logo.webp";
import HeinekenLogo from "@/assets/Heineken-Logo.webp";
import LGLogo from "@/assets/LG-Logo-01.webp";
import metaLogo from "@/assets/Meta-Logo.webp";
import MinhiganStateLogo from "@/assets/Minhigan-state-Logo.webp";
import NetflixLogo from "@/assets/Netflix-Logo.webp";
import OldSpiceLogo from "@/assets/Old-Spice-Logo.webp";
import SpiritLogo from "@/assets/Spirit-Logo.webp";
import SplunkLogo from "@/assets/Splunk-logo.webp";
import StarzLogo from "@/assets/Starz-HD-Logo.webp";
import WestinghouseLogo from "@/assets/Westinghouse-Logo.webp";

// --- Brands Data ---
const brands = [
  { name: "FanDuel", logo: fanduelLogo },
  { name: "Meta", logo: metaLogo },
  { name: "Westinghouse", logo: WestinghouseLogo },
  { name: "Michigan State", logo: MinhiganStateLogo },
  { name: "Netflix", logo: NetflixLogo },
  { name: "Coca-Cola", logo: CocacolaLogo },
  { name: "Anheuser-Busch", logo: AnheuserBuschLogo },
  { name: "Heineken", logo: HeinekenLogo },
  { name: "DraftKings", logo: DraftKingLogo },
  { name: "Old Spice", logo: OldSpiceLogo },
  { name: "Blue", logo: BlueLogo },
  { name: "LG", logo: LGLogo },
  { name: "Splunk", logo: SplunkLogo },
  { name: "Starz", logo: StarzLogo },
  { name: "Spirit", logo: SpiritLogo },
];

const TrustedBrands = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);


  const scrollPosRef = useRef(0);

  // --- 1. Auto Infinite Scroll Logic ---
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

   
    scrollPosRef.current = scrollContainer.scrollLeft;

    const scrollSpeed = 0.3;
    let animationId: number;

    const animateScroll = () => {
      if (!isPaused && scrollContainer) {
        scrollPosRef.current += scrollSpeed;

        if (scrollPosRef.current >= scrollContainer.scrollWidth / 2) {
          scrollPosRef.current = 0;
        }

        scrollContainer.scrollLeft = scrollPosRef.current;
      } else {
        scrollPosRef.current = scrollContainer.scrollLeft;
      }

      animationId = requestAnimationFrame(animateScroll);
    };

    animationId = requestAnimationFrame(animateScroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  // --- 2. Manual Arrow Click Logic ---
  const scrollManual = (direction: "left" | "right") => {
    if (scrollRef.current) {
      setIsPaused(true);
      const scrollAmount = 300;

      // নতুন পজিশন ক্যালকুলেট করা
      const currentScroll = scrollRef.current.scrollLeft;
      const targetScroll =
        direction === "right"
          ? currentScroll + scrollAmount
          : currentScroll - scrollAmount;

      scrollRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });

      scrollPosRef.current = targetScroll;

      setTimeout(() => {
        setIsPaused(false);
      }, 500);
    }
  };

  return (
    <section className="bg-white py-16 border-b border-gray-100 overflow-hidden">
      {/* --- Header --- */}
      <div className="mx-auto max-w-7xl px-4 text-center mb-12">
        <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
          Trusted by Leading Brands
        </h2>
        <p className="mt-4 text-sm text-[#6b7280] max-w-2xl mx-auto">
          Through our distributors, we've had the privilege of working with
          companies of all sizes across various industries.
        </p>
      </div>

      {/* --- Slider Container --- */}
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-center gap-4 sm:gap-6 relative">
        {/* Left Arrow Button */}
        <button
          onClick={() => scrollManual("left")}
          className="hidden sm:flex items-center justify-center h-12 w-12 rounded-full border border-gray-200 text-gray-400 hover:text-primary hover:border-primary hover:bg-gray-50 transition-all z-20 shadow-sm bg-white"
          aria-label="Scroll Left"
        >
          <ChevronLeft size={28} strokeWidth={2} />
        </button>

        {/* Scrollable Area */}
        <div
          className="flex-1 overflow-hidden relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Fade Gradients */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Actual List Container */}
          <div
            ref={scrollRef}
            className="flex items-center overflow-x-hidden cursor-pointer no-scrollbar"
            style={{ whiteSpace: "nowrap" }}
          >
            {/* Loop 1 */}
            <div className="flex items-center gap-16 pr-16 flex-shrink-0">
              {brands.map((brand, index) => (
                <BrandItem key={`s1-${index}`} brand={brand} />
              ))}
            </div>

            {/* Loop 2 (Duplicate) */}
            <div className="flex items-center gap-16 pr-16 flex-shrink-0">
              {brands.map((brand, index) => (
                <BrandItem key={`s2-${index}`} brand={brand} />
              ))}
            </div>

            {/* Loop 3 (Extra Buffer for large screens) */}
            <div className="flex items-center gap-16 pr-16 flex-shrink-0">
              {brands.map((brand, index) => (
                <BrandItem key={`s3-${index}`} brand={brand} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={() => scrollManual("right")}
          className="hidden sm:flex items-center justify-center h-12 w-12 rounded-full border border-gray-200 text-gray-400 hover:text-primary hover:border-primary hover:bg-gray-50 transition-all z-20 shadow-sm bg-white"
          aria-label="Scroll Right"
        >
          <ChevronRight size={28} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
};

// --- Helper: Brand Item Component ---
const BrandItem = ({ brand }: { brand: { name: string; logo: string } }) => (
  <div className="flex-shrink-0">
    <img
      src={brand.logo}
      alt={brand.name}
      className="h-12 sm:h-16 w-auto object-contain transition-transform duration-300 hover:scale-110 select-none"
      draggable="false"
      loading="lazy"
    />
  </div>
);

export default TrustedBrands;
