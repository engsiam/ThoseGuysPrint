import BaseBallCatalog from "@/assets/catalog-km.webp";
import ourStoryBg from "@/assets/Our-Story-Hero-Image-scaled.webp";
import patternBg from "@/assets/pattern.png";
import SoftshellPortfolio from "@/assets/pools.jpg";
import F1Jacket from "@/assets/proof_design.jpg";
import heroBg from "@/assets/Sports-Hero-Image.webp";
import PufferJacket from "@/assets/varsity-jacket.jpg";
import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import CatalogPdf from "@/assets/2025-Catalog.pdf";
import PdfFlipbookModal from "@/components/PdfFlipbookModal";

const MotionLink = motion(Link);

type TemplateCard = {
  title: string;
  image: string;
};

type SizeTable = {
  title: string;
  subtitle: string;
  headers: [string, string, string];
  rows: Array<[string, string, string]>;
};

const templates: TemplateCard[] = [
  { title: "Polo Uniform Design", image: SoftshellPortfolio },
  { title: "Lacrosse Proof Design", image: F1Jacket },
  { title: "Varsity Jacket Uniform", image: PufferJacket },
];

const sizeTables: SizeTable[] = [
  {
    title: "Adult Unisex Tees",
    subtitle: "Best for standard team fits and bulk orders.",
    headers: ["Size", "Chest (in)", "Length (in)"],
    rows: [
      ["S", "34-36", "28"],
      ["M", "38-40", "29"],
      ["L", "42-44", "30"],
    ],
  },
  {
    title: "Women's Fitted Tees",
    subtitle: "Shaped fit with modern athletic cut.",
    headers: ["Size", "Bust (in)", "Length (in)"],
    rows: [
      ["S", "34-35", "24"],
      ["M", "36-37", "25"],
      ["L", "38-39", "26"],
    ],
  },
  {
    title: "Youth Sizing",
    subtitle: "Comfortable youth cuts for clubs and schools.",
    headers: ["Size", "Age", "Chest (in)"],
    rows: [
      ["YS", "6-8", "26-28"],
      ["YM", "10-12", "28-30"],
      ["YL", "14-16", "30-32"],
    ],
  },
];

const revealUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45 },
  viewport: { once: true, amount: 0.2 },
} as const;

const Resources = () => {
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  return (
    <CommonLayout>
      <div className="bg-[#f2f4f3] text-[#0f172a]">
        <section className="relative isolate overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center md:pt-[850px]"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/60" />

          <div className="relative mx-auto flex min-h-[46vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-7xl"
            >
              Everything You Need to
              <br />
              Sell With Confidence
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base"
            >
              Product specs, mockup tools, sizing charts, FAQs, and more— <br />{" "}
              right at your fingertips.
            </motion.p>
            <MotionLink
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              to="/contact"
              className="mt-6 inline-flex rounded-full bg-primary px-8 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Contact Us Now
            </MotionLink>
          </div>
        </section>

        <section className="bg-[#e8f3e3] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-6xl">
                Design Template Example
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                PSD, AI, and PDF files for packs, jacket layouts, vests, and
                more to help you present to your clients quickly.
              </p>
            </motion.div>

            <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {templates.map((template, index) => (
                <motion.article
                  key={template.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="overflow-hidden rounded-lg border border-[#d1d5db] bg-white shadow-[0_3px_10px_rgba(0,0,0,0.07)]"
                >
                  <img
                    src={template.image}
                    alt={template.title}
                    className="h-[180px] w-full object-cover"
                  />
                  <div className="border-t border-[#e5e7eb] px-4 py-3 text-center">
                    <h3 className="font-display text-2xl font-semibold text-[#111827]">
                      {template.title}
                    </h3>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div {...revealUp} className="mt-8 text-center">
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                className="inline-flex rounded-full bg-primary px-7 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                See all mockup templates
              </a>
            </motion.div>
          </div>
        </section>

        {/* --- Sizing Charts Section --- */}
        <section className="relative isolate overflow-hidden py-16 md:py-24">
          {/* Background Image - Ensure you have the correct image imported */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${ourStoryBg})` }} // Replace 'heroBg' with your factory image variable if different
          />
          <div className="absolute inset-0 bg-black/60" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center mb-12">
              <h2 className="font-display text-4xl font-bold text-white sm:text-5xl uppercase tracking-tight">
                Find the Perfect Fit
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-sm sm:text-base text-white/80">
                Download our standard size charts, or request custom sizing
                formats. Youth to Adult, Men&apos;s and Women&apos;s cuts.
              </p>
            </motion.div>

            <div className="grid gap-6 lg:grid-cols-3">
              {/* --- Card 1: Adult Unisex --- */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-xl bg-white p-6 shadow-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Adult Unisex Tees
                  </h3>
                  <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700 uppercase tracking-wide">
                    Standard
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  Complete sizing guide for standard adult unisex t-shirts with
                  chest, length and sleeve measurements.
                </p>
                <div className="overflow-hidden rounded-lg border border-gray-100">
                  <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Size
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Chest (in)
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Length (in)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          S
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          36 - 38
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">28</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          M
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          39 - 41
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">29</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          L
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          42 - 44
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">30</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* --- Card 2: Women's Fitted --- */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="rounded-xl bg-white p-6 shadow-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Women's Fitted Tees
                  </h3>
                  <span className="inline-flex items-center rounded-full bg-purple-50 px-2.5 py-0.5 text-xs font-bold text-purple-700 uppercase tracking-wide">
                    Womens
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  Detailed sizing for women's fitted t-shirts with bust, waist,
                  and hip measurements for accurate ordering.
                </p>
                <div className="overflow-hidden rounded-lg border border-gray-100">
                  <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Size
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Bust (in)
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Length (in)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          S
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          34 - 35
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          25.5
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          M
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          36 - 37
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">26</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          L
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          38 - 39
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          27.5
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* --- Card 3: Youth Sizing --- */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="rounded-xl bg-white p-6 shadow-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-lg font-bold text-[#111827]">
                    Youth Sizing
                  </h3>
                  <span className="inline-flex items-center rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-bold text-green-700 uppercase tracking-wide">
                    Youth
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                  Comprehensive youth sizing chart for all apparel items with
                  age recommendations and measurements.
                </p>
                <div className="overflow-hidden rounded-lg border border-gray-100">
                  <table className="min-w-full divide-y divide-gray-100">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Size
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Age
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">
                          Chest (in)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          VXS
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          2 - 4
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          24 - 25
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          YS
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          6 - 8
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          26 - 28
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                          YM
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          10 - 12
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          28 - 30
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>

            <motion.div {...revealUp} className="mt-12 text-center">
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                className="inline-flex rounded-md bg-[#009945] px-8 py-3 text-sm font-bold text-white transition-all hover:bg-[#007a37] shadow-lg hover:-translate-y-0.5"
              >
                See all sizing charts
              </a>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#f0f2f5] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-6xl">
                Product Catalog
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Browse our complete collection of custom apparel options,
                materials, and decoration techniques.
              </p>
            </motion.div>

            <div className="mx-auto mt-10 grid max-w-4xl items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true, amount: 0.2 }}
                className="mx-auto w-full max-w-[360px] overflow-hidden rounded border border-[#d1d5db] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
              >
                <img
                  src={BaseBallCatalog}
                  alt="Catalog cover"
                  className="h-full w-full object-cover"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <h3 className="font-display lg:text-6xl font-semibold leading-[0.95] text-xl text-black">
                  YOUR BRAND.
                </h3>
                <h3 className="font-display lg:text-6xl font-semibold leading-[0.95] text-primary text-xl">
                  OUR EXPERTISE.
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#4b5563]">
                  Explore our complete catalog of fully custom apparel including
                  outerwear, performance jerseys, and distributor-tailored
                  pieces. Every style is built with premium materials, precise
                  decoration, and consistent quality so your clients can trust
                  the result every time.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="https://drive.google.com/uc?export=download&id=1aeoLrJVxKt_w-xjZ1os13L8bvWVqSY9k"
                    download
                    className="inline-flex rounded-full border border-primary px-6 py-2 text-sm font-semibold text-primary hover:bg-primary/10"
                  >
                    Download
                  </Link>
                  <Link
                    to="#"
                    onClick={() => setIsPdfModalOpen(true)}
                    className="inline-flex rounded-full border border-primary px-6 py-2 text-sm font-semibold text-primary hover:bg-primary/10"
                  >
                    View
                  </Link>
                  <PdfFlipbookModal
          isOpen={isPdfModalOpen} 
          onClose={() => setIsPdfModalOpen(false)} 
          pdfFile={CatalogPdf} 
        />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section
          className="py-14 sm:py-16 md:py-20"
          style={{ backgroundImage: `url(${patternBg})` }}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              {...revealUp}
              className="overflow-hidden rounded-lg border border-[#d1d5db] bg-white shadow-[0_5px_14px_rgba(0,0,0,0.08)]"
            >
              <div className="grid md:grid-cols-[0.95fr_1.05fr]">
                <div className="bg-[#1f1a1f] p-6 text-white sm:p-8">
                  <h3 className="font-display text-4xl font-semibold">
                    Stay Updated
                  </h3>
                  <p className="mt-3 text-sm text-white/75">
                    Subscribe to our newsletter to receive the latest product
                    updates, industry trends, and exclusive offers.
                  </p>
                  <ul className="mt-5 space-y-3 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-primary" />
                      Product updates
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-primary" />
                      Sizing insights
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-primary" />
                      Exclusive offers
                    </li>
                  </ul>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-4xl font-semibold text-[#111827]">
                    Subscribe to our Newsletter
                  </h3>
                  <form className="mt-6 space-y-3">
                    <input
                      type="text"
                      placeholder="Name"
                      className="w-full rounded border border-[#d1d5db] px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full rounded border border-[#d1d5db] px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/90"
                    >
                      Subscribe Now
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section
          id="questions"
          className="py-14 sm:py-16 md:py-20"
          style={{
            background: "linear-gradient(180deg, #FEE7D0 -113%, #F6FAFF 100%)",
          }}
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-6xl">
                Still Have Questions?
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Our team is here to help you with any questions about our
                resources or your custom apparel needs.
              </p>
            </motion.div>

            <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
              <motion.article
                {...revealUp}
                className="rounded-lg border border-[#d9dde3] bg-white p-6 text-center shadow-[0_3px_10px_rgba(0,0,0,0.05)]"
              >
                <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Phone size={18} />
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold text-[#111827]">
                  Book a Quick Call
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#4b5563]">
                  Schedule a 15-minute call with one of our product specialists
                  to get personalized assistance.
                </p>
                <a
                  href="#"
                  onClick={(event) => event.preventDefault()}
                  className="mt-5 inline-flex rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Book a Call
                </a>
              </motion.article>

              <motion.article
                {...revealUp}
                className="rounded-lg border border-[#d9dde3] bg-white p-6 text-center shadow-[0_3px_10px_rgba(0,0,0,0.05)]"
              >
                <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Mail size={18} />
                </span>
                <h3 className="mt-4 font-display text-3xl font-semibold text-[#111827]">
                  Contact Our Team
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#4b5563]">
                  Send us a message and our support team will get back to you
                  within 24 hours.
                </p>
                <Link
                  to="#"
                  onClick={(event) => event.preventDefault()}
                  className="mt-5 inline-flex rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Contact Us
                </Link>
              </motion.article>
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default Resources;
