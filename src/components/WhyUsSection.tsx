import { motion } from "framer-motion";
import { Zap, Palette, Clock, Award, Bookmark, RotateCcw } from "lucide-react";
import { ArrowRight } from "lucide-react";

const reasons = [
  { icon: Clock, title: "Super Fast Production", description: "Fast, reliable turnaround, most orders ship within a day." },
  { icon: Palette, title: "In-House Design Team", description: "Mockups to print files, handled quickly and cleanly." },
  { icon: Zap, title: "Quotes in Minutes", description: "Get pricing fast so you can close faster." },
  { icon: Award, title: "Retail-Ready Quality", description: "Sublimation, Tackle Twill, Embroidery, and Moisture-wicking Fabrics that deliver." },
  { icon: Bookmark, title: "Private Label Friendly", description: "Your client, their brand. We stay behind the scenes." },
  { icon: RotateCcw, title: "Easy Reorders", description: "We save specs and files for hassle-free repeat orders." },
];

const WhyUsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[hsl(210,60%,96%)] via-[hsl(220,50%,93%)] to-[hsl(230,45%,90%)]">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[hsl(220,20%,10%)]">Why Work With Us</h2>
          <p className="mt-4 text-[hsl(220,10%,40%)] text-lg max-w-xl mx-auto">
            We've streamlined our processes to make your experience seamless and efficient.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="bg-white rounded-xl p-6 border border-border/40 shadow-sm"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-5">
                <reason.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-xl font-bold text-[hsl(220,20%,10%)] mb-2">{reason.title}</h3>
              <p className="text-[hsl(220,10%,40%)] text-sm leading-relaxed">{reason.description}</p>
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
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Start Working With Us <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUsSection;
