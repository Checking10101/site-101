import React from 'react';
import { motion } from 'framer-motion';

const BrandCarousel: React.FC = () => {
  const brands = [
  'Displate',
  'Raycon',
  'Skillshare',
  'Gaijin Entertainment',
  'NordVPN',
  'Squarespace',
  'Casetify',
  'Manscaped',
  'HelloFresh',
  'Blue Apron',
  'BetterHelp',
  'Grammarly',
  'Duolingo',
  'Canva',
  'Notion',
  'Audible',
  'Shopify',
  'Fiverr',
  'Epidemic Sound',
  'Morning Brew'
];

  // Duplicate brands for seamless infinite scroll
  const duplicatedBrands = [...brands, ...brands];

  return (
    <div className="overflow-hidden bg-black py-16">
      <div className="relative">
        <motion.div
          className="flex space-x-16 whitespace-nowrap"
          animate={{
            x: [0, -100 * brands.length + '%']
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 120,
              ease: "linear",
            },
          }}
        >
          {duplicatedBrands.map((brand, index) => (
            <div
              key={`${brand}-${index}`}
              className="flex-shrink-0 text-3xl font-bold text-red-500/60 hover:text-red-500 transition-colors duration-300 cursor-pointer"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default BrandCarousel;