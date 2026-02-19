import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, Scissors, Ruler, Shirt, Tag, Layers, Users, Flame, Plus, Minus } from "lucide-react";

import sublimation1 from "@/assets/service-sublimation-1.jpg";
import sublimation2 from "@/assets/service-sublimation-2.jpg";
import sublimation3 from "@/assets/service-sublimation-3.jpg";

const services = [
  {
    icon: Droplets,
    title: "Dye Sublimation Printing",
    description: "High-definition, all-over prints with vibrant color, precision detail, and long-lasting durability.",
    images: [sublimation1, sublimation2, sublimation3],
  },
  {
    icon: Scissors,
    title: "Embroidery & Tackle Twill",
    description: "Premium stitched logos and patches that add texture, depth, and a professional finish.",
    images: [sublimation2, sublimation3, sublimation1],
  },
  {
    icon: Shirt,
    title: "Cut & Sew Customization",
    description: "Fully custom garments built from scratch for complete control over design, fit, and style.",
    images: [sublimation3, sublimation1, sublimation2],
  },
  {
    icon: Flame,
    title: "Moisture-Wicking Fabric",
    description: "Performance materials engineered to keep athletes cool, dry, and comfortable.",
    images: [sublimation1, sublimation3, sublimation2],
  },
  {
    icon: Ruler,
    title: "Custom Sizing & Fit",
    description: "Tailored sizing options that ensure every team member gets the perfect fit.",
    images: [sublimation2, sublimation1, sublimation3],
  },
  {
    icon: Users,
    title: "Team Uniform Kits",
    description: "Complete uniform packages, custom personalization including name and number.",
    images: [sublimation3, sublimation2, sublimation1],
  },
  {
    icon: Tag,
    title: "Private Label Production",
    description: "Private-label manufacturing to help you build your own branded apparel line.",
    images: [sublimation1, sublimation2, sublimation3],
  },
];

const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const current = active >= 0 ? services[active] : null;

  const toggleMobile = (i: number) => {
    setActive(prev => (prev === i ? -1 : i));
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
          <h2 className="font-display text-3xl md:text-5xl font-bold">Services & Capabilities</h2>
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
                  {isOpen ? <Minus className="w-5 h-5 shrink-0" /> : <Plus className="w-5 h-5 shrink-0 text-primary" />}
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
                        <p className="text-muted-foreground text-sm mb-4">{s.description}</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="row-span-2 rounded-xl overflow-hidden aspect-square">
                            <img src={s.images[0]} alt={s.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="rounded-xl overflow-hidden aspect-square">
                            <img src={s.images[1]} alt={s.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="rounded-xl overflow-hidden aspect-square">
                            <img src={s.images[2]} alt={s.title} className="w-full h-full object-cover" />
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
              <span className="font-display text-lg font-bold text-white tracking-wide">Our Services</span>
              <a href="#quote" className="text-xs text-primary font-semibold hover:text-primary/80 transition-colors uppercase tracking-wider">See all</a>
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
                  <s.icon className={`w-5 h-5 shrink-0 transition-transform duration-200 ${i === active ? "scale-110" : "group-hover:scale-110"}`} />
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
              <h3 className="font-display text-3xl md:text-4xl font-bold mb-3">{current.title}</h3>
              <p className="text-muted-foreground mb-6 max-w-xl">{current.description}</p>

              <div className="grid grid-cols-2 gap-4 h-[450px]">
                <div className="row-span-2 rounded-2xl overflow-hidden">
                  <img src={current.images[0]} alt={current.title} className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img src={current.images[1]} alt={current.title} className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img src={current.images[2]} alt={current.title} className="w-full h-full object-cover" />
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
