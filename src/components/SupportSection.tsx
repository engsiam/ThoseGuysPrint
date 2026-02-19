import { motion } from "framer-motion";
import { LayoutGrid, PenTool, Truck, User } from "lucide-react";

const supportItems = [
  {
    title: "Design Services",
    description:
      "Professional design assistance to bring your ideas to life or create concepts from scratch.",
    icon: PenTool,
  },
  {
    title: "Fast Turnaround",
    description:
      "Quick production times with rush options available to meet your tight deadlines.",
    icon: Truck,
  },
  {
    title: "Sample Services",
    description:
      "Physical samples and digital mockups to ensure client satisfaction before full production.",
    icon: LayoutGrid,
  },
  {
    title: "Dedicated Support",
    description:
      'Personal account manager to guide you through every step of your project. "White glove service"',
    icon: User,
  },
];

const SupportSection = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* --- Header Text --- */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center"
          >
            How We Support Our Distributors
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-3xl text-sm sm:text-base text-gray-600 leading-relaxed"
          >
            We work behind the scenes, allowing you to focus on the client
            relationship. We handle mockups, production, and quality control
            seamlessly.
          </motion.p>
        </div>

        {/* --- 4 Column Grid --- */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {supportItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center p-8 rounded-sm bg-[#F9FAFB] hover:bg-gray-100 transition-colors duration-300"
            >
              {/* Icon Circle */}
              <div className="mb-6 p-4 rounded-full bg-white shadow-sm">
                <item.icon
                  size={28}
                  className="text-[#111827]"
                  strokeWidth={2}
                />
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-bold text-[#111827] mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportSection;
