'use client';

import React from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PremiumButton } from '@/components/ui/PremiumButton';

interface BentoServiceItem {
  title: string;
  tag: string;
  description: string;
  href: string;
  image: string;
  gridClass: string;
}

const bentoServices: BentoServiceItem[] = [
  {
    title: 'Video Production',
    tag: 'Film & Commercial',
    description:
      'Commercial films, brand stories, and high-impact reels engineered to command attention.',
    href: '/services/video-production',
    image: '/bento/video-production.jpg',
    gridClass: 'lg:col-span-2 min-h-[260px] md:min-h-[310px]',
  },
  {
    title: 'Brand Identity',
    tag: 'Visual Systems',
    description:
      'Distinctive visual systems, typography, and brand guidelines built to stand apart.',
    href: '/services/brand-identity-design',
    image: '/bento/brand-identity.jpg',
    gridClass: 'lg:col-span-1 min-h-[260px] md:min-h-[310px]',
  },
  {
    title: 'Photography',
    tag: 'Editorial Studio',
    description:
      'Editorial, product, and campaign photography crafted with studio lighting and sharp art direction.',
    href: '/services/photography',
    image: '/bento/photography.jpg',
    gridClass: 'lg:col-span-1 lg:row-span-2 min-h-[320px] lg:min-h-full',
  },
  {
    title: 'AI Automation',
    tag: 'Intelligent Systems',
    description:
      'Custom AI workflows and smart systems that eliminate manual work and scale operations.',
    href: '/services/ai-automation',
    image: '/bento/ai-automation.jpg',
    gridClass: 'lg:col-span-1 min-h-[260px] md:min-h-[310px]',
  },
  {
    title: 'Website Development',
    tag: 'Web Engineering',
    description:
      'Fast, conversion-focused websites and custom web experiences built for modern brands.',
    href: '/services/web-development',
    image: '/bento/web-development.jpg',
    gridClass: 'lg:col-span-2 min-h-[260px] md:min-h-[310px]',
  },
  {
    title: 'UI/UX Design',
    tag: 'Product Design',
    description:
      'Intuitive digital interfaces and product experiences designed for clarity and engagement.',
    href: '/services/ui-ux-design',
    image: '/bento/ui-ux-design.jpg',
    gridClass: 'lg:col-span-2 min-h-[260px] md:min-h-[310px]',
  },
  {
    title: 'Performance Marketing',
    tag: 'Growth & Scale',
    description:
      'Data-backed paid acquisition, funnels, and creative testing built to scale ROI.',
    href: '/services/marketing',
    image: '/bento/performance-marketing.jpg',
    gridClass: 'lg:col-span-2 min-h-[260px] md:min-h-[310px]',
  },
];

export const InteractiveServices: React.FC = () => {
  return (
    <section className="relative w-full bg-black py-20 md:py-28 px-4 sm:px-6 md:px-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[#E6FF00] text-[10px] font-bold uppercase tracking-[0.35em] block mb-3">
            Our Capabilities
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-medium tracking-tight text-white">
            What We Craft for Modern Brands
          </h2>
        </motion.div>

        {/* 4-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {bentoServices.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={service.gridClass}
            >
              <Link
                href={service.href}
                className="group relative flex flex-col justify-between w-full h-full rounded-3xl overflow-hidden bg-[#08080a] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-[#E6FF00]/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-all duration-500 p-6 md:p-7"
              >
                {/* Background Image — vibrant and lively at rest, dims smoothly on hover */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                  <NextImage
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center opacity-100 group-hover:opacity-25 group-hover:scale-[1.06] transition-all duration-700 ease-out"
                  />
                  {/* Light top edge scrim for title contrast without dulling the photo */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/15 group-hover:from-black/80 group-hover:to-black/85 transition-all duration-500" />
                </div>

                {/* Architectural grid lines revealed on hover */}
                <div
                  className="pointer-events-none absolute inset-0 z-[1] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)',
                    backgroundSize: '42px 42px',
                  }}
                />

                {/* Top Row: Tag + Title & Arrow */}
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block text-[9px] font-bold uppercase tracking-[0.22em] text-white/50 group-hover:text-[#E6FF00]/80 transition-colors duration-300 mb-1.5">
                      {service.tag}
                    </span>
                    <h3 className="text-lg md:text-xl font-semibold tracking-tight text-white group-hover:text-[#E6FF00] transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <span className="w-9 h-9 rounded-full border border-white/15 bg-black/50 backdrop-blur-md flex items-center justify-center text-white/70 group-hover:border-[#E6FF00]/60 group-hover:bg-[#E6FF00] group-hover:text-black transition-all duration-300 shrink-0">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Row: Description revealed on hover */}
                <div className="relative z-10 mt-auto pt-14">
                  <p className="text-xs md:text-[13px] leading-relaxed text-white/80 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out max-w-md">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 md:mt-16 flex justify-center">
          <PremiumButton href="/services">Explore All Services</PremiumButton>
        </div>
      </div>
    </section>
  );
};

export default InteractiveServices;
