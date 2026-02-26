import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import zip from "@/assets/1-4-zip.webp";
import Baseball from "@/assets/Baseball.webp";
import Basketball_man from "@/assets/Basketball_man.webp";
import BomberJacket from "@/assets/Bomber-Jackets.webp";
import Compression from "@/assets/Compression-Shirts.webp";
import DryfitTee from "@/assets/Dryfit-Tee-Shirts.webp";
import Footballjerseys from "@/assets/Football-Jerseys.webp";
import FootballPants from "@/assets/Football-Pants.webp";
import Hoodies from "@/assets/Hoodies.webp";
import IceHockey from "@/assets/Ice-Hockey.webp";
import LettermanJackets from "@/assets/Letterman-Jackets-1-m.webp";
import MensLacrosse from "@/assets/Mens-Lacrosse.webp";
import MensSoccer from "@/assets/Mens-Soccer.webp";
import Polo from "@/assets/Polo.webp";
import Softball from "@/assets/Softball-1.webp";
import Track from "@/assets/Track.webp";
import Volleyball from "@/assets/Volleyball_image.webp";
import Womens from "@/assets/Womens-Lacrosse.webp";
import WomensSoccer from "@/assets/Womens-Soccer.webp";
import Wrestling from "@/assets/Wrestling.webp";
// ==========================================
// SIZING CHARTS DATA (JSON Array - 20 Items)
// ==========================================
const resourcesData = [
  {
    id: 1,
    title: "1/4 Zip",
    image: zip,
    link: "https://drive.google.com/uc?export=download&id=1F6rQ9Opayc7PIeU4UNinNdHmA1c6qjn3",
  },
  {
    id: 2,
    title: "Baseball",
    image: Baseball,
    link: "https://drive.google.com/uc?export=download&id=1XO6jDNagRfoBL57sV2y3NlBaS4hGJfvD",
  },
  {
    id: 3,
    title: "Basketball",
    image: Basketball_man,
    link: "https://drive.google.com/uc?export=download&id=1X83UtiXviLuINgnQ2STsjAxOcKRBDNjL",
  },
  {
    id: 4,
    title: "Bomber Jackets",
    image: BomberJacket,
    link: "https://drive.google.com/uc?export=download&id=1uPE_YwQO22ED6P-i_ONmfVsjMSv8T30o",
  },
  {
    id: 5,
    title: "Compression Shirts",
    image: Compression,
    link: "https://drive.google.com/uc?export=download&id=/1NNjRizA3A2uT86IUiUhYsxuquskfQN_c",
  },
  {
    id: 6,
    title: "Dryfit Tee Shirts",
    image: DryfitTee,
    link: "https://drive.google.com/uc?export=download&id=10vvcYyI2_dnTGyEwIuXU66oVLj5qeTiV",
  },
  {
    id: 7,
    title: "Football Jerseys",
    image: Footballjerseys,
    link: "https://drive.google.com/uc?export=download&id=/17rGBso80x3TGLkwkd-z7WhylOhlgkQJp",
  },
  {
    id: 8,
    title: "Football Pants",
    image: FootballPants,
    link: "https://drive.google.com/uc?export=download&id=1338CuZrBOu4phwDDl6Msjl0yfyObjGiu",
  },
  {
    id: 9,
    title: "Hoodies",
    image: Hoodies,
    link: "https://drive.google.com/uc?export=download&id=lH5RoBuknwETemXC0T762g31s",
  },
  {
    id: 10,
    title: "Ice Hockey",
    image: IceHockey,
    link: "https://drive.google.com/uc?export=download&id=/1OyGDT6yrK6AJ_gvYzXI3haDTyh3Ll5yv",
  },
  {
    id: 11,
    title: "Letterman Jackets",
    image: LettermanJackets,
    link: "https://drive.google.com/uc?export=download&id=1ylCdfYu7UAk9N8lGBObxeuX0zpZksMUP",
  },
  {
    id: 12,
    title: "Men's Lacrosse",
    image: MensLacrosse,
    link: "https://drive.google.com/uc?export=download&id=/1CFnr2NWVZ4JRt7EPnvVkv3y-KL3NuRGP",
  },
  {
    id: 13,
    title: "Men's Soccer",
    image: MensSoccer,
    link: "https://drive.google.com/uc?export=download&id=1B7UKApdxcAeChIGsfxmRqQVRHo4Fqn5sf",
  },
  {
    id: 14,
    title: "Polo",
    image: Polo,
    link: "https://drive.google.com/uc?export=download&id=1Z-AEzYOfxWd0RJGLKnqEtA72OXwy3U4C",
  },
  {
    id: 15,
    title: "Softball",
    image: Softball,
    link: "https://drive.google.com/uc?export=download&id=1kdB4BmhjDYcrtmoum6n_vRueXuyLT9ph",
  },
  {
    id: 16,
    title: "Track",
    image: Track,
    link: "https://drive.google.com/uc?export=download&id=1KbwWJvpOsoOxxxHlHaGYU1iRlgDrqkJ6",
  },
  {
    id: 17,
    title: "Volleyball",
    image: Volleyball,
    link: "https://drive.google.com/uc?export=download&id=1j0q7GBqkUEl1wBOG44p7MnpXfs4ZqSZR",
  },
  {
    id: 18,
    title: "Women's Lacrosse",
    image: Womens,
    link: "https://drive.google.com/uc?export=download&id=1QRnLPKcCZdA9E30FgpgBvIlxORQrYefz",
  },
  {
    id: 19,
    title: "Women's Soccer",
    image: WomensSoccer,
    link: "https://drive.usercontent.google.com/download?id=g02ydV9qaEiIzA2lghHzeidPs_E&export=download&authuser=0",
  },
  {
    id: 20,
    title: "Wrestling",
    image: Wrestling,
    link: "https://drive.google.com/uc?export=download&id=1SohxbwYzJd1wEQZ319n4Vp8490dM3xX5",
  },
];

// Placeholder for the top clothing rack background banner
const heroBg =
  "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2000&auto=format&fit=crop";

const AllResources = () => {
  return (
    <CommonLayout>
      <div className="min-h-screen bg-white pb-24">
        {/* === HERO SECTION === */}
        <section className="relative flex h-[250px] md:h-[300px] w-full items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-black/70" /> {/* Dark Overlay */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 font-display text-4xl font-black uppercase tracking-widest text-white sm:text-5xl md:text-6xl"
          >
            {/* Kept header text exactly as seen in your image */}
            Sizing Charts
          </motion.h1>
        </section>

        {/* === GRID SECTION === */}
        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resourcesData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
                // Outer Card: Has transparent border normally, turns green on hover
                className="group relative flex flex-col items-center border-[3px] border-transparent p-4 transition-colors duration-300 hover:border-[#00B050]"
              >
                {/* Inner Border Box (Contains the Image) */}
                <div className="mb-4 flex w-full items-center justify-center border border-gray-300 bg-white p-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-auto w-full max-w-[280px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Italic Title */}
                <h3 className="text-center text-md md:text-4xl font-bold text-gray-600">
                  {item.title}
                </h3>

                {/* Hover Download Button Wrapper */}
                {/* Reserves space but stays invisible until the card is hovered */}
                <div className="mt-4 w-full">
                  <a
                    href={item.link}
                    download
                    className="flex w-full items-center justify-center rounded-full bg-[#00B050] py-2.5 text-sm font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 shadow-sm"
                  >
                    Download
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </CommonLayout>
  );
};

export default AllResources;
