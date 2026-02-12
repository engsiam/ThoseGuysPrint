import { motion } from "framer-motion";
import { Droplets, Scissors, Ruler, Shirt, Tag, Layers } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Dye Sublimation Printing",
    description: "High-definition, all-over prints with vibrant color, PMS color matching, and long-lasting durability.",
  },
  {
    icon: Layers,
    title: "Embroidery & Tackle Twill",
    description: "Premium stitched logos and patches that add texture, depth, and a professional finish.",
  },
  {
    icon: Scissors,
    title: "Cut & Sew Customization",
    description: "Fully custom garments built from scratch for complete control over design, fit, and style.",
  },
  {
    icon: Droplets,
    title: "Moisture-Wicking Fabric",
    description: "Performance materials engineered to keep athletes cool, dry, and comfortable.",
  },
  {
    icon: Ruler,
    title: "Custom Sizing & Fit",
    description: "Tailored sizing options that ensure every team member gets the perfect fit.",
  },
  {
    icon: Shirt,
    title: "Team Uniform Kits",
    description: "Complete uniform packages, custom personalization including name and number.",
  },
  {
    icon: Tag,
    title: "Private Label Production",
    description: "Private-label manufacturing to help you build your own branded apparel line.",
  },
];

const ServicesSection = () => {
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-card p-6 hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
