import AmericanFootball from "@/assets/AmericanFootball-Cat-01-1.webp";
import AthleticShorts from "@/assets/Athletic-Shorts-2.webp";
import BaseBall from "@/assets/BaseBall-Cat-01.webp";
import BasketBall from "@/assets/BasketBall-Cat-01.webp";
import BomberBG from "@/assets/Bomber-Jacket-1.webp";
import Bomber from "@/assets/Bomber-Jacket.webp";
import F1Jacket from "@/assets/F1-Jack-2026.webp";
import Leggings from "@/assets/Group-1321314789.webp";
import Hockey from "@/assets/Hockey-Cat-01-1.webp";
import Letterman from "@/assets/Letterman-Jackets-scaled.webp";
import LettermanJacket from "@/assets/Letterman-Jersey-scaled.webp";
import PufferJacket from "@/assets/Puffer-jack-2026.webp";
import Soccer from "@/assets/Soccer-Cat-01.webp";
import SoftshellJacket from "@/assets/Softshell-Protfolio-2026.webp";
import Tshirt from "@/assets/Tshirt-Cat-01.webp";
import Hoodies from "@/assets/Up01-Hoodie.webp";
import Lacrosse from "@/assets/Up01-Lacrosse.webp";
import Polos from "@/assets/Up01-Polos.webp";
import WorkWears from "@/assets/Work-Wears.webp";

// 1. Update the Type Definition
export type CatalogProduct = {
  slug: string;
  name: string;
  cardLabel: string;
  image: string;
  heroImage: string;
  detailImage: string;
  intro: string;
  materials: string[];
  sizing: string[];
  // New fields
  heroTitle: string;
  heroSubtitle: string;
};

const baseSizing = ["Adult (XS-5XL)", "Youth (YS-YXL)", "Women's Fit"];
const womenSizing = ["Adult (XS-5XL)", "Youth (YS-YXL)"];

// 2. Add the data to every product
export const catalogProducts: CatalogProduct[] = [
  {
    slug: "lettermanjacket",
    name: "High Quality Letterman Jackets",
    cardLabel: "LETTERMAN",
    image: LettermanJacket,
    heroImage: Letterman,
    detailImage: LettermanJacket,
    intro:
      "Bring back the tradition with a premium letterman jacket made from high-quality wool, leather, or satin materials.",
    materials: [
      "Heavy wool body",
      "Genuine or PU leather sleeves",
      "Quilted lining",
      "Rib-knit cuffs",
      "Tackle-Twill",
      "Custom embroidery",
      "Patches work",
      "Chenille logos",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Letterman Jackets Built for Legacy",
    heroSubtitle:
      "Classic varsity jackets personalized with your team or school identity — made to celebrate every achievement in style.",
  },
  {
    slug: "bomberjacket",
    name: "High-Performance Bomber Jackets",
    cardLabel: "BOMBER",
    image: Bomber,
    heroImage: BomberBG,
    detailImage: Bomber,
    intro:
      "A modern classic that combines comfort, versatility, and branding impact — perfect for casual uniforms or off-field apparel.",
    materials: [
      "Satin or nylon shell",
      "Ribbed cuffs and waistband",
      "YKK zipper",
      "Optional lining and embroidery",
    ],
    sizing: womenSizing,
    heroTitle: "Custom Bomber Jackets for Teams, Staff, and Events:",
    heroSubtitle:
      "Lightweight, stylish bombers personalized with your logo — perfect for professional teams, schools, or corporate crews.",
  },
  {
    slug: "f1jacket",
    name: "Performance F1 Jackets",
    cardLabel: "F1 JACKET",
    image: F1Jacket,
    heroImage: F1Jacket,
    detailImage: F1Jacket,
    intro:
      "Built for motorsport-inspired styling with precision paneling, technical fabrics, and branding flexibility.",
    materials: [
      "Performance polyester shell",
      "Strategic contrast panels",
      "Moisture-managing interior",
      "Durable seam construction",
      "Sublimation and embroidery ready",
    ],
    sizing: baseSizing,
    heroTitle: "Custom F1 Jackets for Teams That Win in Style",
    heroSubtitle:
      "Premium F1 jacket customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "softshelljacket",
    name: "Weatherproof Softshell Jackets",
    cardLabel: "SOFTSHELL",
    image: SoftshellJacket,
    heroImage: SoftshellJacket,
    detailImage: SoftshellJacket,
    intro:
      "Softshell outerwear designed for all-weather use, combining comfort, stretch, and lightweight protection.",
    materials: [
      "Water-resistant shell fabric",
      "Windproof layering",
      "Micro-fleece inner backing",
      "Breathable membrane",
      "Custom zipper and pull options",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Softshell Jackets for Teams That Win in Style",
    heroSubtitle:
      "Premium softshell customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "pufferjacket",
    name: "Insulated Puffer Jackets",
    cardLabel: "PUFFER",
    image: PufferJacket,
    heroImage: PufferJacket,
    detailImage: PufferJacket,
    intro:
      "Premium puffer jackets built for warmth, comfort, and standout branding in cold-weather collections.",
    materials: [
      "Lightweight insulation fill",
      "Quilted panel construction",
      "Water-repellent outer shell",
      "Secure zip pockets",
      "Custom branding placements",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Puffer Jackets for Teams That Win in Style",
    heroSubtitle:
      "Premium puffer customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "baseballuniform",
    name: "Professional Baseball Uniforms",
    cardLabel: "BASEBALL",
    image: BaseBall,
    heroImage: BaseBall,
    detailImage: BaseBall,
    intro:
      "Professional baseball jerseys and uniforms engineered for comfort, mobility, and game-day durability.",
    materials: [
      "Breathable performance fabric",
      "Moisture-wicking finish",
      "Reinforced seams",
      "Sublimation and tackle twill options",
      "Number and name customization",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Baseball Uniforms for Teams That Win in Style",
    heroSubtitle:
      "Premium baseball customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "basketballuniform",
    name: "Custom Basketball Kits",
    cardLabel: "BASKETBALL",
    image: BasketBall,
    heroImage: BasketBall,
    detailImage: BasketBall,
    intro:
      "Lightweight basketball jerseys and shorts with custom colorways, branding, and player personalization.",
    materials: [
      "Quick-dry mesh fabric",
      "Athletic fit pattern",
      "Lightweight stretch trims",
      "Color-fast sublimation",
      "Custom logo placements",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Basketball Kits for Teams That Win in Style",
    heroSubtitle:
      "Premium basketball customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "socceruniform",
    name: "Elite Soccer Uniforms",
    cardLabel: "SOCCER",
    image: Soccer,
    heroImage: Soccer,
    detailImage: Soccer,
    intro:
      "Complete soccer kits tailored for clubs and academies with breathable materials and sharp team identity.",
    materials: [
      "Advanced moisture control fabric",
      "Ventilated side panels",
      "Durable collar and cuff finishing",
      "Fade-resistant color technology",
      "Custom crest and sponsor integration",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Soccer Uniforms for Teams That Win in Style",
    heroSubtitle:
      "Premium soccer customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "footballuniform",
    name: "Custom Football Jerseys",
    cardLabel: "FOOTBALL",
    image: AmericanFootball,
    heroImage: AmericanFootball,
    detailImage: AmericanFootball,
    intro:
      "Built for impact and movement, our football uniforms combine durability with eye-catching design execution.",
    materials: [
      "Heavy-duty game fabric",
      "Flexible stretch zones",
      "Reinforced shoulder and sleeve seams",
      "Long-lasting print technology",
      "Custom player personalization",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Football Jerseys for Teams That Win in Style",
    heroSubtitle:
      "Premium football customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "hockeyuniform",
    name: "Professional Hockey Jerseys",
    cardLabel: "HOCKEY",
    image: Hockey,
    heroImage: AmericanFootball,
    detailImage: Hockey,
    intro:
      "Hockey jerseys engineered for durability and comfort, ideal for competitive teams and club programs.",
    materials: [
      "High-strength knit fabric",
      "Breathable underarm mesh",
      "Reinforced collar stitching",
      "Tackle twill compatibility",
      "Custom team and sponsor logos",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Hockey Jerseys for Teams That Win in Style",
    heroSubtitle:
      "Premium hockey customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "workwear",
    name: "Branded Workwear Solutions",
    cardLabel: "WORKWEARS",
    image: WorkWears,
    heroImage: WorkWears,
    detailImage: WorkWears,
    intro:
      "Functional branded workwear created for teams needing consistent identity, comfort, and durability on the job.",
    materials: [
      "Durable industrial-grade fabric",
      "Stain-resistant options",
      "Comfort fit for daily wear",
      "Embroidery and patch branding",
      "Uniform program consistency",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Workwear for Teams That Win in Style",
    heroSubtitle:
      "Premium workwear customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "leggings",
    name: "Performance Leggings",
    cardLabel: "LEGGINGS",
    image: Leggings,
    heroImage: Leggings,
    detailImage: Leggings,
    intro:
      "Athletic leggings designed for movement and comfort, with full customization for lifestyle and teamwear collections.",
    materials: [
      "Four-way stretch fabric",
      "Sweat-wicking technology",
      "Flatlock seam construction",
      "Compression-support fit",
      "All-over print customization",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Leggings for Teams That Win in Style",
    heroSubtitle:
      "Premium leggings customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "lacrosseuniform",
    name: "Custom Lacrosse Uniforms",
    cardLabel: "LACROSSE",
    image: Lacrosse,
    heroImage: Lacrosse,
    detailImage: Lacrosse,
    intro:
      "Lacrosse uniforms built for mobility and durability with complete design control for schools and club programs.",
    materials: [
      "Breathable sport mesh",
      "Lightweight game-ready construction",
      "Moisture-control performance finish",
      "High-resolution sublimation",
      "Number and logo personalization",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Lacrosse Uniforms for Teams That Win in Style",
    heroSubtitle:
      "Premium lacrosse customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "poloshirts",
    name: "Custom Polo Shirts",
    cardLabel: "POLOS",
    image: Polos,
    heroImage: Polos,
    detailImage: Polos,
    intro:
      "Premium polos for teams, events, and corporate programs with polished fits and custom branding details.",
    materials: [
      "Soft performance knit",
      "Breathable collar construction",
      "Wrinkle-resistant finish",
      "Embroidery-ready chest panels",
      "Custom trim and button options",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Polo Shirts for Teams That Win in Style",
    heroSubtitle:
      "Premium polo customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "athleticshorts",
    name: "Athletic Training Shorts",
    cardLabel: "ATHLETIC",
    image: AthleticShorts,
    heroImage: AmericanFootball,
    detailImage: AthleticShorts,
    intro:
      "Versatile training shorts designed for sport and lifestyle collections, with comfort-focused patterns and custom looks.",
    materials: [
      "Lightweight performance shell",
      "Breathable mesh side zones",
      "Elastic waistband options",
      "Quick-dry treatment",
      "Custom print and colorways",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Athletic Shorts for Teams That Win in Style",
    heroSubtitle:
      "Premium athletic customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "hoodies",
    name: "Premium Custom Hoodies",
    cardLabel: "HOODIEMASTER",
    image: Hoodies,
    heroImage: AmericanFootball,
    detailImage: Hoodies,
    intro:
      "Heavyweight and midweight hoodie options made for branded merch, teamwear, and retail-ready collections.",
    materials: [
      "Cotton-poly fleece blends",
      "Brushed interior for comfort",
      "Rib hem and cuff finishing",
      "Screen print and embroidery ready",
      "Custom labels and packaging",
    ],
    sizing: baseSizing,
    heroTitle: "Custom Hoodies for Teams That Win in Style",
    heroSubtitle:
      "Premium hoodie customization built for performance, consistency, and standout team identity.",
  },
  {
    slug: "tshirts",
    name: "Custom T-Shirt Programs",
    cardLabel: "TSHIRT",
    image: Tshirt,
    heroImage: AmericanFootball,
    detailImage: Tshirt,
    intro:
      "Reliable t-shirt production for promotions, teams, and brand launches with consistent quality and fit.",
    materials: [
      "Multiple cotton and blend options",
      "Soft-touch finishing",
      "Reinforced neckline construction",
      "High-quality print compatibility",
      "Bulk production consistency",
    ],
    sizing: baseSizing,
    heroTitle: "Custom T-Shirts for Teams That Win in Style",
    heroSubtitle:
      "Premium t-shirt customization built for performance, consistency, and standout team identity.",
  },
];

export const findCatalogProduct = (slug?: string) =>
  catalogProducts.find((product) => product.slug === slug);
