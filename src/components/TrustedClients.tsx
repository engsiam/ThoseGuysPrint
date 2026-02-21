import { motion } from "framer-motion";
import { Star } from "lucide-react";

// --- Assets Imports (আপনার পাথ অনুযায়ী) ---
import clientAccolades from "@/assets/client-accolades.png";
import clientCgs from "@/assets/client-cgs.png";
import clientMad from "@/assets/client-mad.png";
import clientPac from "@/assets/client-pac.png";
import clientStolzmead from "@/assets/client-stolzmead.png";

const TrustedClients = () => {
  // ক্লায়েন্ট লোগোর লিস্ট
  const clientLogos = [
    clientPac,
    clientCgs,
    clientAccolades,
    clientStolzmead,
    clientMad,
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mt-8 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
    >
      {/* 1. Client Logos Stack */}
      <div className="flex -space-x-3">
        {clientLogos.map((src, i) => (
          <div
            key={i}
            className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white border-2 border-[hsl(220,20%,20%)] shadow-md"
            style={{ zIndex: 5 - i }}
          >
            <img
              src={src}
              alt="Client logo"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* 2. Divider (Hidden on Mobile) */}
      <div className="hidden sm:block w-[1px] h-10 bg-white" />

      {/* 3. Rating & Text */}
      <div className="flex gap-2 flex-col md:items-start items-center">
        <div className="flex text-[#f59e0b] md:text-left text-center">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="currentColor" />
          ))}
        </div>
        <span className="text-xs sm:text-sm italic text-white">
          Trusted by Distributors
        </span>
      </div>
    </motion.div>
  );
};

export default TrustedClients;
