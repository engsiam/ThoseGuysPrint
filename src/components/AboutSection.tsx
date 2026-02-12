import { motion } from "framer-motion";

import expertiseCollage from "@/assets/expertise-collage.png";

const AboutSection = () => {
  return (
    <section id="about" className="relative py-12 overflow-hidden bg-[hsl(30,50%,95%)]">
      {/* Decorative background circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[hsl(200,40%,90%)] opacity-40" />
        <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-[hsl(30,40%,90%)] opacity-50 translate-x-1/3" />
        <div className="absolute bottom-10 left-1/3 w-48 h-48 rounded-full bg-[hsl(200,40%,92%)] opacity-30" />
        <div className="absolute top-0 right-1/4 w-56 h-56 rounded-full bg-[hsl(30,50%,92%)] opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Image collage - left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[550px] flex items-center justify-center"
          >
            <img src={expertiseCollage} alt="Our expertise collage" className="w-full h-full object-contain" />
          </motion.div>

          {/* Text - right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="text-[hsl(220,20%,20%)]">YOUR</span>
              <br />
              <span className="text-[hsl(220,20%,20%)]">PROJECT</span>
              <br />
              <span className="text-primary">OUR</span>
              <br />
              <span className="text-primary">EXPERTISE.</span>
            </h2>
            <p className="mt-8 text-[hsl(220,10%,45%)] leading-relaxed max-w-lg mx-auto lg:mx-0">
              We ensure every item is crafted to exceed your expectations. Trust us to deliver personalized products that truly represent your client's needs. With years of experience in custom apparel, we understand what it takes to make a vision come to life.
            </p>
            <a
              href="#services"
              className="inline-block mt-8 border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary/10 transition-colors"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
