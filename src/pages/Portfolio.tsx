import CommonLayout from "@/components/CommonLayout";
import { animate, motion, useInView } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

// --- Assets Imports ---
import heroBg from "@/assets/hero-bg.jpg";
// Product Images
import AmericanFootball from "@/assets/AmericanFootball-Cat-01-1.webp";
import Athletic from "@/assets/Athletic-Shorts-2.webp";
import BaseBall from "@/assets/BaseBall-Cat-01.webp";
import BasketBall from "@/assets/BasketBall-Cat-01.webp";
import Bomber from "@/assets/Bomber-Jacket.webp";
import FP07 from "@/assets/FP07-1.webp";
import BaseBalls from "@/assets/Group-1321314789.webp";
import sliderOne from "@/assets/Group-1321314790.webp";
import Hockey from "@/assets/Hockey-Cat-01-1.webp";
import LettermanJacket from "@/assets/LettermanJacket-Cat-01.webp";
import Soccer from "@/assets/Soccer-Cat-01.webp";
import TransformationProcess from "@/assets/TransformationProcess-002.webp";
import Tshirt from "@/assets/Tshirt-Cat-01.webp";
import Hoodiemaster from "@/assets/Up01-Hoodie.webp";
import Lacrosse from "@/assets/Up01-Lacrosse.webp";
import Polos from "@/assets/Up01-Polos.webp";
import WorkWears from "@/assets/Work-Wears.webp";
// Project Images

import f2jack from "@/assets/F1-Jack-2026.webp";
import projectBaseball from "@/assets/FP01-1.webp";
import projectVolleyball from "@/assets/FP02-1.webp";
import fp03 from "@/assets/FP03-1.webp";
import FP04 from "@/assets/FP04-1.webp";
import FP06 from "@/assets/FP06-1.webp";
import Puffer from "@/assets/Puffer-jack-2026.webp";
import Softshell from "@/assets/Softshell-Protfolio-2026.webp";

// --- Icons ---
import BrandSlider from "@/components/BrandSlider";
import Contact from "@/components/ContactSection";
import SupportSection from "@/components/SupportSection";
import TrustedClients from "@/components/TrustedClients";
import {
  Clock3,
  Headphones,
  MoveHorizontal,
  Palette,
  Ruler,
  Star,
  Tag,
} from "lucide-react";

// --- Types ---
type ProductTile = {
  name: string;
  image: string;
};

type ProjectCard = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
};

type SupportItem = {
  title: string;
  description: string;
  icon: any;
};

// --- Data ---
const highlightedProducts: ProductTile[] = [
  { name: "Letterman", image: LettermanJacket },
  { name: "Bomber", image: Bomber },
  { name: "F1 Jacket", image: f2jack },
  { name: "Softshell", image: Softshell },
  { name: "Puffer", image: Puffer },
  { name: "Baseball", image: BaseBall },
  { name: "Basketball", image: BasketBall },
  { name: "Soccer", image: Soccer },
  { name: "Football", image: AmericanFootball },
  { name: "Hockey", image: Hockey },
  { name: "WorkWears", image: WorkWears },
  { name: "BaseBalls", image: BaseBalls },
  { name: "Lacrosse", image: Lacrosse },
  { name: "Polos", image: Polos },
  { name: "Athletic", image: Athletic },
  { name: "Hoodiemaster", image: Hoodiemaster },
  { name: "Tshirt", image: Tshirt },
];

const featuredProjects: ProjectCard[] = [
  {
    title: "Greystar Polo Collection",
    subtitle: "Premium Teamwear",
    description:
      "Premium polo set with sublimated patterns and embroidery designed for Greystar teams across multiple locations.",
    image: projectBaseball,
    tags: ["Sublimation", "T-Shirts"],
  },
  {
    title: "Puyallup Tribe Apparel Set",
    subtitle: "Weatherwear Package",
    description:
      "Custom hoodie, long sleeve, and vest featuring cultural patterns for a cohesive branded apparel collection.",
    image: projectVolleyball,
    tags: ["Outerwear", "Waterproof"],
  },
  {
    title: "Progress Quarter-Zip Sweaters",
    subtitle: "Private Label",
    description:
      "Modern quarter-zip sweaters featuring bold geometric graphics and performance fabric for corporate team wear.",
    image: fp03,
    tags: ["Embroidery", "Jackets"],
  },
  {
    title: "Encore Resort Puffer Jackets",
    subtitle: "Urban Collection",
    description:
      "Insulated winter jackets with subtle embroidery, created for Encore Boston Harbor staff uniform needs.",
    image: FP04,
    tags: ["Hoodies", "Screen Print"],
  },
  {
    title: "High Point University Jerseys",
    subtitle: "Collegiate Kit",
    description:
      "Lightweight basketball jerseys with official colors, personalized names, and numbers for university athletic teams.",
    image: FP06,
    tags: ["Jerseys", "Performance"],
  },
  {
    title: "Bombardier Team Jacket",
    subtitle: "Distributor Program",
    description:
      "Premium Cordura jacket with engineered panel design and branded details made for Bombardier team uniforms.",
    image: FP07,
    tags: ["Sublimation", "Outerwear"],
  },
];

const supportItems: SupportItem[] = [
  {
    title: "Design Services",
    description:
      "Artwork cleanup, mockups, and production-ready files for faster approvals.",
    icon: Palette,
  },
  {
    title: "Fast Turnaround",
    description:
      "Structured workflow that protects lead times for launch-critical orders.",
    icon: Clock3,
  },
  {
    title: "Sample Services",
    description:
      "Physical or digital sampling to confirm fit, feel, and finishing standards.",
    icon: Ruler,
  },
  {
    title: "Dedicated Support",
    description:
      "Single-point communication from order intake through shipment release.",
    icon: Headphones,
  },
];

// --- Helper Components ---

// 1. Counter Component
const Counter = ({ value, label }: { value: number; label: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (inView && ref.current) {
      const node = ref.current;
      const controls = animate(0, value, {
        duration: 2,
        onUpdate(value) {
          node.textContent = Math.floor(value).toLocaleString();
        },
      });
      return () => controls.stop();
    }
  }, [inView, value]);

  return (
    <div className="text-center">
      <p className="font-display text-5xl font-bold text-primary">
        <span ref={ref}>0</span>+
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.15em] text-white/60">
        {label}
      </p>
    </div>
  );
};

// 2. Before/After Slider Component
const BeforeAfterSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>,
  ) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    let clientX;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.MouseEvent).clientX;
    }
    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto mt-10 h-[400px] w-full max-w-[400px] cursor-col-resize select-none overflow-hidden rounded-xl border border-[#d1d5db] shadow-xl"
      onMouseMove={handleMouseMove}
      onTouchMove={handleMouseMove}
    >
      {/* After Image (Background) */}
      <img
        src={sliderOne}
        alt="After"
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 h-full w-full overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={TransformationProcess}
          alt="Before"
          className="h-full max-w-[400px] w-[400px] object-cover" // Fixed width to prevent squishing
          loading="lazy"
        />
        {/* Label Before */}
        <div className="absolute top-4 left-4 rounded bg-black/60 px-2 py-1 text-xs font-bold text-white uppercase tracking-wider">
          Concept
        </div>
      </div>

      {/* Label After */}
      <div className="absolute top-4 right-4 rounded bg-primary/80 px-2 py-1 text-xs font-bold text-white uppercase tracking-wider">
        Production
      </div>

      {/* Slider Handle */}
      <div
        className="absolute inset-y-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-primary shadow-lg">
          <MoveHorizontal size={16} />
        </div>
      </div>
    </div>
  );
};

const Portfolio = () => {
  return (
    <CommonLayout>
      <div className="bg-[#f4f6f5] text-[#0f172a]">
        {/* --- Hero Section --- */}
        <section className="relative isolate overflow-hidden">
          <img
            src={heroBg}
            alt="Hero Background"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            fetchPriority="high"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative mx-auto flex min-h-[44vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl font-semibold text-white md:text-6xl text-center"
            >
              Imagination to Reality
            </motion.h1>
            <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
              From concept to custom, we turn brand visions into apparel
              programs built for scale.
            </p>
            <a
              href="#consult"
              className="mt-6 inline-flex rounded-full bg-primary px-8 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition-colors"
            >
              Start Your Custom Order
            </a>

            <TrustedClients />
          </div>
        </section>

        {/* --- Highlighted Products (Design Match) --- */}
        <section className="bg-[#fff9f0] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
                Our Highlighted Products
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Discover our comprehensive range of premium custom apparel
                created to elevate our client's customer needs.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {highlightedProducts.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className="group relative flex flex-col items-center overflow-hidden rounded-xl bg-white p-2 shadow-sm transition-all hover:shadow-md border border-gray-100 hover:border-primary/30"
                >
                  {/* Card Background Decoration */}
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-[0.03]" />

                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-lg bg-gray-50 transition-colors group-hover:bg-[#e6f4ea]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-3 w-11/12 rounded bg-[#333] py-1.5 text-center text-[10px] font-bold uppercase tracking-wider text-white shadow-lg transition-colors group-hover:bg-primary">
                    {item.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* --- Featured Projects (Taller Cards + Tags) --- */}
        <section className="bg-[#e8f5e9] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
                Featured Projects
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Distributor-ready programs built for reliability, quality, and
                repeat ordering.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-xl h-full"
                >
                  {/* Taller Image Area */}
                  <div className="relative h-[240px] w-full overflow-hidden bg-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold text-[#111827]">
                        {project.title}
                      </h3>
                      <div className="flex text-[#f59e0b] gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={10} fill="currentColor" />
                        ))}
                      </div>
                    </div>

                    <p className="mb-4 text-sm leading-relaxed text-[#6b7280] flex-grow">
                      {project.description}
                    </p>

                    <div className="mt-auto border-t border-gray-100 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-full bg-[#f3f4f6] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#374151]"
                          >
                            <Tag size={10} className="text-primary" /> {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* How We Support Our Distributors */}
        <SupportSection />
        {/* --- Transformation Process (Before/After Slider) --- */}
        <section className="bg-white py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
              The Transformation Process
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
              See how we transform basic concepts into exceptional custom
              apparel.
            </p>

            <BeforeAfterSlider />
          </div>
        </section>

        {/* --- Experience Stats (Animated Counters) --- */}
        <section className="bg-[#1a1a1a] py-16">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <h2 className="font-display text-3xl font-bold text-white mb-2">
              Our Experience by the Numbers
            </h2>
            <p className="text-white/60 text-sm mb-12">
              We’ve built our reputation on consistent quality and service over
              the years.
            </p>

            <div className="grid gap-10 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <Counter value={10} label="Years of Experience" />
              <Counter value={8271} label="Projects Completed" />
              <Counter value={1000} label="Happy Clients" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 border-b border-gray-100 overflow-hidden">
          {/* <div className="mx-auto max-w-7xl px-4 text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-[#111827]">
              Trusted by Leading Brands
            </h2>
            <p className="mt-4 text-sm text-[#6b7280] max-w-2xl mx-auto">
              Through our distributors, we've had the privilege of working with
              companies of all sizes across various industries.
            </p>
          </div> */}

          {/* Slider Layout with Arrows */}
          <div className="mx-auto max-w-7xl px-4 flex items-center justify-center gap-6">
            {/* Left Static Arrow */}

            {/* Slider Component */}
            <BrandSlider />
          </div>
        </section>

        {/* --- Contact & Schedule (Overlap Layout) --- */}
        <Contact />
      </div>
    </CommonLayout>
  );
};

export default Portfolio;
