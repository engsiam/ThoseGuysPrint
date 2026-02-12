import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Recycle } from "lucide-react";

const SustainabilitySection = () => {
  return (
    <section className="section-padding bg-gradient-to-br from-primary/10 via-background to-background">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Transform Your Portfolio With
            <br />
            <span className="text-gradient-green">Sustainable Custom Apparel</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            Join the eco-conscious revolution with our custom apparel solutions. Premium quality meets environmental responsibility.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#quote"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-semibold hover:bg-primary/90 transition-colors"
            >
              Get Started Now
            </a>
            <a
              href="#about"
              className="border border-border text-foreground px-8 py-4 rounded-md font-semibold hover:bg-secondary transition-colors"
            >
              Learn More
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 grid sm:grid-cols-3 gap-8"
        >
          {[
            { icon: Leaf, title: "Eco-Friendly Materials", desc: "Sustainable fabrics and processes" },
            { icon: Recycle, title: "Zero Waste", desc: "Minimized environmental impact" },
            { icon: ShieldCheck, title: "Certified Quality", desc: "Industry-leading standards" },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <item.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
