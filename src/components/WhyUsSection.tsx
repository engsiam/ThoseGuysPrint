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
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative rounded-2xl border border-border bg-secondary/30 p-8 text-center hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            >
              <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{reason.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <a
            href="#quote"
            className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Start Working With Us
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
