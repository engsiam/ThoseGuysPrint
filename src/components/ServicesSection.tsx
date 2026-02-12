import { useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Scissors, Ruler, Shirt, Tag, Layers, Users, Flame } from "lucide-react";

import sublimation1 from "@/assets/service-sublimation-1.jpg";
import sublimation2 from "@/assets/service-sublimation-2.jpg";
import sublimation3 from "@/assets/service-sublimation-3.jpg";

const services = [
  {
    icon: Droplets,
    title: "Dye Sublimation Printing",
    description: "High-definition, all-over prints with vibrant color, PMS color matching, and long-lasting durability.",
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
  const current = services[active];

  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold">Services & Capabilities</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row gap-8"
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
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
