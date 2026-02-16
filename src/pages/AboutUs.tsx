import { motion } from "framer-motion";

// Images Imports
import clientAccolades from "@/assets/client-accolades.png";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import clientPac from "@/assets/client-pac.png";
import clientStolzmead from "@/assets/client-stolzmead.png";
import serviceSublimationOne from "@/assets/Image-with-logo-01.webp";
import serviceSublimationThree from "@/assets/Image-with-logo-02.webp";
import expertiseTeam from "@/assets/Image-with-logo-03.webp";
import projectFootball from "@/assets/Image-with-logo-04.webp";
import projectSoccer from "@/assets/Image-with-logo-05.webp";
import expertiseMain from "@/assets/Our-Capabilities-Snapshot.webp";
import expertiseCollage from "@/assets/Our-Mission-01-scaled.webp";
import ourStory from "@/assets/Our-Story-01-1-scaled.webp";
import heroBg from "@/assets/Our-Story-Hero-Image-scaled.webp";
import projectBasketball from "@/assets/project-basketball2.jpg";

// Component Imports
import CommonLayout from "@/components/CommonLayout";

// Icon Imports
import {
  BadgeCheck,
  Building,
  CircleHelp,
  Clock,
  Droplets,
  Facebook,
  Gem,
  Globe2,
  GraduationCap,
  Instagram,
  Linkedin,
  Megaphone,
  Package,
  School,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Trophy,
  Twitter,
  Users,
} from "lucide-react";

// --- Types ---
type IconCard = {
  title: string;
  description: string;
  icon: any; // Using 'any' for LucideIcon to avoid type errors in some setups
};

type Pillar = {
  label: string;
  icon: any;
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
  socials?: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
};

// --- Data ---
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
};

const values: IconCard[] = [
  {
    title: "Trust and Loyalty",
    description:
      "We believe in honest communication and building lasting relationships with our distributors and partners",
    icon: BadgeCheck,
  },
  {
    title: "Efficiency and Reliability",
    description:
      "We deliver on our promises with consistent quality and on-time production for every order.",
    icon: Sparkles,
  },
  {
    title: "Creativity That Converts",
    description:
      "We combine artistic excellence with practical solutions that help our clients achieve their goals.",
    icon: Gem,
  },
  {
    title: "Global Reach with Local Touch",
    description:
      "USA-based headquarters with worldwide production capabilities, delivering quality and consisteny.",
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
    icon: CircleHelp,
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
    icon: Megaphone,
  },
];

const trustPillars: Pillar[] = [
  { label: "Universities", icon: School },
  { label: "Sports Teams", icon: Trophy },
  { label: "Corporations", icon: Building },
  { label: "Schools", icon: GraduationCap },
  { label: "Designers", icon: Tag },
];

const reviews: Review[] = [
  {
    logo: clientCgs,
    name: "Cindy Kelley",
    company: "Performance Award",
    text: "Our league got these in time for opening day – the kids loved them! The quality was outstanding and the jerseys held up through the entire season",
  },
  {
    logo: clientMad,
    name: "Donna Beck",
    company: "Mad Promo LLC",
    text: "We love how seamless the reordering process is. It’s saved us countless hours and helped maintain consistency across all our merchandise.",
  },
  {
    logo: clientAccolades,
    name: "Dena Thoman",
    company: "Corporate Graphic Solutions",
    text: "Not only did they help us create a completely custom jersey, but they went above and beyond and helped as much as they could with tracking without my request. I truly feel that they cared about my order as much as I did and that is rare to find these days!",
  },
];

const executiveLeads: TeamMember[] = [
  {
    name: "Stephen Reverri, Jr.",
    role: "Co-Owner, Chief Executive Officer",
    image: aboutImages.teamLeadOne,
    socials: {
      facebook: "https://facebook.com/stephen",
      twitter: "https://twitter.com/stephen",
      linkedin: "https://linkedin.com/in/stephen",
      instagram: "https://instagram.com/stephen",
    },
  },
  {
    name: "David Quas",
    role: "Co-Owner, Chief Business Development Officer",
    image: aboutImages.teamLeadTwo,
    socials: {
      facebook: "https://facebook.com/stephen",
      twitter: "https://twitter.com/stephen",
      linkedin: "https://linkedin.com/in/stephen",
      instagram: "https://instagram.com/stephen",
    },
  },
];

const executiveMembers: TeamMember[] = [
  {
    name: "Christian Nartatez",
    role: "Graphic Designs Manager",
    image: aboutImages.teamMemberOne,
    socials: {
      facebook: "https://facebook.com/stephen",
      twitter: "https://twitter.com/stephen",
      linkedin: "https://linkedin.com/in/stephen",
      instagram: "https://instagram.com/stephen",
    },
  },
  {
    name: "Tracy Phillips",
    role: "Finance Manager",
    image: serviceSublimationThree,
    socials: {
      facebook: "https://facebook.com/stephen",
      twitter: "https://twitter.com/stephen",
      linkedin: "https://linkedin.com/in/stephen",
      instagram: "https://instagram.com/stephen",
    },
  },
  {
    name: "Soleman Uddin",
    role: "Creatives Manager",
    image: aboutImages.teamMemberThree,
    socials: {
      facebook: "https://facebook.com/stephen",
      twitter: "https://twitter.com/stephen",
      linkedin: "https://linkedin.com/in/stephen",
      instagram: "https://instagram.com/stephen",
    },
  },
];

// --- Animations ---
const fadeInUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.1, margin: "-50px" },
};

const fadeInLeft = {
  initial: { opacity: 0, x: -22 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.2 },
};

const fadeInRight = {
  initial: { opacity: 0, x: 22 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.5 },
  viewport: { once: true, amount: 0.2 },
};

// --- Helper Components ---

// 1. TeamMemberCard Component (Mobile Responsive + Lazy Load)
const TeamMemberCard = ({
  member,
  delay,
}: {
  member: TeamMember;
  delay: number;
}) => {
  const socialIcons = [
    { key: "facebook", icon: Facebook, url: member.socials?.facebook },
    { key: "twitter", icon: Twitter, url: member.socials?.twitter },
    { key: "linkedin", icon: Linkedin, url: member.socials?.linkedin },
    { key: "instagram", icon: Instagram, url: member.socials?.instagram },
  ];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col items-center text-center w-full"
    >
      <div className="w-full max-w-[260px] sm:max-w-[320px] overflow-hidden rounded-[2rem] bg-gray-200 shadow-md transition-transform duration-300 hover:scale-[1.02]">
        <img
          src={member.image}
          alt={member.name}
          className="aspect-square h-full w-full object-cover"
          loading="lazy"
          width="320"
          height="320"
        />
      </div>
      <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-[#111827]">
        {member.name}
      </h3>
      <p className="mt-1 text-sm text-[#4b5563] px-2">{member.role}</p>

      {/* Dynamic Social Icons */}
      <div className="mt-4 flex gap-3">
        {socialIcons.map((social) =>
          social.url ? (
            <a
              key={social.key}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-8 w-8 items-center justify-center rounded-full border border-[#08a045] text-[#08a045] transition-all hover:bg-[#08a045] hover:text-white"
              aria-label={social.key}
            >
              <social.icon size={16} strokeWidth={2} />
            </a>
          ) : null,
        )}
      </div>
    </motion.article>
  );
};

// 2. Main AboutUs Component
const AboutUs = () => {
  return (
    <CommonLayout>
      <div className="bg-[#f5f7f8] text-[#0f172a]">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden">
          {/* LCP Optimized Hero Image: Rendered as IMG tag for priority loading */}
          <img
            src={aboutImages.hero}
            alt="Hero Background"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            // @ts-ignore - fetchPriority attribute support in React
            fetchPriority="high"
            loading="eager"
          />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/55" />

          <div className="relative mx-auto flex min-h-[48vh] max-w-6xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="max-w-3xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-7xl"
            >
              Trusted by Distributors,
              <br />
              Powered by Passion
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="mt-4 text-lg text-white/85 sm:text-base md:text-lg"
            >
              Supplying high-performance custom apparel with speed, quality,{" "}
              <br className="hidden sm:block" /> and heart— since 2016.
            </motion.p>
            <motion.a
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              href="#quote"
              className="mt-6 inline-flex items-center rounded-full bg-primary px-7 py-2.5 text-sm font-semibold text-white hover:bg-primary/90"
            >
              Contact us
            </motion.a>
          </div>
        </section>

        {/* Our Story Section */}
        <section id="our-story" className="bg-white py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-start gap-8 md:gap-10 lg:grid-cols-[0.95fr_1.1fr]">
              <motion.div
                {...fadeInLeft}
                className="overflow-hidden p-1 sm:p-3"
              >
                <img
                  src={aboutImages.ourStory}
                  alt="Our Story"
                  className="h-full w-full rounded-2xl object-cover min-h-[250px] sm:h-[320px] lg:h-full"
                  loading="lazy"
                />
              </motion.div>

              <motion.div {...fadeInRight}>
                <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl">
                  Our Story
                </h2>
                <p className="mt-4 text-sm font-bold leading-7 text-[#374151] sm:text-[15px]">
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
                  that pain too. Repeatedly.
                </p>
              </motion.div>
            </div>

            <motion.div
              {...fadeInUp}
              className="mt-7 space-y-4 text-sm leading-7 text-[#4b5563] sm:mt-8 sm:text-[15px]"
            >
              <p>
                So one day, we asked the obvious question:{" "}
                <span className="font-bold">
                  Why don’t we just make the apparel ourselves?
                </span>
              </p>
              <p>
                It took time and a lot of work, but eventually we were creating
                custom apparel for our groups—accurately, on-time, and without
                the drama. Word traveled fast. Soon small restaurants, family
                businesses, and community groups were reaching out, all looking
                for what we had accidentally perfected: a genuinely stress-free,
                personable, “white glove” experience.
              </p>
              <p>
                As we grew, we streamlined our production processes, cut
                unnecessary overhead, and invested in technology. We thought
                outside the box for our decoration methods. The results? Higher
                quality, lower cost, faster turnaround—no guesswork, no
                surprises.
              </p>
              <p>
                But our favorite part? Blending art, design, and decoration
                techniques to help every project feel right—making
                lifestyle-grade apparel that people love wearing around town,
                proudly showing off their brand in the wild.
              </p>
              <p>
                What began as two kids in the Hudson Valley trying to fix a
                frustrating problem has grown into a business serving the globe
                through our distributor networks.
              </p>
              <p>
                We’re Those Guys who believe every dream deserves to be seen.
                And we’re here to make sure yours is.
              </p>
              <p>
                <span className="font-bold">
                  No surprises. No delays. Ever.
                </span>{" "}
                <br /> Just message or call us about your project{" "}
                <span className="font-bold">—we’ll handle the rest.</span>{" "}
                <br /> It’s that easy.
              </p>
              <p>
                <span className="font-bold"> — Steve & Dave</span> <br />
                Founders, Those Guys Print
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Mission Section */}
        <section
          id="our-mission"
          className="bg-[#f4ecf7] py-12 sm:py-16 md:py-20"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 md:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
            <motion.div {...fadeInLeft} className="space-y-8">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-[15px]">
                  Those Guys Print is driven by a mission to inspire. As a
                  leading manufacturer and marketer of high-performance team
                  sportswear, we serve teams, coaches, athletes, fans, and
                  corporate organizations. We provide a complete source for
                  performance and athletic apparel and uniforms, from head to
                  toe.
                </p>
              </div>
              <div>
                <h3 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl">
                  Our Vision
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#374151] sm:text-[15px]">
                  Empowering creativity through innovative apparel creation and
                  decorative solutions, Those Guys Print envisions a world where
                  every idea finds expression with precision and impact. We
                  strive to be a trusted partner in transforming visions into
                  tangible realities, fostering inspiration and excellence in
                  every garment we produce.
                </p>
              </div>
            </motion.div>

            <motion.div {...fadeInRight} className="overflow-hidden p-1 sm:p-3">
              <img
                src={aboutImages.missionVision}
                alt="Mission and vision visual"
                className="h-[260px] w-full rounded-3xl object-cover sm:h-[320px] lg:h-[340px]"
                loading="lazy"
              />
            </motion.div>
          </div>
        </section>

        {/* Our Values Section */}
        <section
          id="our-values"
          className="bg-[#e9f3e3] py-12 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center"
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

        {/* Capabilities Section */}
        <section
          id="capabilities"
          className="bg-[#f8fafc] py-12 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center"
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
                    className="flex min-h-[190px] flex-col items-center justify-center rounded-2xl border border-[#d7dbe2] bg-[#f8f9fb] px-5 py-8 text-center shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                  >
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#08a045] text-white">
                      <capability.icon size={24} strokeWidth={2.25} />
                    </span>
                    <h3 className="mt-5 font-sans text-xl font-semibold leading-[1.2] text-[#334e68] sm:text-md">
                      {capability.title}
                    </h3>
                    <p className="mt-3 font-sans text-base leading-[1.35] text-[#52606d] sm:text-base">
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
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Leaders / Trust Section */}
        <section id="leaders" className="bg-[#f3f5f8] py-12 sm:py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp} className="text-center">
              <h2 className="font-display text-3xl font-semibold text-[#111827] md:text-6xl text-center">
                Trusted by Industry Leaders
              </h2>
              <p className="mt-3 text-sm text-[#6b7280]">
                Join hundreds of satisfied distributors and organizations who
                trust us with their custom apparel needs
              </p>
            </motion.div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5">
              {trustPillars.map((pillar, index) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="rounded-lg border border-[#d5dae1] bg-white p-4 text-center"
                >
                  <pillar.icon className="mx-auto h-8 w-8 text-[#6b7280]" />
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
                        loading="lazy"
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

            {/* Stats Row - Responsive Card/Pill Shape */}
            <motion.div
              {...fadeInUp}
              className="mx-auto mt-8 flex w-full max-w-[300px] flex-col items-center justify-center gap-5 rounded-3xl bg-white p-6 shadow-[0_2px_15px_rgba(0,0,0,0.06)] sm:max-w-none sm:w-fit sm:flex-row sm:gap-0 sm:rounded-full sm:px-10 sm:py-5"
            >
              {/* Item 1: Clients */}
              <div className="flex items-center gap-3 sm:pr-8">
                <Users className="h-6 w-6 text-[#111827]" strokeWidth={2.5} />
                <p className="text-sm font-medium text-[#6b7280]">
                  <span className="mr-1 text-xl font-bold text-[#111827]">
                    1000+
                  </span>
                  Happy Clients
                </p>
              </div>

              {/* Dividers */}
              <div className="h-px w-full bg-gray-100 sm:hidden" />
              <div className="hidden h-6 w-px bg-gray-300 sm:block" />

              {/* Item 2: Experience */}
              <div className="flex items-center gap-3 sm:px-8">
                <Clock className="h-6 w-6 text-[#111827]" strokeWidth={2.5} />
                <p className="text-sm font-medium text-[#6b7280]">
                  <span className="mr-1 text-xl font-bold text-[#111827]">
                    10+
                  </span>
                  Years Experience
                </p>
              </div>

              {/* Dividers */}
              <div className="h-px w-full bg-gray-100 sm:hidden" />
              <div className="hidden h-6 w-px bg-gray-300 sm:block" />

              {/* Item 3: Global Reach */}
              <div className="flex items-center gap-3 sm:pl-8">
                <Globe2 className="h-6 w-6 text-[#111827]" strokeWidth={2.5} />
                <p className="text-sm font-medium text-[#6b7280]">
                  <span className="mr-1 text-xl font-bold text-[#111827]">
                    Global
                  </span>
                  Reach
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Quote / CTA Section */}
        <section id="quote" className="bg-[#1f1a1f] py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="font-display text-3xl font-semibold text-white md:text-6xl text-center"
            >
              Let&apos;s Talk Custom Apparel
            </motion.h2>
            <motion.p
              {...fadeInUp}
              className="mx-auto mt-3 max-w-2xl text-sm text-white/75"
            >
              Ready to bring your custom apparel vision to life? Our team is
              here to help you create high-quality, impactful products that your
              customers will love
            </motion.p>

            <motion.a
              {...fadeInUp}
              href="#"
              onClick={(event) => event.preventDefault()}
              className="mt-7 inline-flex items-center rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-[#111827] hover:bg-white/90"
            >
              Get in Touch
            </motion.a>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
            >
              <div className="flex -space-x-3">
                {[
                  clientPac,
                  clientCgs,
                  clientAccolades,
                  clientStolzmead,
                  clientMad,
                ].map((src, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white border-2 border-[hsl(220,20%,20%)] shadow-md"
                    style={{ zIndex: 5 - i }}
                  >
                    <img
                      src={src}
                      alt="Client logo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="hidden sm:block w-[1px] h-10 bg-white/20" />
              <div className="flex items-center gap-2">
                <div className="flex text-[#f59e0b]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm italic text-white/60">
                  Trusted by Distributors
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Executive Team Section */}
        <section
          id="executive-team"
          className="relative overflow-hidden bg-[#dcecf8] py-14 sm:py-16 md:py-20"
        >
          {/* Decorative lines */}
          <div className="pointer-events-none absolute inset-0 mx-auto max-w-5xl opacity-30">
            {/* <svg
              className="h-full w-full"
              viewBox="0 0 1000 800"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M250 350 C 250 450, 150 450, 150 550"
                stroke="#08a045"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M750 350 C 750 450, 500 450, 500 550"
                stroke="#08a045"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="M750 350 C 750 450, 850 450, 850 550"
                stroke="#08a045"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
            </svg> */}
          </div>

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              {...fadeInUp}
              className="font-display text-4xl font-bold text-black md:text-6xl text-center tracking-tight"
            >
              Executive Team
            </motion.h2>

            {/* Leaders Row */}
            <div className="mx-auto mt-12 grid max-w-3xl gap-x-12 gap-y-12 sm:grid-cols-2 lg:mt-16 justify-items-center">
              {executiveLeads.map((member, index) => (
                <TeamMemberCard
                  key={index}
                  member={member}
                  delay={index * 0.1}
                />
              ))}
            </div>

            {/* Members Row */}
            <div className="mx-auto mt-12 grid max-w-5xl gap-x-8 gap-y-12 sm:grid-cols-3 lg:mt-16 justify-items-center">
              {executiveMembers.map((member, index) => (
                <TeamMemberCard
                  key={index}
                  member={member}
                  delay={0.2 + index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default AboutUs;
