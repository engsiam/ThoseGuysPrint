import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-display text-sm tracking-widest uppercase mb-2">Your Project</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            OUR <span className="text-gradient-green">EXPERTISE</span>.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            We ensure every item is crafted to exceed your expectations. Trust us to deliver personalized products that truly represent your client's needs. With years of experience in custom apparel, we understand what it takes to make a vision come to life.
          </p>
          <a
            href="#services"
            className="inline-block mt-8 border border-primary text-primary px-8 py-3 rounded-md font-semibold hover:bg-primary/10 transition-colors"
          >
            Learn More
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="space-y-4">
            <div className="glass-card p-6 text-center">
              <p className="font-display text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground mt-1">Projects Completed</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="font-display text-3xl font-bold text-primary">100%</p>
              <p className="text-sm text-muted-foreground mt-1">Satisfaction Rate</p>
            </div>
          </div>
          <div className="space-y-4 mt-8">
            <div className="glass-card p-6 text-center">
              <p className="font-display text-3xl font-bold text-primary">24hr</p>
              <p className="text-sm text-muted-foreground mt-1">Turnaround</p>
            </div>
            <div className="glass-card p-6 text-center">
              <p className="font-display text-3xl font-bold text-primary">Since</p>
              <p className="text-sm text-muted-foreground mt-1">2016</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
