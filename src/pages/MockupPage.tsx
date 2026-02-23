import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";
import Baseball from "@/assets/1.webp";
import Volleyball from "@/assets/2.webp";
import Hockey from "@/assets/24.webp";
import Lacrosse from "@/assets/girls-laracost.webp";
import LacrosseShort from "@/assets/uniform.webp";
import short_slive from "@/assets/short_slive.webp";
import SoccerJersey from "@/assets/mockup-design.webp";
import Bomber from "@/assets/bomber-design.webp";
import Dufflebag from "@/assets/rem.webp";
import Sublimated from "@/assets/team.webp";

// ==========================================
// 32 PCS MOCKUP DATA (JSON Array)
// ==========================================
const templatesData = [
  { id: 1, title: "Baseball/Softball Full Button", image: Baseball, link: "https://drive.google.com/uc?export=download&id=1gnrjP5ZYqetQlYv2AoaZ8EryVK1n7NzC" },
  { id: 2, title: "Mockup Short Design Uniform", image: Volleyball, link: "https://drive.google.com/uc?export=download&id=1cN9a_Vnyt4dAeWx1dK6qyfkDtM7S7rIt" },
  { id: 3, title: "Hockey Uniform Jersey", image: Hockey, link: "https://drive.google.com/uc?export=download&id=1y2GJfsaUI0xNPPFPmAHayJkrHQSadP6A" },
  { id: 4, title: "Girl's Lacrosse Uniform", image: Lacrosse, link: "https://drive.google.com/uc?export=download&id=1-myhQ9sw9O-BP4WqbnsH8zg4i4JY-Dnc" },
  { id: 5, title: "Girl's Lacrosse Shorts", image: LacrosseShort, link: "https://drive.google.com/uc?export=download&id=1egtEikh61L53NHPK2yfMmQnDET2vYW_k" },
  { id: 6, title: "Short Sleeve Shirt & Shorts", image: short_slive, link: "https://drive.google.com/uc?export=download&id=1wlzigu-0zbcxgrren-r3_yx8novupmum" },
  { id: 7, title: "Basketball Reversible Jersey", image: SoccerJersey, link: "https://drive.google.com/uc?export=download&id=12Mz05cvvvQI2r-svpVpPm7bJtjQaUgsj" },
  { id: 8, title: "Bomber Jacket Mockup", image: Bomber, link: "https://drive.google.com/uc?export=download&id=1TQ4thDqArrx0_txO90Ra3f9UMfyCU9yc" },
  { id: 9, title: "Dufflebag Template", image: Dufflebag, link: "https://drive.google.com/uc?export=download&id=1tdWEhCYEptUrpxecn01dIxCj__rgfidV" },
  { id: 10, title: "Sublimated Basketball", image: Sublimated, link: "https://drive.google.com/uc?export=download&id=1JhbsUPWqlDRUD_xwlDB16Q3yUGHYKS2E" },
  { id: 11, title: "Mockup Short Design Uniform", image: Volleyball, link: "https://drive.google.com/uc?export=download&id=1cN9a_Vnyt4dAeWx1dK6qyfkDtM7S7rIt" },
  { id: 12, title: "Volleyball Spandex", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Volleyball+Spandex", link: "#" },
  { id: 13, title: "Fastpitch Softball Jersey", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Fastpitch+Jersey", link: "#" },
  { id: 14, title: "Fastpitch Pants", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Fastpitch+Pants", link: "#" },
  { id: 15, title: "Track & Field Singlet", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Track+Singlet", link: "#" },
  { id: 16, title: "Track Shorts", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Track+Shorts", link: "#" },
  { id: 17, title: "Football Jersey", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Football+Jersey", link: "#" },
  { id: 18, title: "Football Pants", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Football+Pants", link: "#" },
  { id: 19, title: "Rugby Jersey", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Rugby+Jersey", link: "#" },
  { id: 20, title: "Rugby Shorts", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Rugby+Shorts", link: "#" },
  { id: 21, title: "E-Sports Gaming Jersey", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=E-Sports+Jersey", link: "#" },
  { id: 22, title: "Classic Polo Shirt", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Polo+Shirt", link: "#" },
  { id: 23, title: "Quarter Zip Pullover", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Quarter+Zip", link: "#" },
  { id: 24, title: "Full Zip Warmup Jacket", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Warmup+Jacket", link: "#" },
  { id: 25, title: "Pullover Hoodie", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Pullover+Hoodie", link: "#" },
  { id: 26, title: "Zip-Up Hoodie", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Zip-Up+Hoodie", link: "#" },
  { id: 27, title: "Athletic Sweatpants", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Sweatpants", link: "#" },
  { id: 28, title: "Performance Joggers", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Joggers", link: "#" },
  { id: 29, title: "Compression Long Sleeve", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Compression+Top", link: "#" },
  { id: 30, title: "Compression Tights", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Compression+Tights", link: "#" },
  { id: 31, title: "Sideline Coaching Jacket", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Coaching+Jacket", link: "#" },
  { id: 32, title: "Team Beanie & Cap", image: "https://placehold.co/600x600/f8f9fa/a1a1aa?text=Beanie+%26+Cap", link: "#" },
];

const heroBg = "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2000&auto=format&fit=crop"; 

const DesignTemplates = () => {
  return (
    <CommonLayout>
      <div className="min-h-screen bg-white pb-24">
        
        {/* === HERO SECTION === */}
        <section className="relative flex h-[250px] md:h-[300px] w-full items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroBg})` }}
          />
          <div className="absolute inset-0 bg-black/60" /> {/* Dark Overlay */}
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 font-display text-4xl font-black uppercase tracking-widest text-white sm:text-5xl md:text-6xl"
          >
            Design Templates
          </motion.h1>
        </section>

        {/* === GRID SECTION === */}
        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            {templatesData.map((template, index) => (
              <motion.div
                key={template.id}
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
                    src={template.image}
                    alt={template.title}
                    className="h-auto w-full max-w-[280px] object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Italic Title */}
                <h3 className="text-center text-md text-black">
                  {template.title}
                </h3>

                {/* Hover Download Button Wrapper */}
                {/* Reserves space but stays invisible until the card is hovered */}
                <div className="mt-4 w-full">
                  <a
                    href={template.link}
                    download
                    className="flex w-full items-center justify-center rounded-full bg-[#00B050] py-2.5 text-sm font-bold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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

export default DesignTemplates;