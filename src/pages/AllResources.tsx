import CommonLayout from "@/components/CommonLayout";
import { motion } from "framer-motion";

// ==========================================
// SIZING CHARTS DATA (JSON Array - 20 Items)
// ==========================================
const resourcesData = [
  { id: 1, title: "1/4 Zip", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=1/4+Zip", link: "#" },
  { id: 2, title: "Baseball", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Baseball", link: "#" },
  { id: 3, title: "Basketball", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Basketball", link: "#" },
  { id: 4, title: "Bomber Jackets", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Bomber+Jackets", link: "#" },
  { id: 5, title: "Compression Shirts", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Compression+Shirts", link: "#" },
  { id: 6, title: "Dryfit Tee Shirts", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Dryfit+Tee+Shirts", link: "#" },
  { id: 7, title: "Football Jerseys", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Football+Jerseys", link: "#" },
  { id: 8, title: "Football Pants", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Football+Pants", link: "#" },
  { id: 9, title: "Hoodies", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Hoodies", link: "#" },
  { id: 10, title: "Ice Hockey", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Ice+Hockey", link: "#" },
  { id: 11, title: "Letterman Jackets", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Letterman+Jackets", link: "#" },
  { id: 12, title: "Men's Lacrosse", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Men's+Lacrosse", link: "#" },
  { id: 13, title: "Men's Soccer", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Men's+Soccer", link: "#" },
  { id: 14, title: "Polo", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Polo", link: "#" },
  { id: 15, title: "Softball", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Softball", link: "#" },
  { id: 16, title: "Track", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Track", link: "#" },
  { id: 17, title: "Volleyball", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Volleyball", link: "#" },
  { id: 18, title: "Women's Lacrosse", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Women's+Lacrosse", link: "#" },
  { id: 19, title: "Women's Soccer", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Women's+Soccer", link: "#" },
  { id: 20, title: "Wrestling", image: "https://placehold.co/600x800/f8f9fa/a1a1aa?text=Wrestling", link: "#" },
];

// Placeholder for the top clothing rack background banner
const heroBg = "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2000&auto=format&fit=crop"; 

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
                <h3 className="text-center text-sm italic text-gray-600">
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