import { motion } from "framer-motion";
import { Truck, PenTool, Timer, ShieldCheck, Eye, RefreshCw } from "lucide-react";
import { ArrowRight } from "lucide-react";

const reasons = [
  { icon: Truck, title: "Super Fast Production", description: "Fast, reliable turnaround, most orders ship within a day.", accent: "from-blue-500 to-cyan-400" },
  { icon: PenTool, title: "In-House Design Team", description: "Mockups to print files, handled quickly and cleanly.", accent: "from-violet-500 to-purple-400" },
  { icon: Timer, title: "Quotes in Minutes", description: "Get pricing fast so you can close faster.", accent: "from-amber-500 to-orange-400" },
  { icon: ShieldCheck, title: "Retail-Ready Quality", description: "Sublimation, Tackle Twill, Embroidery, and Moisture-wicking Fabrics that deliver.", accent: "from-emerald-500 to-green-400" },
  { icon: Eye, title: "Private Label Friendly", description: "Your client, their brand. We stay behind the scenes.", accent: "from-rose-500 to-pink-400" },
  { icon: RefreshCw, title: "Easy Reorders", description: "We save specs and files for hassle-free repeat orders.", accent: "from-sky-500 to-blue-400" },
];

const WhyUsSection = () => {
  return (
    <section className="py-24 bg-gradient-to-r from-white to-[#D3E9FF]">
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

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-7 border border-white/60 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${reason.accent} flex items-center justify-center mb-5 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon className="w-6 h-6 text-white" strokeWidth={2} />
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
