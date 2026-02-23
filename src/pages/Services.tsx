import clientMad from "@/assets/client-mad.png";
import clientAccolades from "@/assets/Corporate-Graphics-Solutions.webp";
import FP02 from "@/assets/Custom-Sizing-Fit-1.webp";
import midsection from "@/assets/midsection-man-working-scaled.webp";
import serviceSublimationTwo from "@/assets/Cut-Sew-Customization-01.webp";
import FP03 from "@/assets/Design-Support.webp";
import dye from "@/assets/Dye-Sublimation-Printing-01-1.webp";
import serviceSublimationOne from "@/assets/PRIVATE-LABEL-PRODUCTION.webp";
import varsityJacket from "@/assets/Embroidery-Tackle-Twill-01.webp";
import pools from "@/assets/Moisture-Wicking-Fabric-1.webp";
import clientCgs from "@/assets/PAC-logo-01.webp";
import UpPolos from "@/assets/Privet-Label-Production-01-1.webp";
import UpHoodie from "@/assets/Reverse-Applique-01.webp";
import FP04 from "@/assets/Rush-Production-scaled.webp";
import SportsHero from "@/assets/Service-Page-Hero-Banner.webp";
import UpLacrosse from "@/assets/Team-Uniform-Kits-01-1.webp";
import CommonLayout from "@/components/CommonLayout";
import TrustedClients from "@/components/TrustedClients";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const MotionLink = motion(Link);
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  Check,
  MoveDown,
  PenTool,
  Ruler,
  Star,
  Truck,
} from "lucide-react";

type ServiceCard = {
  title: string;
  description: string;
  image: string;
};

type FeatureSection = {
  badge: string;
  badgeBg: string;
  badgeText: string;
  title: string;
  description: string;
  bullets: { title: string; desc: string }[];
  image: string;
  reverse?: boolean;
  sectionBg: string;
  accentColor: string; // Hex color for icons/bullets
  overlay: {
    icon: any;
    title: string;
    subtitle: string;
  };
};

type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

const serviceCards: ServiceCard[] = [
  {
    title: "Dye Sublimation Printing",
    description:
      "Full-color, all over prints with no fading. Perfect for vibrant, detailed designs.",
    image: dye,
  },
  {
    title: "Embroidery & Tackle Twill",
    description:
      "Durable stitching for logos, names and numbers. Premium finish for team apparel.",
    image: varsityJacket,
  },
  {
    title: "Cut & Sew Customization",
    description:
      "Custom panels, piping, trims. Creqate unique designs tailored to your specifications.",
    image: serviceSublimationTwo,
  },
  {
    title: "Moisture-Wicking Fabric",
    description:
      "Breathable, high-performance materials designed for comfort and durability.",
    image: pools,
  },
  {
    title: "Custom Sizing & Fit",
    description:
      "Made-to-order sizing for consistent fit, comfort, and performance across teams.",
    image: FP02,
  },
  {
    title: "Team Uniform Kits",
    description:
      "Complete matching sets for teams, including jerseys and shorts with custom numbers.",
    image: UpLacrosse,
  },
  {
    title: "Private Label Production",
    description:
      "Elevate your brand with custom neck labels, hang tags, and retail-ready packaging.",
    image: UpPolos,
  },
  {
    title: "Heatseal Applique",
    description:
      "Create a unique layered look with fabric sewn underneath for premium texture.",
    image: UpHoodie,
  },
];

const featureSections: FeatureSection[] = [
  {
    badge: "Private Label Production",
    badgeBg: "bg-[#ff9f43]", // Orange
    badgeText: "text-[#1f1a1f]",
    accentColor: "#ff9f43",
    title: "Your Brand, Our Expertise",
    description:
      "We operate behind the scenes so your clients see your label. With full confidentiality, we handle mockups, samples, and production in your name.",
    bullets: [
      {
        title: "Custom Branding",
        desc: "Your labels, tags, and packaging on all products",
      },
      {
        title: "Confidential Production",
        desc: "Complete discretion throughout the process",
      },
      {
        title: "Direct Drop Shipping",
        desc: "Seamless delivery directly to your clients",
      },
    ],
    image: serviceSublimationOne,
    sectionBg: "bg-[#fffaf5]", // Light Orange tint
    overlay: {
      icon: Briefcase,
      title: "Your Brand",
      subtitle: "Our Expertise",
    },
  },
  {
    badge: "Custom Crafted Fit",
    badgeBg: "bg-[#2ecc71]", // Green
    badgeText: "text-[#1f1a1f]",
    accentColor: "#2ecc71",
    title: "Made to Fit Your Needs",
    description:
      "We support sizing across youth to adult, regular to tall. Provide your chart or use ours.",
    bullets: [
      {
        title: "Full range from youth XS to adult 5XL",
        desc: "Wide range of sizes and variations to choose from",
      },
      {
        title: "Custom measurements for athletic builds",
        desc: "Get fully custom built only for you",
      },
      {
        title: "Specialty sizing for unique requirements",
        desc: "All requirements are given top priority",
      },
    ],
    image: midsection,
    reverse: true,
    sectionBg: "bg-[#f0f9f4]", // Light Green tint
    overlay: {
      icon: Ruler,
      title: "Made to Fit",
      subtitle: "Your Needs",
    },
  },
  {
    badge: "In-House Design Team",
    badgeBg: "bg-[#ff9f43]", // Orange
    badgeText: "text-[#1f1a1f]",
    accentColor: "#ff9f43",
    title: "Design Support",
    description:
      "Struggling with artwork? Our in-house design team helps finalize concepts, vectorizes logos, and ensures print-ready files.",
    bullets: [
      {
        title: "Professional design consultation",
        desc: "Expert guidance to bring your vision to life.",
      },
      {
        title: "Quick turnaround on mockups",
        desc: "Designs delivered fast—without compromising quality.",
      },
      {
        title: "Unlimited revisions until approval",
        desc: "We perfect it until you love it—no limits, no extra cost.",
      },
    ],
    image: FP03,
    sectionBg: "bg-[#fffaf5]",
    overlay: {
      icon: PenTool,
      title: "Design Support",
      subtitle: "Professional & Fast",
    },
  },
  {
    badge: "Need It Fast!",
    badgeBg: "bg-[#2ecc71]", // Green
    badgeText: "text-white",
    accentColor: "#2ecc71",
    title: "Rush Production",
    description:
      "With rush options available, we’re equipped for last-minute tournaments, school deadlines, or urgent reorders.",
    bullets: [
      {
        title: "Express production in as little as days",
        desc: "From concept to creation—ready in just a few days",
      },
      {
        title: "Priority shipping options",
        desc: "Fast-track delivery to meet your deadline, every time.",
      },
      {
        title: "Emergency weekend production available",
        desc: "Weekend rush? We've got you covered—no days off for quality.",
      },
    ],
    image: FP04,
    reverse: true,
    sectionBg: "bg-[#f0f9f4]",
    overlay: {
      icon: Truck,
      title: "Need It Fast?",
      subtitle: "We Deliver",
    },
  },
];
const processSteps: ProcessStep[] = [
  {
    step: "1",
    title: "Choose Product",
    description: "Select from our wide range of customizable apparel.",
  },
  {
    step: "2",
    title: "Upload Artwork",
    description: "Send us your designs or let our team create them for you.",
  },
  {
    step: "3",
    title: "Approve Mockup",
    description: "Review and approve digital mockups before production.",
  },
  {
    step: "4",
    title: "We Print & Ship",
    description: "Production begins and your order is shipped directly to you.",
  },
  {
    step: "5",
    title: "Easy Reorder",
    description: "We save your designs for quick and easy reordering.",
  },
];

const reviews = [
  {
    logo: clientCgs,
    name: "Cindy Kelley",
    company: "CGS Unlimited",
    text: "Our league got these in time for opening day – the kids loved them! The quality was outstanding and the jerseys held up through the entire season.",
  },
  {
    logo: clientMad,
    name: "Donna Beck",
    company: "Mad Promo LLC",
    text: "We love how seamless the reordering process is. It’s saved us countless hours and helped maintain consistency across all our merchandise",
  },
  {
    logo: clientAccolades,
    name: "Dave Thomas",
    company: "Accolades Inc.",
    text: "Not only did they help us create a completely custom jersey, but they went above and beyond and helped as much as they could with tracking without my request. I truly feel that they cared about my order as much as I did and that is rare to find these days!",
  },
];

const revealUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45 },
  viewport: { once: true, amount: 0.2 },
} as const;

const Services = () => {
  return (
    <CommonLayout>
      <div className="bg-[#f2f4f3] text-[#0f172a]">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${SportsHero})` }}
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/60" />

          <div className="relative mx-auto flex min-h-[44vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-7xl md:leading-[1.1]"
            >
              Custom Apparel Solutions
              <br />
              That Fit Your Business
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-4 max-w-2xl text-sm text-white/80 sm:text-base"
            >
              Explore our end-to-end services—from design to delivery—
              <br /> engineered for efficiency and quality.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              href="#services-grid"
              className="mt-6 inline-flex rounded-full bg-primary px-8 py-2.5 text-sm font-normal text-primary-foreground hover:bg-primary/90"
            >
              Explore Services
              <ArrowDown size={18} strokeWidth={2.5} className="ml-2" />
            </motion.a>
          </div>
        </section>

        {/* Services Grid */}
        <section
          id="services-grid"
          className="bg-[#cfe4f7] py-14 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center">
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-6xl">
                Our Services
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-md text-[#4b5563]">
                We provide comprehensive apparel customization solutions to help
                your brand stand out.
              </p>
            </motion.div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {serviceCards.map((service, index) => (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  viewport={{ once: true, amount: 0.15 }}
                  className="overflow-hidden rounded-md border border-[#d1d5db] bg-white shadow-[0_3px_10px_rgba(0,0,0,0.07)]"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-[270px] w-full object-cover transition-transform duration-500 hover:scale-105 rounded-md"
                  />
                  <div className="p-4 text-center">
                    <h3 className="text-xl font-normal text-[#111827]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#4b5563]">
                      {service.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Sections (Exact Design Match) */}
        {featureSections.map((item) => (
          <section key={item.title} className={item.sectionBg}>
            <div
              className={`grid lg:grid-cols-2 ${item.reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              {/* Image Side with Overlay */}
              <motion.div
                initial={{ opacity: 0, x: item.reverse ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true, amount: 0.2 }}
                className="relative min-h-[350px] sm:min-h-[450px] lg:min-h-[550px] group overflow-hidden"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark Overlay with Centered Icon & Text */}
                <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center p-6">
                  <item.overlay.icon
                    size={48}
                    strokeWidth={1.5}
                    className="mb-4 opacity-90 drop-shadow-md"
                  />
                  <h3 className="font-display text-3xl font-bold tracking-wide sm:text-4xl drop-shadow-md">
                    {item.overlay.title}
                  </h3>
                  <p className="mt-2 text-lg font-medium text-white/90 tracking-wider drop-shadow-sm">
                    {item.overlay.subtitle}
                  </p>
                </div>
              </motion.div>

              {/* Text Side */}
              <motion.div
                initial={{ opacity: 0, x: item.reverse ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex items-center justify-center px-6 py-16 sm:px-12 lg:px-20"
              >
                <div className="max-w-lg w-full">
                  {/* Badge */}
                  <span
                    className={`inline-flex rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-wider ${item.badgeBg} ${item.badgeText}`}
                  >
                    {item.badge}
                  </span>

                  {/* Title */}
                  <h3 className="mt-6 font-display text-3xl font-bold text-[#111827] sm:text-4xl leading-tight">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-base leading-relaxed text-[#4b5563]">
                    {item.description}
                  </p>

                  {/* Bullets List */}
                  <ul className="mt-8 space-y-6">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        {/* Colored Circle Icon */}
                        <div
                          className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                          style={{ backgroundColor: item.accentColor }}
                        >
                          <Check
                            size={14}
                            className="text-white"
                            strokeWidth={3}
                          />
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-[#111827]">
                            {bullet.title}
                          </h4>
                          <p className="text-sm text-[#6b7280] leading-relaxed mt-0.5">
                            {bullet.desc}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </section>
        ))}

        {/* Mockup Process Section (Responsive Grid: 1 col Mobile, 3 cols Tablet, 5 cols Desktop) */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center mb-16">
              <h2 className="font-display text-4xl font-semibold text-[#111827] sm:text-6xl mb-4">
                Mockup to Delivery Process
              </h2>
              <p className="text-sm text-[#6b7280]">
                Our streamlined process ensures quality and efficiency from
                start to finish.
              </p>
            </motion.div>

            {/* Grid Layout: 
                - Mobile: 1 Column
                - Tablet (md): 3 Columns (Shows 3 items, wraps 2)
                - Desktop (xl): 5 Columns (All in one line)
            */}
            <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-8 relative items-start">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative group h-full flex flex-col items-center"
                >
                  {/* Card Container */}
                  <div className="w-full h-full flex flex-col items-center text-center rounded-lg border border-[#22c55e] bg-white p-6 hover:shadow-lg transition-shadow">
                    {/* Number Circle */}
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#009945] text-xl font-bold text-white shadow-md ring-4 ring-green-50">
                      {step.step}
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg font-bold text-[#111827] mb-3">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm leading-relaxed text-[#6b7280]">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow Icon Logic:
                      - Hidden on Mobile/Tablet (to prevent layout break on wrap)
                      - Visible ONLY on Desktop (xl)
                      - Not shown after the last item 
                  */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden xl:flex absolute top-1/2 -right-6 z-10 -translate-y-1/2 justify-center w-4 pointer-events-none">
                      <ArrowRight
                        size={24}
                        className="text-black stroke-[2.5px]"
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Call to Action Section */}
        <section className="bg-[#1f1a1f] py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h2
              {...revealUp}
              className="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              Looking for a Service You Can Count On?
            </motion.h2>
            <motion.p
              {...revealUp}
              className="mx-auto mt-4 max-w-2xl text-sm text-white"
            >
              Partner with us for reliable, high-quality custom apparel
              solutions that make your distributor programs stand out.
            </motion.p>

            <MotionLink
              {...revealUp}
              to="/contact"
              onClick={(event) => event.preventDefault()}
              className="mt-8 inline-flex rounded-full bg-white px-8 py-3 text-sm font-bold text-[#111827] hover:bg-gray-100 transition-colors"
            >
              Let's Work Together
            </MotionLink>

            <TrustedClients />
          </div>
        </section>

        {/* Reviews Section */}
        <section className="bg-[#f8fafc] py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...revealUp} className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-[#111827] sm:text-5xl">
                What Our Partners Say
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm text-[#6b7280]">
                Hear from distributors who rely on us for repeatable quality and
                dependable service.
              </p>
            </motion.div>

            <div className="grid gap-6 md:grid-cols-3">
              {reviews.map((review, index) => (
                <motion.article
                  key={review.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="h-12 w-12 overflow-hidden rounded-full border border-gray-100 bg-gray-50 p-1">
                      <img
                        src={review.logo}
                        alt={review.company}
                        className="h-full w-full object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <p className="font-bold text-[#111827] text-sm">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#6b7280]">{review.company}</p>
                    </div>
                  </div>
                  <div className="mb-4 flex text-[#f59e0b]">
                    {[...Array(5)].map((_, starIndex) => (
                      <Star key={starIndex} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#4b5563]">
                    {review.text}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default Services;
