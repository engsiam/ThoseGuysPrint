import heroBg from "@/assets/img-4.jpg"; 
import printerImg from "@/assets/img-5.webp";
import pac from "@/assets/PAC-logo-01.webp";
import Mad from "@/assets/Mad-Png-02.webp";
import Corporate from "@/assets/Corporate-Graphics-Solutions.webp";
import CommonLayout from "@/components/CommonLayout";
import { MotionLink } from "@/lib/MotionLink"; 
import { motion } from "framer-motion";
import { ArrowDown, CheckCircle2, Heart, RefreshCcw, Star } from "lucide-react";

// ==========================================
// DATA SECTION (Extracted for clean code)
// ==========================================


const promisesData = [
  {
    icon: Star,
    color: "text-yellow-500",
    bg: "bg-yellow-50",
    title: "Quality Promise",
    desc: "Every print meets our rigorous quality standards or we’ll reprint it free of charge.",
  },
  {
    icon: RefreshCcw,
    color: "text-blue-500",
    bg: "bg-blue-50",
    title: "Free Return Shipping",
    desc: "We provide prepaid return labels for your convenience.",
  },
  {
    icon: Heart,
    color: "text-red-500",
    bg: "bg-red-50",
    title: "100% Satisfaction",
    desc: "Not happy with your print? We’ll make it right or provide a complete refund.",
  },
];

const coverageData = [
  {
    title: "Print Quality",
    desc: "Colors, clarity, and finish exactly as specified.",
  },
  {
    title: "Material Standards",
    desc: "Premium materials that meet or exceed expectations.",
  },
  {
    title: "Accurate Specifications",
    desc: "Dimensions, quantities, and fabrics as ordered.",
  },
  {
    title: "Damage-Free Delivery",
    desc: "Products arrive in perfect condition.",
  },
];

const testimonialsData = [
  {
    name: "Cindy Kosley",
    company: "Performance Award",
    image:pac, 
    quote:
      "Our league got these in time for opening day – the kids loved them! The quality was outstanding and the jerseys held up through the entire season.",
  },
  {
    name: "Donna Beck",
    company: "Mad Promo LLC",
    image:Mad,
    quote:
      "We love how seamless the reordering process is. It’s saved us countless hours and helped maintain consistency across all our merchandise.",
  },
  {
    name: "Dena Thoman",
    company: "Corporate Graphic Solutions",
    image:Corporate,
    quote:
      "We've used several print shops before, but Those Guys Print is the only one we trust now. The colors are always perfectly color-matched to our brand guidelines. 10/10.",
  },
];

const stepsData = [
  {
    step: "1",
    title: "Place Order",
    desc: "Submit your designs with exact specifications.",
  },
  {
    step: "2",
    title: "Quality Check",
    desc: "We review and produce with precision.",
  },
  {
    step: "3",
    title: "Fast Delivery",
    desc: "Your products arrive on time and intact.",
  },
  {
    step: "4",
    title: "Satisfaction",
    desc: "Love it, or we make it right. Period.",
  },
];

// Animation settings
const revealUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.2 },
};

// ==========================================
// COMPONENT SECTION
// ==========================================

const Guarantee = () => {
  return (
    <CommonLayout>
      <div className="bg-white text-[#111827]">
        {/* === HERO SECTION === */}
        <section className="relative isolate flex min-h-[60vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6 lg:px-8">
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 -z-10 bg-black/75" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400/20 text-yellow-400 ring-1 ring-yellow-400/50 backdrop-blur-md"
          >
            <Star size={28} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            100% Satisfaction Guarantee
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 max-w-2xl text-lg text-gray-300"
          >
            Your printing project is backed by our ironclad promise of quality
            and excellence.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            href="#promise"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-gray-100 hover:scale-105"
          >
            Learn More About Our Guarantee
            <ArrowDown size={18} strokeWidth={2.5} />
          </motion.a>
        </section>

        {/* === OUR PROMISE SECTION === */}
        <section id="promise" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold sm:text-6xl">
                Our Promise to You
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-gray-500">
                We stand behind every print job with a comprehensive guarantee
                that ensures your complete satisfaction.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {promisesData.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center rounded-2xl bg-[#fafafa] p-8 text-center border border-gray-100 shadow-sm"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${item.bg} ${item.color} mb-6`}
                  >
                    <item.icon size={24} />
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* === WHAT IT COVERS SECTION === */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <motion.div {...revealUp}>
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
                  What Our Guarantee Covers
                </h2>
                <div className="mt-8 space-y-6">
                  {coverageData.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#00B050]" />
                      <div>
                        <h4 className="font-bold text-black">{item.title}</h4>
                        <p className="mt-1 text-md text-gray-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
              >
                <img
                  src={printerImg}
                  alt="Quality Control"
                  className="h-64 w-full object-cover sm:h-80"
                />
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold">
                    Quality Control Process
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Every order goes through our 7-step quality control process to ensure perfection before shipping.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* === TESTIMONIALS SECTION === */}
        <section className="bg-[#f8fdf8] py-16 sm:py-24 border-y border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold sm:text-6xl">
                What Our Customers Say
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-black">
                Real experiences from satisfied customers
              </p>
            </motion.div>

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonialsData.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col justify-between rounded-2xl bg-white p-8 shadow-sm border border-gray-100"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      {/* Brand Logo / Avatar Logic */}
                      <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gray-100 font-bold text-gray-500">
                        {t.image ? (
                          <img
                            src={t.image}
                            alt={t.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          t.name.charAt(0)
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{t.name}</h4>
                        <p className="text-xs text-gray-500">{t.company}</p>
                      </div>
                    </div>
                    <p className="text-sm italic text-gray-600">"{t.quote}"</p>
                  </div>
                  <div className="mt-6 flex gap-1 text-yellow-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={16} fill="currentColor" />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* === HOW IT WORKS (STEPS) SECTION === */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold sm:text-6xl">
                How Our Guarantee Works
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-gray-500">
                Simple steps to ensure your peace of mind.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 relative">
              <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-gray-100 -z-10" />

              {stepsData.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00B050] text-2xl font-bold text-white ring-8 ring-white shadow-sm">
                    {item.step}
                  </div>
                  <h4 className="mt-6 font-display font-bold text-gray-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-gray-500 px-4">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* === CTA SECTION === */}
        <section className="bg-[#00B050] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <motion.div {...revealUp}>
              <h2 className="font-display text-4xl font-semibold sm:text-5xl text-white">
                Ready to Experience Risk-Free Printing?
              </h2>
              <p className="mt-4 text-white/90">
                Join thousands of satisfied customers who trust our guarantee.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <MotionLink
                  to="/contact"
                  className="w-full sm:w-auto rounded-full bg-[#111827] px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1f2937] transition-all hover:scale-105"
                >
                  Get Your Quote
                </MotionLink>
                <MotionLink
                  to="/portfolio"
                  className="w-full sm:w-auto rounded-full border-2 border-white/30 bg-transparent px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-all"
                >
                  View Our Work
                </MotionLink>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default Guarantee;
