'use client';

import React from 'react';
import { PerspectiveMarquee } from '@/components/ui/perspective-marquee';

const configMap: Record<number, { scale: number }> = {
  1: { scale: 1.2 },
  2: { scale: 1.3 },   // Mauli Trucking
  3: { scale: 1.0 },
  4: { scale: 1.4 },   // Nourishing Farms
  5: { scale: 1.0 },
  6: { scale: 1.5 },   // Nexus
  7: { scale: 1.2 },
  8: { scale: 1.3 },   // Heera Panna
  9: { scale: 1.0 },
  10: { scale: 1.2 },
  11: { scale: 1.2 },
  12: { scale: 1.2 },
  13: { scale: 1.6 },  // Eagle Book
  14: { scale: 1.0 },
  15: { scale: 1.3 },  // Brixton
  17: { scale: 1.2 },
  20: { scale: 1.1 },
  21: { scale: 1.0 },
};

const validBrandIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 20, 21];

const allBrands = validBrandIds.map(id => {
  const conf = configMap[id] || { scale: 1.0 };
  return {
    src: `/clientlogos/${id}.png`,
    alt: `Brand ${id}`,
    scale: conf.scale,
  };
});

export const TrustedBrands: React.FC = () => {
  return (
    <section className="pt-14 md:pt-20 pb-8 relative z-10 bg-black px-4 md:px-10">
      <div className="max-w-5xl mx-auto text-center mb-8">
        <h2 className="text-xl sm:text-2xl md:text-[28px] font-medium tracking-tight text-white">
          Trusted by Global Leaders
        </h2>
      </div>

      <div className="max-w-5xl mx-auto rounded-full border border-white/10 bg-[#0b0b0e] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
        <PerspectiveMarquee
          images={allBrands}
          logoHeight={38}
          logoMaxWidth={120}
          gap={0}
          fadeColor="#0b0b0e"
          background="transparent"
          duration={24}
        />
      </div>
    </section>
  );
};
          duration={25}
          className="flex items-center"
        />
      </div>
    </section>
  );
};

export default TrustedBrands;
