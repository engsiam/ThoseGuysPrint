import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: "David and his team were beyond easy to work with, had stellar follow-thru and gave us complete care. They created a set of entirely custom leather jackets for our client and their minds were blown. Highly recommended!",
    name: "Jacqueline",
    company: "Stolz Mead Advertising",
  },
  {
    text: "David was amazing and made this project go so smoothly. He made 48pc of 2 different basketball uniforms in under 3 weeks. The designs were spot on and my customer was thrilled. Could not ask for a better partner!",
    name: "Ethan Dowie",
    company: "Indigo Promotions",
  },
  {
    text: "Had Those Guys do Custom tackle twill ball jerseys and completed in 10 days, no one else would take the order. Try those guys for excellent results!",
    name: "Larry Lawson",
    company: "L&L Advertising Inc.",
  },
  {
    text: "David and his team are great to work with and take the extra step to make certain things go off without a hitch. The custom baseball jerseys turned out perfect!",
    name: "Patrick Mattox",
    company: "DKM Embroidery",
  },
  {
    text: "David has been excellent to work with. Patient, knowledgeable and great communication. 10 out of 10 would recommend.",
    name: "Jamye Copelin",
    company: "Accolades Inc",
  },
  {
    text: "Super easy process. Customer added 8 additional shirts at the last minute and Those Guys Print was able to get them done and sent out by the deadline.",
    name: "Donna Beck",
    company: "Mad Promo LLC",
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / itemsPerPage);

  const next = () => setCurrent((prev) => (prev + 1) % totalPages);
  const prev = () => setCurrent((prev) => (prev - 1 + totalPages) % totalPages);

  const visible = testimonials.slice(current * itemsPerPage, current * itemsPerPage + itemsPerPage);

  return (
    <section className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold">What Our Partners Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {visible.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 flex flex-col"
            >
              <div className="flex text-gold mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                "{testimonial.text}"
              </p>
              <div className="mt-6 pt-4 border-t border-border">
                <p className="font-semibold text-sm">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-primary text-muted-foreground hover:text-primary transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
