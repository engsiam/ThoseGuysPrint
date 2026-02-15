import CommonLayout from "@/components/CommonLayout";
import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import clientAccolades from "@/assets/client-accolades.png";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import heroBg from "@/assets/hero-bg.jpg";
import productBaseball from "@/assets/product-baseball.jpg";
import productBasketball from "@/assets/product-basketball.jpg";
import productBomber from "@/assets/product-bomber.jpg";
import productFootball from "@/assets/product-football.jpg";
import productHockey from "@/assets/product-hockey.jpg";
import productLetterman from "@/assets/product-letterman.jpg";
import productSoccer from "@/assets/product-soccer.jpg";
import projectBaseball from "@/assets/project-baseball.jpg";
import projectBasketball from "@/assets/project-basketball2.jpg";
import projectFootball from "@/assets/project-football.jpg";
import projectHockey from "@/assets/project-hockey2.jpg";
import projectLacrosse from "@/assets/project-lacrosse.jpg";
import projectRugby from "@/assets/project-rugby.jpg";
import projectSoccer from "@/assets/project-soccer.jpg";
import projectVolleyball from "@/assets/project-volleyball.jpg";
import projectWarriors from "@/assets/project-warriors.jpg";
import serviceSublimationOne from "@/assets/service-sublimation-1.jpg";
import serviceSublimationTwo from "@/assets/service-sublimation-2.jpg";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  Clock3,
  Headphones,
  Palette,
  Ruler,
  Sparkles,
  Star,
  Users,
} from "lucide-react";

type ProductTile = {
  name: string;
  image: string;
};

type ProjectCard = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
};

type SupportItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const highlightedProducts: ProductTile[] = [
  { name: "Varsity", image: productLetterman },
  { name: "Windbreaker", image: projectWarriors },
  { name: "Bomber", image: productBomber },
  { name: "Hoodie", image: serviceSublimationOne },
  { name: "Jackets", image: projectHockey },
  { name: "Baseball", image: productBaseball },
  { name: "Basketball", image: productBasketball },
  { name: "Soccer", image: productSoccer },
  { name: "Football", image: productFootball },
  { name: "Hockey", image: productHockey },
  { name: "Work Wear", image: projectRugby },
  { name: "Softball", image: projectVolleyball },
  { name: "Lacrosse", image: projectLacrosse },
  { name: "Polos", image: projectSoccer },
  { name: "Shorts", image: projectBasketball },
  { name: "Hoodie 2", image: projectFootball },
  { name: "T-Shirt", image: serviceSublimationTwo },
];

const featuredProjects: ProjectCard[] = [
  {
    title: "Classic Fit Collection",
    subtitle: "Premium Teamwear",
    description: "Engineered for comfort and repeat wash durability with consistent color hold.",
    image: projectBaseball,
  },
  {
    title: "Rain Print Program Set",
    subtitle: "Weatherwear Package",
    description: "Custom shell and lining options designed for all-season performance programs.",
    image: projectVolleyball,
  },
  {
    title: "Executive Coaching Jackets",
    subtitle: "Private Label Apparel",
    description: "Refined finishing with custom labels, zipper trims, and embroidery detailing.",
    image: projectWarriors,
  },
  {
    title: "Fleece Hoodie Feature",
    subtitle: "Streetwear Capsule",
    description: "Heavyweight build with tailored fit blocks and branded trim applications.",
    image: projectRugby,
  },
  {
    title: "Lightweight University Jerseys",
    subtitle: "Collegiate Kit",
    description: "Breathable athlete cuts optimized for mobility and full-panel graphic output.",
    image: projectLacrosse,
  },
  {
    title: "Bomber Team Jackets",
    subtitle: "Distributor Program",
    description: "Clean silhouette with rib finishes and high-retention sublimated paneling.",
    image: productBomber,
  },
];

const supportItems: SupportItem[] = [
  {
    title: "Design Services",
    description: "Artwork cleanup, mockups, and production-ready files for faster approvals.",
    icon: Palette,
  },
  {
    title: "Fast Turnaround",
    description: "Structured workflow that protects lead times for launch-critical orders.",
    icon: Clock3,
  },
  {
    title: "Sample Services",
    description: "Physical or digital sampling to confirm fit, feel, and finishing standards.",
    icon: Ruler,
  },
  {
    title: "Dedicated Support",
    description: "Single-point communication from order intake through shipment release.",
    icon: Headphones,
  },
];

const brands = ["splunk>", "STARZ", "spirit", "FANDUEL", "Meta"];

const revealUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45 },
  viewport: { once: true, amount: 0.2 },
} as const;

const Portfolio = () => {
  return (
    <CommonLayout>
      <div className="bg-[#f4f6f5] text-[#0f172a]">
        <section className="relative isolate overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/55" />

          <div className="relative mx-auto flex min-h-[44vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-display text-3xl font-semibold text-white sm:text-4xl md:text-5xl"
            >
              Imagination to Reality
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base"
            >
              From concept to custom, we turn brand visions into apparel programs built for scale.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              href="#consult"
              className="mt-6 inline-flex rounded-full bg-primary px-8 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              Start Your Journey
            </motion.a>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="mt-5 flex items-center gap-3"
            >
              {[clientCgs, clientMad, clientAccolades].map((logo, index) => (
                <div key={index} className="h-7 w-7 overflow-hidden rounded-full border border-white/20 bg-white p-1">
                  <img src={logo} alt="Client logo" className="h-full w-full object-cover" />
                </div>
              ))}
              <div className="ml-1 flex text-[#f59e0b]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="currentColor" />
                ))}
              </div>
              <span className="text-xs font-medium text-white/85">Trusted by distributors</span>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#f6ead8] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-5xl">
                Our Highlighted Products
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Explore a broad range of silhouettes and apparel categories made for custom production.
              </p>
            </motion.div>

            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-4">
              {highlightedProducts.map((item, index) => (
                <motion.article
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.03 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="rounded-md border border-[#d9dde3] bg-white p-2 shadow-[0_3px_8px_rgba(0,0,0,0.05)]"
                >
                  <div className="overflow-hidden rounded bg-[#f3f4f6]">
                    <img src={item.image} alt={item.name} className="h-[92px] w-full object-cover sm:h-[108px]" />
                  </div>
                  <div className="mt-2 rounded-full bg-[#6b7280] px-2 py-1 text-center text-[10px] font-semibold uppercase tracking-[0.08em] text-white">
                    {item.name}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#d9ecd2] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-5xl">
                Featured Projects
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                Distributor-ready programs built for reliability, quality, and repeat ordering.
              </p>
            </motion.div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="rounded-lg border border-[#cad5c4] bg-white p-3 shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
                >
                  <img src={project.image} alt={project.title} className="h-[145px] w-full rounded-md object-cover" />
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#111827]">
                        {project.title}
                      </h3>
                      <p className="text-xs uppercase tracking-[0.12em] text-[#6b7280]">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="flex text-[#f59e0b]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[#4b5563]">
                    {project.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f6f8] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-5xl">
                How We Support Our Distributors
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                End-to-end support to reduce production friction and improve project outcomes.
              </p>
            </motion.div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {supportItems.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="border border-[#e2e8f0] bg-white p-5"
                >
                  <item.icon size={17} className="text-[#111827]" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4b5563]">
                    {item.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eceef0] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-5xl">
                The Transformation Process
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
                See how we convert approved concepts into finished production pieces.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mx-auto mt-8 max-w-[380px] overflow-hidden rounded-lg border border-[#d1d5db] bg-white"
            >
              <div className="relative">
                <div className="grid grid-cols-2">
                  <img src={projectBaseball} alt="Before" className="h-[360px] w-full object-cover" />
                  <img src={productBaseball} alt="After" className="h-[360px] w-full object-cover" />
                </div>
                <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white/90" />
              </div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#1f1a1f] py-12">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h2 {...revealUp} className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Our Experience by the Numbers
            </motion.h2>
            <p className="mt-2 text-sm text-white/70">
              Data-backed delivery performance across distributor-focused apparel programs.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <motion.div {...revealUp}>
                <p className="font-display text-4xl font-semibold text-primary">10+</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-white/70">Years of Experience</p>
              </motion.div>
              <motion.div {...revealUp}>
                <p className="font-display text-4xl font-semibold text-primary">8,271+</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-white/70">Projects Completed</p>
              </motion.div>
              <motion.div {...revealUp}>
                <p className="font-display text-4xl font-semibold text-primary">1,000+</p>
                <p className="mt-1 text-xs uppercase tracking-[0.12em] text-white/70">Happy Clients</p>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h2 {...revealUp} className="font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
              Trusted by Leading Brands
            </motion.h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4b5563]">
              The brands and agencies we work with trust our process, quality, and delivery consistency.
            </p>

            <motion.div
              {...revealUp}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
            >
              {brands.map((brand) => (
                <span
                  key={brand}
                  className="text-sm font-semibold uppercase tracking-[0.16em] text-[#111827] sm:text-base"
                >
                  {brand}
                </span>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="consult" className="bg-[#d6ead8] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-xl border border-[#c6d8c8] bg-white p-6 shadow-[0_5px_16px_rgba(0,0,0,0.07)] sm:p-8">
              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <motion.div {...revealUp}>
                  <h2 className="font-display text-3xl font-semibold text-[#111827]">
                    Ready to Bring Your Ideas to Life?
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#4b5563]">
                    Send project details and our team will respond with the right production path and timeline.
                  </p>

                  <form className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="First Name"
                        className="w-full rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                      <input
                        type="text"
                        placeholder="Last Name"
                        className="w-full rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="email"
                        placeholder="Email"
                        className="w-full rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                      <input
                        type="text"
                        placeholder="Company Name"
                        className="w-full rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Phone Number"
                        className="w-full rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                      <input
                        type="text"
                        placeholder="Need Date"
                        className="w-full rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <textarea
                      rows={4}
                      placeholder="Project details"
                      className="w-full resize-none rounded-md border border-[#d1d5db] px-4 py-2.5 text-sm text-[#111827] outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
                    >
                      Send Now
                    </button>
                  </form>
                </motion.div>

                <motion.aside
                  {...revealUp}
                  className="rounded-lg bg-[#231f23] p-5 text-white lg:-mt-16"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    Schedule a Consultation
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold">
                    Let&apos;s talk production
                  </h3>
                  <p className="mt-3 text-sm text-white/75">
                    Share your project scope and we&apos;ll provide recommendations within one business day.
                  </p>
                  <a
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#111827] hover:bg-white/90"
                  >
                    Book Call
                  </a>
                  <div className="mt-5 flex items-center gap-2">
                    {[badgeAsi, badgeSage, badgeDistributor].map((logo, index) => (
                      <div key={index} className="h-7 w-7 overflow-hidden rounded-full bg-white p-1">
                        <img src={logo} alt="Association badge" className="h-full w-full object-cover" />
                      </div>
                    ))}
                    <span className="ml-2 text-xs text-white/70">certified supplier network</span>
                  </div>
                </motion.aside>
              </div>
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default Portfolio;
