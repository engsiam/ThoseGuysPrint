import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";

import heroBg from "@/assets/IMG-9.jpg";

import {
  Calendar,
  CheckCircle2,
  Info,
  Mail,
  MapPin,
  Phone,
  RefreshCcw,
  Truck,
  XCircle,
  Zap,
} from "lucide-react";

// ==========================================
// DATA SECTION (Extracted for clean code)
// ==========================================


const highlightsData = [
  {
    icon: Calendar,
    cardBg: "bg-green-50/50",
    cardBorder: "border-green-200",
    iconBg: "bg-[#00B050]", // Brand green
    iconColor: "text-white",
    title: "30-Day Window",
    desc: "Return items within 30 days of delivery for a full refund", // Removed periods to match screenshot
  },
  {
    icon: Truck,
    cardBg: "bg-blue-50/50",
    cardBorder: "border-blue-200",
    iconBg: "bg-blue-600",
    iconColor: "text-white",
    title: "Free Return Shipping",
    desc: "We provide prepaid return labels for your convenience",
  },
  {
    icon: Zap,
    cardBg: "bg-purple-50/50",
    cardBorder: "border-purple-200",
    iconBg: "bg-purple-600",
    iconColor: "text-white",
    title: "Quick Processing",
    desc: "Refunds processed within 3-5 business days",
  },
];

const stepsData = [
  {
    step: "1",
    title: "Contact Us",
    desc: "Call us or use our online return form to initiate your return.",
  },
  {
    step: "2",
    title: "Get Label",
    desc: "We'll email you a prepaid return shipping label within 24 hours.",
  },
  {
    step: "3",
    title: "Pack & Ship",
    desc: "Pack items in original packaging and drop off at any carrier location.",
  },
  {
    step: "4",
    title: "Get Refund",
    desc: "Receive your refund within 3-5 business days after we receive the item.",
  },
];

const eligibleItems = [
  "All printed materials in original condition",
  "Unused promotional products",
  "Items with manufacturing defects",
  "Wrong items shipped by our error",
];

const nonEligibleItems = [
  "Custom or personalized items",
  "Items damaged by customer use",
  "Items returned after 30 days",
  "Digital downloads or files",
];

const refundInfoData = [
  {
    label: "Processing Time",
    value: "3-5 business days after we receive your return",
  },
  {
    label: "Refund Method",
    value: "Original payment method used for purchase",
  },
  {
    label: "Shipping Costs",
    value: "Original shipping fees are non-refundable (except for our errors)",
  },
  {
    label: "Condition",
    value: "Items must be in original, unused condition with all packaging",
  },
];

const contactData = [
  {
    icon: Phone,
    title: "Call Us",
    desc: "Speak directly with our team",
    detail: "(555) 123-4567",
    link: "tel:+15551234567",
    color: "text-green-500",
    bg: "bg-green-50",
  },
  {
    icon: Mail,
    title: "Email Us",
    desc: "Send us your inquiries",
    detail: "info@thoseguysprint.com",
    link: "mailto:info@thoseguysprint.com",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    desc: "Come to our location",
    detail: "123 Print Street, Suite 101\nDesign City, NY 12345",
    link: "#",
    color: "text-purple-500",
    bg: "bg-purple-50",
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

const ReturnPolicy = () => {
  return (
    <CommonLayout>
      <div className="bg-white text-[#111827]">
        {/* === HERO SECTION === */}
        <section className="relative isolate flex min-h-[50vh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center sm:px-6 lg:px-8">
          <div
            className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 -z-10 bg-black/75" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white ring-1 ring-white/50 backdrop-blur-md"
          >
            <RefreshCcw size={32} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Easy Returns Policy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-6 max-w-2xl text-lg text-gray-300"
          >
            We make returns simple and hassle-free. Your satisfaction is our
            priority.
          </motion.p>
        </section>

        {/* === HIGHLIGHTS SECTION === */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {highlightsData.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  // Apply dynamic background and border colors
                  className={`flex flex-col items-center rounded-xl p-8 text-center border ${item.cardBorder} ${item.cardBg} shadow-sm`}
                >
                  <div
                    // Apply dynamic solid background and white text colors to the icon
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${item.iconBg} ${item.iconColor} mb-6`}
                  >
                    <item.icon size={26} />
                  </div>
                  <h3 className="font-display text-lg font-bold text-black">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* === HOW TO RETURN (STEPS) SECTION === */}
        <section className="bg-[#fafafa] py-16 sm:py-24 border-y border-gray-100">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold sm:text-6xl">
                How to Return Your Order
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-black">
                Follow these simple steps to return your items.
              </p>
            </motion.div>

            <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 relative">
              <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[2px] bg-gray-200 -z-10" />

              {stepsData.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center text-center bg-[#fafafa]"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00B050] text-2xl font-bold text-white ring-8 ring-[#fafafa]">
                    {item.step}
                  </div>
                  <h4 className="mt-6 font-display text-lg font-bold text-gray-900">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm text-black px-2">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* === RETURN POLICY DETAILS SECTION === */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center mb-12">
              <h2 className="font-display text-4xl font-semibold sm:text-6xl">
                Return Policy Details
              </h2>
            </motion.div>

            <motion.div
              {...revealUp}
              className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl"
            >
              {/* Eligible Items */}
              <div className="p-8 sm:p-10 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <CheckCircle2 className="text-[#00B050]" size={24} />
                  <h3 className="font-display text-xl font-bold">
                    Eligible Items
                  </h3>
                </div>
                <ul className="space-y-3">
                  {eligibleItems.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-gray-600 text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00B050]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Non-Eligible Items */}
              <div className="bg-red-50/30 p-8 sm:p-10 border-b border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <XCircle className="text-red-500" size={24} />
                  <h3 className="font-display text-xl font-bold">
                    Non-Eligible Items
                  </h3>
                </div>
                <ul className="space-y-3">
                  {nonEligibleItems.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-gray-600 text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Refund Information */}
              <div className="bg-blue-50/30 p-8 sm:p-10">
                <div className="flex items-center gap-3 mb-6">
                  <Info className="text-blue-500" size={24} />
                  <h3 className="font-display text-xl font-bold">
                    Refund Information
                  </h3>
                </div>
                <ul className="space-y-4">
                  {refundInfoData.map((item, idx) => (
                    <li
                      key={idx}
                      className="text-sm flex flex-col sm:flex-row gap-1 sm:gap-2"
                    >
                      <span className="font-bold text-gray-900 min-w-[120px]">
                        {item.label}:
                      </span>
                      <span className="text-gray-600">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </section>

        {/* === GET IN TOUCH DIRECTLY SECTION === */}
        <section className="bg-[#f0fcf3] py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center mb-12">
              <h2 className="font-display text-4xl font-semibold sm:text-6xl">
                Get In Touch Directly
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Need immediate assistance? Reach out to us through any of these
                channels.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-3">
              {contactData.map((item, i) => (
                <motion.a
                  key={item.title}
                  href={item.link}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex flex-col items-center rounded-2xl bg-white p-8 text-center border border-gray-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${item.bg} ${item.color} mb-6`}
                  >
                    <item.icon size={24} />
                  </div>
                  <h3 className="font-display text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-black">{item.desc}</p>
                  <p className="mt-4 font-semibold text-[#00B050] text-sm whitespace-pre-line">
                    {item.detail}
                  </p>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default ReturnPolicy;