import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import { ArrowRight, BookOpenText, FileText, HelpCircle, Palette } from "lucide-react";

const resources = [
  {
    title: "Getting Started",
    description: "Understand our production workflow, approvals, and timelines before placing your first order.",
    icon: BookOpenText,
  },
  {
    title: "Design Guidelines",
    description: "Use artwork specs, color setup, and placement rules to avoid delays in pre-production.",
    icon: Palette,
  },
  {
    title: "Ordering Checklist",
    description: "A practical checklist covering PO details, sizing breakdowns, and packaging instructions.",
    icon: FileText,
  },
  {
    title: "FAQ",
    description: "Answers to common questions about lead times, minimums, revisions, and shipping support.",
    icon: HelpCircle,
  },
];

const Resources = () => {
  return (
    <CommonLayout>
      <section className="relative overflow-hidden border-b border-border/40 bg-[linear-gradient(145deg,_hsl(205_24%_14%)_0%,_hsl(186_20%_10%)_48%,_hsl(165_30%_13%)_100%)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/90"
          >
            Resources
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="mt-3 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl"
          >
            Production resources for faster decision-making
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base"
          >
            Reference material to help your team plan projects, prepare files, and reduce revision cycles.
          </motion.p>
        </div>
      </section>

      <section className="bg-[#f5f7f8] py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {resources.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-xl border border-[#d5dae1] bg-white p-6 shadow-[0_3px_10px_rgba(0,0,0,0.03)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <item.icon size={18} />
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-[#111827]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#4b5563]">
                  {item.description}
                </p>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80"
                >
                  View resource <ArrowRight size={16} />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </CommonLayout>
  );
};

export default Resources;
