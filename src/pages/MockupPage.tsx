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
import Spandex from "@/assets/cycle.webp";
import Cycling from "@/assets/long-slee.webp";
import Fisher from "@/assets/fisher-shirt.webp";
import mockup from "@/assets/mockup-design.webp";
import kc from "@/assets/kc.webp";
import LacrosseImaage from "@/assets/proof_design.webp";
import Cheerleading from "@/assets/Cheerleading.webp";
import Wrestling from "@/assets/Wrestling-Singlets.webp";
import Tracksuit from "@/assets/Tracksuit.webp";
import vneck from "@/assets/v-neck.webp";
import mockUpTshirt from "@/assets/tee-shirt-mm.webp";
import tankUp from "@/assets/tank.webp";
import longSleeve from "@/assets/Long-Sleeve-Tee-Shirts.webp";
import submitHoddie from "@/assets/hoddie.webp";
import zipPolo from "@/assets/zip-polo.webp";
import varcityJakcet from "@/assets/varsity-jacket.webp";
import ameFootbal from "@/assets/footbal.webp";
import poolsImage from "@/assets/pools.webp";
import fisherShirt from "@/assets/fisher-shirt.webp";
import VolleyballImage from "@/assets/Volleyball.webp";
import MANbaseball from "@/assets/MANbaseball.webp";
import Mpants from "@/assets/Mpants.webp";
import BaseBallSoftBallPantsAsi from "@/assets/BaseBallSoftBallPantsAsi.pdf";

// ==========================================
// 32 PCS MOCKUP DATA (JSON Array)
// ==========================================
const templatesData = [
  { id: 1, title: "Baseball/Softball Full Button", image: Baseball, link: "https://drive.google.com/uc?export=download&id=1gnrjP5ZYqetQlYv2AoaZ8EryVK1n7NzC" },
  { id: 2, title: "Mockup Short Design Uniform", image: Volleyball, link: "https://drive.google.com/uc?export=download&id=1cN9a_Vnyt4dAeWx1dK6qyfkDtM7S7rIt" },
  { id: 3, title: "Hockey Uniform Jersey", image: Hockey, link: "https://drive.google.com/uc?export=download&id=1y2GJfsaUI0xNPPFPmAHayJkrHQSadP6A" },
  { id: 4, title: "Girl's Lacrosse Uniform", image: Lacrosse, link: "https://drive.google.com/uc?export=download&id=1-myhQ9sw9O-BP4WqbnsH8zg4i4JY-Dnc" },
  { id: 5, title: "Girl's Lacrosse Skirt", image: LacrosseShort, link: "https://drive.google.com/uc?export=download&id=1egtEikh61L53NHPK2yfMmQnDET2vYW_k" },
  { id: 6, title: "Compression Shirt & Shorts", image: short_slive, link: "https://drive.google.com/uc?export=download&id=1wlzigu-0zbcxgrren-r3_yx8novupmum" },
  // { id: 7, title: "Mockup Design Uniform", image: SoccerJersey, link: "https://drive.google.com/uc?export=download&id=12Mz05cvvvQI2r-svpVpPm7bJtjQaUgsj" },
  { id: 8, title: "Bomber Jacket Mockup", image: Bomber, link: "https://drive.google.com/uc?export=download&id=1TQ4thDqArrx0_txO90Ra3f9UMfyCU9yc" },
  { id: 9, title: "Dufflebag Template", image: Dufflebag, link: "https://drive.google.com/uc?export=download&id=1tdWEhCYEptUrpxecn01dIxCj__rgfidV" },
  { id: 10, title: "Sublimated Basketball", image: Sublimated, link: "https://drive.google.com/uc?export=download&id=1JhbsUPWqlDRUD_xwlDB16Q3yUGHYKS2E" },
  { id: 11, title: "Sleeveless Baseball Jersey", image: MANbaseball, link: "https://drive.google.com/uc?export=download&id=1LcKXKKldVFllkK9BvkiWOjWdDDQau9ii" },
  { id: 12, title: "Baseball/Softball Pants", image: Mpants, link: BaseBallSoftBallPantsAsi },
  { id: 13, title: "Cycling Jersey", image: Spandex, link: "https://drive.google.com/uc?export=download&id=18702345678901234567890123456789" },
  { id: 14, title: "Full Sleeve Cycling Jersey", image: Cycling, link: "https://drive.google.com/uc?export=download&id=1nIswfcdeEojNA2dVVizwxkCV5HmPy8B4" },
  { id: 15, title: "Fisher Shirt", image: Fisher, link: "https://drive.google.com/uc?export=download&id=1bdJTw24S6CzAEvjvuXYovJPJ0IcVvAnY" },
  { id: 16, title: "Mockup Design Uniform", image: mockup, link: "https://drive.google.com/uc?export=download&id=1bdJTw24S6CzAEvjvuXYovJPJ0IcVvAnY" },
  // { id: 17, title: "Mockup Short Design", image: kc, link: "https://drive.google.com/uc?export=download&id=1cN9a_Vnyt4dAeWx1dK6qyfkDtM7S7rIt" },
  { id: 18, title: "Lacrosse Uniform Design", image: LacrosseImaage, link: "https://drive.usercontent.google.com/download?id=1OIbNk83SxZjLY0m_GkQCH33ned81Yx5&export=download&authuser=0" },
  { id: 19, title: "Cheerleader Uniform", image: Cheerleading, link: "https://drive.google.com/uc?export=download&id=1wAxdKWVyEG0b-GykLiTZj6ewyCUcxEG-/" },
  { id: 20, title: "Wrestling Singlets", image: Wrestling, link: "https://drive.google.com/uc?export=download&id=1chXAcY-2mbS2_5kVB1k_kxhUW_A_JLUd" },
  { id: 21, title: "Tracksuit", image: Tracksuit, link: "https://drive.google.com/uc?export=download&id=1Pja-thGamk7vOZWq_IJqMxK5H7xByee6" },
  { id: 22, title: "Baseball/Softball Pullover", image: vneck, link: "https://drive.google.com/uc?export=download&id=1oYZTm46kY4IjBEMTWaAAG-inpxdz16jg" },
  { id: 23, title: "Sublimated T-shirt Mockup", image: mockUpTshirt, link: "https://drive.google.com/uc?export=download&id=12LP0yw6-_C2LNNXg25KW9HHvbMnXMlC0" },
  { id: 24, title: "Tanktop Mockup", image: tankUp, link: "https://drive.google.com/uc?export=download&id=1Pja-thGamk7vOZWq_IJqMxK5H7xByee6" },
  { id: 25, title: "Sublimated Long Sleeve T-shirt", image: longSleeve, link: "https://drive.google.com/uc?export=download&id=17890123456789012345678901234567" },
  { id: 26, title: "Sublimated Hoodie", image: submitHoddie, link: "https://drive.google.com/uc?export=download&id=1YiuRWC9NIjzDIW7kuBWoNJ8B-KccgomE" },
  { id: 27, title: "Zipped T-shirt Uniform", image: zipPolo, link: "https://drive.google.com/uc?export=download&id=1ooBWy3NPVN7ldtVapNNfjrbUufhBtAg4" },
  { id: 28, title: "Varsity Jacket Uniform", image: varcityJakcet, link: "https://drive.google.com/uc?export=download&id=1UxDh-CItN82FeJNWOIiDU4qlyDJyQkB_" },
  { id: 29, title: "American Football", image: ameFootbal, link: "https://drive.google.com/uc?export=download&id=1P4x8eKEFC-Mjw4cENzX-wYyeZ0E9VDxA" },
  { id: 30, title: "Polo Uniform Mockup", image: poolsImage, link: "https://drive.google.com/uc?export=download&id=1v8i7x34w9USIitFcy_VJfihBGnw_Tfqw" },
  // { id: 31, title: "Fisher Shirt", image: fisherShirt, link: "https://drive.google.com/uc?export=download&id=1RO4hPIYCMZEMYxSdCbRK2KuUNe7rh3jx" },
  { id: 32, title: "Volleyball Uniform Mockup", image: VolleyballImage, link: "https://drive.google.com/uc?export=download&id=1rpHL9UpuiBjv_pIjcIShnYXxucR9pLy2" },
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