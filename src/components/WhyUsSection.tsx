import { motion } from "framer-motion";
import { Zap, Palette, Clock, Award, Eye, RotateCcw } from "lucide-react";

const reasons = [
  { icon: Zap, title: "Super Fast Production", description: "Fast, reliable turnaround, most orders ship within a day." },
  { icon: Palette, title: "In-House Design Team", description: "Mockups to print files, handled quickly and cleanly." },
  { icon: Clock, title: "Quotes in Minutes", description: "Get pricing fast so you can close faster." },
  { icon: Award, title: "Retail-Ready Quality", description: "Sublimation, Tackle Twill, Embroidery, and Moisture-wicking Fabrics." },
  { icon: Eye, title: "Private Label Friendly", description: "Your client, their brand. We stay behind the scenes." },
  { icon: RotateCcw, title: "Easy Reorders", description: "We save specs and files for hassle-free repeat orders." },
];

const WhyUsSection = () => {
  return (
    <section className="section-padding max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-4xl md:text-5xl font-bold">Why Work With Us</h2>
        <p className="mt-4 text-muted-foreground text-lg max-w-xl mx-auto">
          We've streamlined our processes to make your experience seamless and efficient.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {reasons.map((reason, index) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex gap-4 items-start"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <reason.icon className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold mb-1">{reason.title}</h3>
              <p className="text-muted-foreground text-sm">{reason.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <a
          href="#quote"
          className="inline-block bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:bg-primary/90 transition-colors"
        >
          Start Working With Us
        </a>
      </motion.div>
    </section>
  );
};

export default WhyUsSection;
