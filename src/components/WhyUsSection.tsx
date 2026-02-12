import { motion } from "framer-motion";
import { Zap, Palette, Clock, Award, Eye, RotateCcw } from "lucide-react";

const reasons = [
  { icon: Zap, title: "Super Fast Production", description: "Fast, reliable turnaround, most orders ship within a day.", number: "01" },
  { icon: Palette, title: "In-House Design Team", description: "Mockups to print files, handled quickly and cleanly.", number: "02" },
  { icon: Clock, title: "Quotes in Minutes", description: "Get pricing fast so you can close faster.", number: "03" },
  { icon: Award, title: "Retail-Ready Quality", description: "Sublimation, Tackle Twill, Embroidery, and Moisture-wicking Fabrics.", number: "04" },
  { icon: Eye, title: "Private Label Friendly", description: "Your client, their brand. We stay behind the scenes.", number: "05" },
  { icon: RotateCcw, title: "Easy Reorders", description: "We save specs and files for hassle-free repeat orders.", number: "06" },
];

const WhyUsSection = () => {
  return (
    <section className="py-24 bg-[hsl(220,20%,12%)]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - sticky heading */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:sticky lg:top-32"
          >
            <span className="text-primary font-display text-sm tracking-widest uppercase">Why Choose Us</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 leading-tight text-[hsl(0,0%,95%)]">
              Why Work
              <br />
              <span className="text-primary">With Us</span>
            </h2>
            <p className="mt-6 text-[hsl(0,0%,60%)] text-lg max-w-md">
              We've streamlined our processes to make your experience seamless and efficient.
            </p>
            <a
              href="#quote"
              className="inline-block mt-8 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors"
            >
              Start Working With Us
            </a>
          </motion.div>

          {/* Right - numbered cards */}
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative bg-[hsl(220,15%,16%)] border border-[hsl(220,15%,22%)] rounded-2xl p-6 hover:border-primary/50 transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <div className="relative">
                    <span className="font-display text-4xl font-bold text-[hsl(220,15%,22%)] group-hover:text-primary/20 transition-colors">
                      {reason.number}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <reason.icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-[hsl(0,0%,92%)] mb-2">{reason.title}</h3>
                    <p className="text-[hsl(0,0%,55%)] text-sm leading-relaxed">{reason.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
