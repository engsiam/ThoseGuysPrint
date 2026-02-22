import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    text: "David and his team were beyond easy to work with, had stellar follow-thru and gave us complete care. They created a set of entirely custom leather jackets for our client and their minds were blown. Can't recommend them more highly!",
    name: "Jacqueline",
    company: "Stolz Mead Advertising",
  },
  {
    text: "Had Those Guys do Custom tackle twill ball jerseys and completed in 10 days, no one else would take the order. Try those guys for excellent results.",
    name: "Larry Lawson",
    company: "L&L Advertising Inc.",
  },
  {
    text: "Super easy process. Customer added 8 additional shirts at the last minute and Those Guys Print was able to get them done and sent out by the deadline.",
    name: "Donna Beck",
    company: "Mad Promo LLC",
  },
  {
    text: "I found the team to be incredibly user-friendly with a wealth of resources. The flexible options allowed me to balance work and orders effortlessly.",
    name: "Sean Turner",
    company: "Our Promotional Products",
  },
  {
    text: "David and his team are great to work with and take the extra step to make certain things go off without a hitch. The custom baseball jerseys turned out perfect and we look forward to working with them on future projects!",
    name: "Patrick Mattox",
    company: "DKM Embroidery",
  },
  {
    text: "They created some amazing custom bomber jackets for our client. Excellent quality and service!",
    name: "Todd Deskins",
    company: "Buzzsaw Media LLC",
  },
  {
    text: "David was amazing and made this project go so smoothly. He made 48pc of 2 different basketball uniforms in under 3 weeks. The designs were spot on!",
    name: "Ethan Dowie",
    company: "Indigo Promotions",
  },
  {
    text: "David has been excellent to work with. Patient, knowledgeable and great communication. 10 out of 10 would recommend.",
    name: "Jamye Copelin",
    company: "Accolades Inc",
  },
  {
    text: "Not only did they help us create a completely custom jersey, but they went above and beyond and helped as much as possible along the way.",
    name: "Mike Reynolds",
    company: "ProGear Sports",
  },
];

// Split into 3 columns
const col1 = testimonials.filter((_, i) => i % 3 === 0);
const col2 = testimonials.filter((_, i) => i % 3 === 1);
const col3 = testimonials.filter((_, i) => i % 3 === 2);

const TestimonialCard = ({ t }: { t: typeof testimonials[0] }) => (
  <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 mb-6">
    <p className="text-sm text-muted-foreground leading-relaxed">
      {t.text}
    </p>
    <div className="mt-4 pt-4 border-t border-primary/20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
          {t.name.split(" ").map(n => n[0]).join("")}
        </div>
        <div>
          <p className="font-semibold text-sm">{t.name}</p>
          <p className="text-xs text-muted-foreground">{t.company}</p>
        </div>
      </div>
      <div className="flex text-gold">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={12} fill="currentColor" />
        ))}
      </div>
    </div>
  </div>
);

const ScrollColumn = ({ items, duration, reverse = false }: { items: typeof testimonials; duration: number; reverse?: boolean }) => {
  // Double the items for seamless loop
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden h-[600px] relative">
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
      <motion.div
        animate={{ y: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="flex flex-col"
      >
        {doubled.map((t, i) => (
          <TestimonialCard key={`${t.name}-${i}`} t={t} />
        ))}
      </motion.div>
    </div>
  );
};

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground border border-border rounded-full px-4 py-1.5 mb-4">
            ○ Testimonials
          </span>
          <h2 className="font-display text-3xl font-semibold text-white md:text-6xl text-center">Hear from Our Partners</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-white">
            Hear from teams, clubs, and brands who've trusted us with their custom apparel needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollColumn items={col1} duration={25} />
          <div className="hidden md:block">
            <ScrollColumn items={col2} duration={30} reverse />
          </div>
          <div className="hidden md:block">
            <ScrollColumn items={col3} duration={28} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
