import { AnimatePresence, motion } from "framer-motion";
import {
  Droplets,
  Flame,
  Minus,
  Plus,
  Ruler,
  Scissors,
  Shirt,
  Tag,
  Users,
} from "lucide-react";
import { useState } from "react";

import BespokeAssembly from "@/assets/Bespoke-Assembly-01.webp";
import Bespoke from "@/assets/Bespoke-Assembly-02.webp";
import CutSewing from "@/assets/CutSewing-1.webp";
import MoistureWicking from "@/assets/Moisture-Wicking-01.webp";
import MoistureWicking02 from "@/assets/Moisture-Wicking-02.webp";
import Moisture from "@/assets/Moisture-Wicking-03.webp";
import PrivateBrandLabeling2 from "@/assets/PrivateBrandLabeling.webp";
import PrivateBrandLabeling from "@/assets/PrivateBrandLabeling02.webp";
import PrivateBrandLabeling03 from "@/assets/PrivateBrandLabeling03-1.webp";
import Sizing2 from "@/assets/Sizing-02.webp";
import SizingRuler from "@/assets/Sizing-03.webp";
import Sizing from "@/assets/Sizing.webp";
import sublimation2 from "@/assets/Sublimation-01.webp";
import sublimation3 from "@/assets/Sublimation-02.webp";
import sublimation1 from "@/assets/Sublimation-03.webp";
import TackleTwill from "@/assets/TackleTwill-01.webp";
import TackleTwill02 from "@/assets/TackleTwill-02.webp";
import embrodiary from "@/assets/TackleTwill-03.webp";
import TeamUniform from "@/assets/Team-uniform-1.webp";
import TeamUniform2 from "@/assets/Team-uniform-2.webp";
import TeamKits from "@/assets/TeamKits-02-B-1.webp";
import { Link } from "react-router-dom";

const services = [
  {
    icon: Droplets,
    title: "Dye Sublimation Printing",
    description:
      "High-definition, all-over prints with vibrant color, precision detail, and long-lasting durability.",
    images: [sublimation1, sublimation2, sublimation3],
  },
  {
    icon: Scissors,
    title: "Embroidery & Tackle Twill",
    description:
      "Premium stitched logos and patches that add texture, depth, and a professional finish.",
    images: [embrodiary, TackleTwill, TackleTwill02],
  },
  {
    icon: Shirt,
    title: "Cut & Sew Customization",
    description:
      "Fully custom garments built from scratch for complete control over design, fit, and style.",
    images: [Bespoke, BespokeAssembly, CutSewing],
  },
  {
    icon: Flame,
    title: "Moisture-Wicking Fabric",
    description:
      "Performance materials engineered to keep athletes cool, dry, and comfortable.",
    images: [Moisture, MoistureWicking, MoistureWicking02],
  },
  {
    icon: Ruler,
    title: "Custom Sizing & Fit",
    description:
      "Tailored sizing options that ensure every team member gets the perfect fit.",
    images: [SizingRuler, Sizing, Sizing2],
  },
  {
    icon: Users,
    title: "Team Uniform Kits",
    description:
      "Complete uniform packages, custom personalization including name and number.",
    images: [TeamUniform, TeamUniform2, TeamKits],
  },
  {
    icon: Tag,
    title: "Private Label Production",
    description:
      "Private-label manufacturing to help you build your own branded apparel line.",
    images: [
      PrivateBrandLabeling,
      PrivateBrandLabeling2,
      PrivateBrandLabeling03,
    ],
  },
];

const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const current = active >= 0 ? services[active] : null;

  const toggleMobile = (i) => {
    setActive((prev) => (prev === i ? -1 : i));
  };

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 lg:mb-16 lg:text-center"
        >
          <h2 className="font-display text-3xl font-semibold text-white md:text-6xl text-center">
            Services & Capabilities
          </h2>
        </motion.div>

        {/* Mobile Accordion Layout */}
        <div className="lg:hidden flex flex-col gap-2">
          {services.map((s, i) => {
            const isOpen = active === i;
            return (
              <div key={s.title}>
                <button
                  onClick={() => toggleMobile(i)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-left font-semibold transition-all duration-200 ${
                    isOpen
                      ? "bg-primary text-primary-foreground"
                      : "bg-[hsl(210,20%,18%)] text-white"
                  }`}
                >
                  <span className="text-sm">{s.title}</span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 shrink-0 text-primary" />
                  )}
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pb-2 px-1">
                        <p className="text-muted-foreground text-sm mb-4">
                          {s.description}
                        </p>

                        {/* MOBILE GRID: Uses grid-rows-2 and specific height to layout images correctly */}
                        <div className="grid grid-cols-2 grid-rows-2 gap-3 h-[280px] sm:h-[350px]">
                          <div className="row-span-2 rounded-xl overflow-hidden h-full">
                            <img
                              src={s.images[0]}
                              alt={s.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="rounded-xl overflow-hidden h-full">
                            <img
                              src={s.images[1]}
                              alt={s.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="rounded-xl overflow-hidden h-full">
                            <img
                              src={s.images[2]}
                              alt={s.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Desktop Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hidden lg:flex flex-row gap-8"
        >
          {/* Sidebar */}
          <div className="lg:w-[340px] shrink-0 rounded-2xl overflow-hidden bg-[hsl(160,30%,10%)] p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="font-display text-lg font-bold text-white tracking-wide">
                Our Services
              </span>
              <Link
                to="/services"
                className="text-xs text-primary font-semibold hover:text-primary/80 transition-colors uppercase tracking-wider"
              >
                See all
              </Link>
            </div>
            <nav className="flex flex-col gap-1">
              {services.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-3 px-4 py-3.5 rounded-xl text-left text-sm font-medium transition-all duration-200 ${
                    i === active
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                      : "text-[hsl(0,0%,65%)] hover:text-white hover:bg-white/5"
                  }`}
                >
                  <s.icon
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      i === active ? "scale-110" : "group-hover:scale-110"
                    }`}
                  />
                  {s.title}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          {current && (
            <div className="flex-1 min-w-0">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-3">
                  {current.title}
                </h3>
                <p className="text-muted-foreground mb-6 max-w-xl">
                  {current.description}
                </p>

                {/* DESKTOP GRID: Changed to grid-cols-5 for a 60/40 width split */}
                <div className="grid grid-cols-6 grid-rows-2 gap-2 sm:gap-3 md:gap-4 h-[280px] sm:h-[400px] md:h-[450px] lg:h-[500px]">
                  {/* Left Large Image (66% width) */}
                  <div className="col-span-4 row-span-2 rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden h-full">
                    <img
                      src={current.images[0]}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Top Right Image (33% width) */}
                  <div className="col-span-2 rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden h-full">
                    <img
                      src={current.images[1]}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Bottom Right Image (33% width) */}
                  <div className="col-span-2 rounded-xl sm:rounded-2xl md:rounded-3xl overflow-hidden h-full">
                    <img
                      src={current.images[2]}
                      alt={current.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
