import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Recycle } from "lucide-react";
import sustainabilityBg from "@/assets/sustainability-bg.jpg";

const SustainabilitySection = () => {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${sustainabilityBg})` }}
      />
      <div className="absolute inset-0 bg-[hsl(0,0%,15%)]/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[hsl(0,0%,100%)]">
              Transform Your Portfolio
              <br />
              With Sustainable
              <br />
              Custom Apparel
            </h2>
            <p className="mt-6 text-[hsl(0,0%,80%)] text-lg max-w-xl">
              Join the eco-conscious revolution with our available custom apparel solutions. Premium quality meets environmental responsibility, designed specifically for your project.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href="#quote"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors text-center"
              >
                Get Started Now
              </a>
              <a
                href="#about"
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary/10 transition-colors text-center"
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
            className="mt-16 flex flex-col gap-6"
          >
            {[
              { icon: Leaf, title: "Eco-Friendly Materials", desc: "Sustainable fabrics and processes" },
              { icon: Recycle, title: "Zero Waste", desc: "Minimized environmental impact" },
              { icon: ShieldCheck, title: "Certified Quality", desc: "Industry-leading standards" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[hsl(0,0%,100%)]/10 backdrop-blur-sm flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-[hsl(0,0%,100%)]" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[hsl(0,0%,100%)]">{item.title}</h3>
                  <p className="text-sm text-[hsl(0,0%,70%)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
