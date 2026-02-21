import sustainabilityBg from "@/assets/EcoFriendlyInHomePage-1.webp";
import { motion } from "framer-motion";
import { Leaf, Recycle, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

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
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-[hsl(0,0%,100%)]">
              Transform Your Portfolio With
              <br />
              Sustainable Custom Apparel
            </h2>
            <p className="mt-6 text-[hsl(0,0%,80%)] text-lg max-w-xl">
              Join the eco-conscious revolution with our available custom
              apparel solutions. Premium quality meets environmental
              responsibility, designed specifically for your project.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-colors text-center"
              >
                Get Started Now
              </Link>
              <Link
                to="/about"
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold hover:bg-primary/10 transition-colors text-center"
              >
                Learn More
              </Link>
            </div>
          </motion.div>

          <div className="flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-16 flex flex-col gap-6 max-w-md bg-[#606D5E87]/10 backdrop-blur-sm rounded-2xl p-6"
            >
              {[
                {
                  icon: Leaf,
                  title: "Eco-Friendly Materials",
                  desc: "Sustainable fabrics and processes",
                },
                {
                  icon: Recycle,
                  title: "Zero Waste",
                  desc: "Minimized environmental impact",
                },
                {
                  icon: ShieldCheck,
                  title: "Certified Quality",
                  desc: "Industry-leading standards",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[hsl(0,0%,100%)]/10 backdrop-blur-sm flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-[hsl(0,0%,100%)]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[hsl(0,0%,100%)]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[hsl(0,0%,70%)]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
