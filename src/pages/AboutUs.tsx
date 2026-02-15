import badgeAsi from "@/assets/badge-asi.png";
import badgeDistributor from "@/assets/badge-distributor.png";
import badgeSage from "@/assets/badge-sage.png";
import clientAccolades from "@/assets/client-accolades.png";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import expertiseCollage from "@/assets/Our-Mission-01-scaled.webp";
import expertiseMain from "@/assets/Our-Capabilities-Snapshot.webp";
import heroBg from "@/assets/hero-bg.jpg";
import expertiseTeam from "@/assets/Image-with-logo-03.webp";
import projectBasketball from "@/assets/project-basketball2.jpg";
import projectFootball from "@/assets/Image-with-logo-04.webp";
import projectSoccer from "@/assets/Image-with-logo-05.webp";
import serviceSublimationOne from "@/assets/Image-with-logo-01.webp";
import ourStory from "@/assets/Our-Story-01-1-scaled.webp";
import serviceSublimationThree from "@/assets/Image-with-logo-02.webp";
import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  Droplets,
  Gem,
  Globe2,
  Handshake,
  Linkedin,
  Package,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Twitter,
  Users,
} from "lucide-react";

type IconCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type Pillar = {
  label: string;
  icon: LucideIcon;
};

type Review = {
  logo: string;
  name: string;
  company: string;
  text: string;
};

type TeamMember = {
  name: string;
  role: string;
  image: string;
};

// Replace each image independently when you upload final assets.
const aboutImages = {
  hero: heroBg,
  ourStory: ourStory,
  missionVision: expertiseCollage,
  capabilities: expertiseMain,
  teamLeadOne: serviceSublimationOne,
  teamLeadTwo: expertiseTeam,
  teamMemberOne: projectFootball,
  teamMemberTwo: projectBasketball,
  teamMemberThree: projectSoccer,
} as const;

const values: IconCard[] = [
  {
    title: "Trust and Quality",
    description:
      "We enforce strict quality checks from first sample to final shipment.",
    icon: BadgeCheck,
  },
  {
    title: "Efficiency and Reliability",
    description:
      "Our production system is built for repeatable timing and consistency.",
    icon: Sparkles,
  },
  {
    title: "Growth With Control",
    description:
      "We scale volume while maintaining finishing and fit standards.",
    icon: Gem,
  },
  {
    title: "Global Reach With Local Touch",
    description:
      "International execution with direct, responsive communication.",
    icon: Globe2,
  },
];

const capabilities: IconCard[] = [
  {
    title: "Dye Sublimation",
    description: "Vibrant, long-lasting prints",
    icon: Droplets,
  },
  {
    title: "Custom Cuts",
    description: "Precision tailoring solutions",
    icon: Scissors,
  },
  {
    title: "Embroidery",
    description: "Premium quality stitching",
    icon: Sparkles,
  },
  {
    title: "Private Labeling",
    description: "Your brand, our expertise",
    icon: ShieldCheck,
  },
  {
    title: "Packaging",
    description: "Complete fulfillment services",
    icon: Package,
  },
  {
    title: "Branding Support",
    description: "Marketing & design assistance",
    icon: Truck,
  },
];

const trustPillars: Pillar[] = [
  { label: "Manufacturing", icon: Building2 },
  { label: "Proven Results", icon: BadgeCheck },
  { label: "Scalable Production", icon: Users },
  { label: "Fast Service", icon: Sparkles },
  { label: "On-Time Delivery", icon: Handshake },
];

const reviews: Review[] = [
  {
    logo: clientCgs,
    name: "Cindy Kelley",
    company: "CGS Unlimited",
    text: "Professional process and clear communication. The final production quality matched our sample perfectly.",
  },
  {
    logo: clientMad,
    name: "Donna Beck",
    company: "Mad Promo LLC",
    text: "Great turn times and reliable updates. We now run repeat projects with confidence.",
  },
  {
    logo: clientAccolades,
    name: "Dave Thomas",
    company: "Accolades Inc.",
    text: "They handled changes quickly without compromising quality. Strong support from pre-production to delivery.",
  },
];

const executiveLeads: TeamMember[] = [
  {
    name: "Stephen Reynolds Jr.",
    role: "Founder / Managing Director",
    image: aboutImages.teamLeadOne,
  },
  {
    name: "David Ques",
    role: "Co-Founder / Production Director",
    image: aboutImages.teamLeadTwo,
  },
];

const executiveMembers: TeamMember[] = [
  {
    name: "Christian Nysteter",
    role: "Head of Sales",
    image: aboutImages.teamMemberOne,
  },
  {
    name: "Tracy Phillips",
    role: "Operations Manager",
    image: serviceSublimationThree,
  },
  {
    name: "Soleman Uddin",
    role: "Lead Designer",
    image: aboutImages.teamMemberThree,
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.2 },
} as const;

const fadeInLeft = {
  initial: { opacity: 0, x: -22 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.2 },
} as const;

const fadeInRight = {
  initial: { opacity: 0, x: 22 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.2 },
} as const;

const AboutUs = () => {
  return (
    <CommonLayout>
      <div className="bg-[#f5f7f8] text-[#0f172a]">
        <section className="relative isolate overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${aboutImages.hero})` }}
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/55" />

          <div className="relative mx-auto flex min-h-[48vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl"
            >
              Trusted by Distributors,
              <br />
              Powered by Passion
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-4 text-sm text-white/85 sm:text-base"
            >
              Premium custom apparel manufacturing partner
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              href="#quote"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-7 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
            >
              Get Quote
            </motion.a>
          </div>
        </section>

        <section id="our-story" className="bg-white py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-8 md:gap-10 lg:grid-cols-[0.95fr_1.1fr]">
              <motion.div
                {...fadeInLeft}
                className="overflow-hidden p-3"
              >
                <img
                  src={aboutImages.ourStory}
                  alt="Our Story"
                  className="h-full w-full rounded-2xl object-cover sm:h-[320px] lg:h-full"
                />
              </motion.div>

              <motion.div {...fadeInRight}>
                <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
                  Our Story
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#374151] sm:text-[15px]">
                  It Starts with Raising the Bar—Not Following It How It All
                  Began
                </p>
                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-[15px]">
                  We’ve been friends since high school football—back when our
                  biggest concerns were making plays and raising money for our
                  team’s causes. We quickly learned that a great-looking custom
                  jersey could do more than outfit a group… it could start
                  conversations, spark curiosity, and get people excited about
                  what we were doing.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-[15px]">
                  Naturally, we became those guys who always volunteered to
                  handle apparel for our teams and clubs. It was imperative to
                  us that the not-for-profits we were a part of kept the money
                  toward their mission. We found that everyone hated dealing
                  with the missed deadlines, wrong orders, inflated pricing—and
                  the worst offender of all: vendors who didn’t listen. We felt
                  that pain too. Repeatedly
                </p>
              </motion.div>
            </div>

            <motion.div
              {...fadeInUp}
              className="mt-7 space-y-4 text-sm leading-7 text-[#4b5563] sm:mt-8 sm:text-[15px]"
            >
              <p>
                So one day, we asked the obvious question: Why don’t we just
                make the apparel ourselves? </p>
                <p>
                It took time and a lot of work, but
                eventually we were creating custom apparel for our
                groups—accurately, on-time, and without the drama. Word traveled
                fast. Soon small restaurants, family businesses, and community
                groups were reaching out, all looking for what we had
                accidentally perfected: a genuinely stress-free, personable,
                “white glove” experience.</p>
                <p>
                
                 As we grew, we streamlined our
                production processes, cut unnecessary overhead, and invested in
                technology. We thought outside the box for our decoration
                methods. The results? Higher quality, lower cost, faster
                turnaround—no guesswork, no surprises.</p>
                <p>
                 But our favorite part?
                Blending art, design, and decoration techniques to help every
                project feel right—making lifestyle-grade apparel that people
                love wearing around town, proudly showing off their brand in the
                wild. </p>
                <p>
                What began as two kids in the Hudson Valley trying to fix
                a frustrating problem has grown into a business serving the
                globe through our distributor networks. </p>
              
                <p>
                We’re Those Guys who
                believe every dream deserves to be seen. And we’re here to make
                sure yours is. </p>
                <p>
                No surprises. No delays. Ever. Just message or
                call us about your project—we’ll handle the rest. It’s that
                easy. — Steve & Dave Founders, Those Guys Print
              </p>
            </motion.div>
          </div>
        </section>

        <section
          id="our-mission"
          className="bg-[#f4ecf7] py-14 sm:py-16 md:py-20"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <motion.div {...fadeInLeft} className="space-y-8">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-[15px]">
                  Those Guys Print is driven by a mission to inspire. As a leading manufacturer and marketer of high-performance team sportswear, we serve teams, coaches, athletes, fans, and corporate organizations. We provide a complete source for performance and athletic apparel and uniforms, from head to toe.
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
                  Our Vision
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-[15px]">
                 Empowering creativity through innovative apparel creation and decorative solutions, Those Guys Print envisions a world where every idea finds expression with precision and impact. We strive to be a trusted partner in transforming visions into tangible realities, fostering inspiration and excellence in every garment we produce.
                </p>
              </div>
            </motion.div>

            <motion.div
              {...fadeInRight}
              className="overflow-hidden p-3"
            >
              <img
                src={aboutImages.missionVision}
                alt="Mission and vision visual"
                className="h-[260px] w-full rounded-3xl object-cover sm:h-[320px] lg:h-[340px]"
              />
            </motion.div>
          </div>
        </section>

        <section
          id="our-values"
          className="bg-[#e9f3e3] py-14 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="text-center font-display text-3xl font-semibold text-[#111827] sm:text-4xl"
            >
              Our Values
            </motion.h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-9 lg:grid-cols-4">
              {values.map((value, index) => (
                <motion.article
                  key={value.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="border border-[#d1d5db] bg-white p-5 shadow-[0_3px_10px_rgba(0,0,0,0.03)]"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <value.icon size={16} />
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#111827] sm:text-xl">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#4b5563]">
                    {value.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="capabilities"
          className="bg-[#f8fafc] py-14 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="text-center font-display text-3xl font-semibold text-[#111827] sm:text-4xl"
            >
              Our Capabilities Snapshot
            </motion.h2>

            <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[1fr_1.06fr]">
              <div className="grid gap-4 sm:grid-cols-2">
                {capabilities.map((capability, index) => (
                  <motion.article
                    key={capability.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: index * 0.05 }}
                    viewport={{ once: true, amount: 0.2 }}
                    className="rounded-md border border-[#d5d8de] bg-white p-4 shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <capability.icon size={16} />
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#111827]">
                      {capability.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#4b5563]">
                      {capability.description}
                    </p>
                  </motion.article>
                ))}
              </div>

              <motion.div
                {...fadeInRight}
                className="overflow-hidden rounded-lg border-[3px] border-[#111827] bg-white p-2"
              >
                <img
                  src={aboutImages.capabilities}
                  alt="Capabilities"
                  className="h-[260px] w-full rounded-md object-cover sm:h-[340px] lg:h-full"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="leaders" className="bg-[#f3f5f8] py-14 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
                Trusted by Industry Leaders
              </h2>
              <p className="mt-3 text-sm text-[#6b7280]">
                Consistent quality and predictable delivery for
                distributor-focused programs.
              </p>
            </motion.div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5">
              {trustPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-lg border border-[#d5dae1] bg-white p-4 text-center"
                >
                  <pillar.icon className="mx-auto h-4 w-4 text-[#6b7280]" />
                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.1em] text-[#6b7280]">
                    {pillar.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-7 grid gap-4 lg:mt-8 lg:grid-cols-3">
              {reviews.map((review, index) => (
                <motion.article
                  key={review.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-lg border border-[#d5dae1] bg-white p-5 shadow-[0_3px_10px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full border border-[#d1d5db] bg-white p-1">
                      <img
                        src={review.logo}
                        alt={review.company}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-[#111827]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#6b7280]">{review.company}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-[#4b5563]">
                    {review.text}
                  </p>
                  <div className="mt-4 flex text-[#f59e0b]">
                    {[...Array(5)].map((_, starIndex) => (
                      <Star key={starIndex} size={14} fill="currentColor" />
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              {...fadeInUp}
              className="mx-auto mt-7 flex w-fit flex-wrap items-center justify-center gap-3 rounded-full border border-[#d5dae1] bg-white px-5 py-2 lg:mt-8"
            >
              <span className="text-xs font-semibold text-[#111827]">
                1000+ Designs
              </span>
              <span className="text-[#cbd5e1]">•</span>
              <span className="text-xs font-semibold text-[#111827]">
                90% Repeat Orders
              </span>
              <span className="text-[#cbd5e1]">•</span>
              <span className="text-xs font-semibold text-[#111827]">
                Global Reach
              </span>
            </motion.div>
          </div>
        </section>

        <section id="quote" className="bg-[#1f1a1f] py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="font-display text-3xl font-semibold text-white sm:text-4xl"
            >
              Let&apos;s Talk Custom Apparel
            </motion.h2>
            <motion.p
              {...fadeInUp}
              className="mx-auto mt-3 max-w-2xl text-sm text-white/75"
            >
              Ready to start your next custom apparel project? Our team is here
              to support your designs, timelines, and growth goals.
            </motion.p>

            <motion.a
              {...fadeInUp}
              href="#"
              onClick={(event) => event.preventDefault()}
              className="mt-7 inline-flex items-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-[#111827] hover:bg-white/90"
            >
              Let&apos;s Connect
            </motion.a>

            <motion.div
              {...fadeInUp}
              className="mt-7 flex items-center justify-center gap-2"
            >
              {[
                clientCgs,
                clientMad,
                clientAccolades,
                badgeAsi,
                badgeSage,
                badgeDistributor,
              ].map((logo, index) => (
                <div
                  key={index}
                  className="h-7 w-7 overflow-hidden rounded-full border border-white/20 bg-white p-1"
                >
                  <img
                    src={logo}
                    alt="Client logo"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
              <div className="ml-2 flex text-[#f59e0b]">
                {[...Array(5)].map((_, starIndex) => (
                  <Star key={starIndex} size={12} fill="currentColor" />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section
          id="executive-team"
          className="bg-[#dcecf8] py-14 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="text-center font-display text-3xl font-semibold text-[#111827] sm:text-4xl"
            >
              Executive Team
            </motion.h2>

            <div className="mx-auto mt-9 grid max-w-3xl gap-8 sm:grid-cols-2 lg:mt-10">
              {executiveLeads.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.08 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="text-center"
                >
                  <div className="mx-auto w-full max-w-[240px] overflow-hidden rounded-lg border border-[#b9d2e7] bg-white p-2">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-[230px] w-full rounded object-cover sm:h-[250px]"
                    />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold text-[#111827] sm:text-xl">
                    {member.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#6b7280]">
                    {member.role}
                  </p>
                  <div className="mt-2 flex justify-center gap-2 text-primary">
                    <Linkedin size={15} />
                    <Twitter size={15} />
                  </div>
                </motion.article>
              ))}
            </div>

            <div className="mx-auto mt-9 grid max-w-4xl gap-8 sm:grid-cols-3 lg:mt-10">
              {executiveMembers.map((member, index) => (
                <motion.article
                  key={member.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: index * 0.07 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="text-center"
                >
                  <div className="mx-auto w-full max-w-[180px] overflow-hidden rounded-lg border border-[#b9d2e7] bg-white p-2">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-[160px] w-full rounded object-cover sm:h-[170px]"
                    />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold text-[#111827]">
                    {member.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#6b7280]">
                    {member.role}
                  </p>
                  <div className="mt-2 flex justify-center gap-2 text-primary">
                    <Linkedin size={14} />
                    <Twitter size={14} />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default AboutUs;
