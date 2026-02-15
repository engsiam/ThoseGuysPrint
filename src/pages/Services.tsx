import CommonLayout from "@/components/CommonLayout";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import { motion } from "framer-motion";

const Services = () => {
  return (
    <CommonLayout>
      <section className="relative overflow-hidden border-b border-border/40 bg-[radial-gradient(circle_at_top,_hsl(145_35%_18%)_0%,_hsl(180_12%_8%)_45%,_hsl(180_10%_6%)_100%)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/90"
          >
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="mt-3 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl"
          >
            Production capabilities designed for distributor growth
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base"
          >
            Explore our full-service custom apparel pipeline from development to shipping support.
          </motion.p>
        </div>
      </section>

      <div className="space-y-0">
        <ServicesSection />
        <WhyUsSection />
      </div>
    </CommonLayout>
  );
};

export default Services;
