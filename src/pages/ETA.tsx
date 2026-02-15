import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";

const milestones = [
  { time: "1-2 Days", label: "Design Approval" },
  { time: "3-5 Days", label: "Production" },
  { time: "2-3 Days", label: "Shipping" },
];

const ETA = () => {
  return (
    <CommonLayout>
      <section className="relative overflow-hidden border-b border-border/40 bg-[linear-gradient(145deg,_hsl(205_24%_14%)_0%,_hsl(190_24%_10%)_48%,_hsl(160_30%_12%)_100%)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary/90"
          >
            Order Status
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.5 }}
            className="mt-3 max-w-3xl font-display text-4xl font-bold text-white sm:text-5xl"
          >
            Track your order and estimated timeline
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="mt-4 max-w-2xl text-sm text-white/75 sm:text-base"
          >
            Enter your order details and our team will provide the latest production and shipping status.
          </motion.p>
        </div>
      </section>

      <section className="bg-[#f5f7f8] py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-[#d5dae1] bg-white p-6 shadow-[0_3px_10px_rgba(0,0,0,0.03)] sm:p-8"
            >
              <h2 className="font-display text-3xl font-semibold text-[#111827]">
                Order Status & ETA
              </h2>
              <p className="mt-3 text-sm text-[#4b5563]">
                Submit your order number and email address to check the current status.
              </p>

              <form className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#111827]">
                    Order Number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your order number"
                    className="w-full rounded-lg border border-[#d1d5db] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#111827]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="w-full rounded-lg border border-[#d1d5db] bg-white px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Track Order
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-[#d5dae1] bg-white p-6 shadow-[0_3px_10px_rgba(0,0,0,0.03)] sm:p-8"
            >
              <h3 className="font-display text-2xl font-semibold text-[#111827]">
                Typical Timeline
              </h3>
              <p className="mt-3 text-sm text-[#4b5563]">
                Most projects move through these three production phases.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {milestones.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4 text-center lg:text-left"
                  >
                    <p className="font-display text-2xl font-semibold text-primary">
                      {item.time}
                    </p>
                    <p className="mt-1 text-sm text-[#4b5563]">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </CommonLayout>
  );
};

export default ETA;
