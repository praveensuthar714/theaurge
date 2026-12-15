'use client';

import React from 'react';
import Link from 'next/link';
import NextImage from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PremiumButton } from '@/components/ui/PremiumButton';

interface StageItem {
  title: string;
  description: string;
  href: string;
  image: string;
}

const stages: StageItem[] = [
  {
    title: 'Pre-Production',
    description:
      "Pre-production is the backbone of any creative project. It's where ideas take shape, budgets get set, schedules are made, and all the important details are planned out before production begins.",
    href: '/services/video-production',
    image:
      '/video-production/imgi_16_39f583a882f8a533bf2247a41deec0179788356e-2800x1450.jpg',
  },
  {
    title: 'Production',
    description:
      "Production is where all the planning comes to life. Cameras roll, talent steps into their roles, and every shot captures the essence of the creative vision — turning ideas into reality.",
    href: '/services/film-production',
    image: '/herobackground.png',
  },
  {
    title: 'Post-Production',
    description:
      'Post-production is where raw footage is transformed into a polished final product. Editing, sound design, visual effects, and color grading all come together to bring the creative vision to life.',
    href: '/services/design',
    image:
      '/video-production/imgi_17_6fbff2d882bd9e9c9a6c2bfddbf70608c7758339-2787x1457.png',
  },
];

export const ConceptToCreation: React.FC = () => {
  return (
    <section className="relative w-full bg-black py-20 md:py-28 px-4 sm:px-6 md:px-10 overflow-visible">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Title + Explore Services CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 flex flex-col justify-between gap-8"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium tracking-tight text-white leading-tight">
              From Concept To Creation
            </h2>
          </div>

          <div className="lg:pb-2">
            <PremiumButton href="/services">Explore Services</PremiumButton>
          </div>
        </motion.div>

        {/* Right Column: 3 Stacked Interactive Stage Cards */}
        <div className="lg:col-span-8 flex flex-col gap-4 md:gap-5">
          {stages.map((stage, idx) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <Link
                href={stage.href}
                className="group relative block w-full rounded-xl bg-[#070709] border border-white/10 hover:border-[#E6FF00]/45 transition-all duration-500 p-6 md:p-8 overflow-visible"
              >
                {/* Faint architectural grid lines inside card */}
                <div
                  className="pointer-events-none absolute inset-0 rounded-xl opacity-45 group-hover:opacity-80 transition-opacity duration-500"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
                    backgroundSize: '48px 48px',
                  }}
                />

                {/* Content */}
                <div className="relative z-10 max-w-xl pr-4 md:pr-44">
                  <h3 className="text-base md:text-lg font-semibold tracking-tight text-white group-hover:text-[#E6FF00] transition-colors duration-300">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-xs md:text-[13px] leading-relaxed text-white/55 group-hover:text-white/75 transition-colors duration-300">
                    {stage.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/50 text-[9px] font-bold uppercase tracking-[0.2em] text-white/80 group-hover:border-[#E6FF00]/60 group-hover:text-[#E6FF00] transition-all duration-300">
                    <span>Learn More</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>

                {/* Floating Preview Image on Hover (Right Side) */}
                <div className="pointer-events-none hidden sm:block absolute right-6 md:right-10 -top-4 md:-top-6 w-36 md:w-48 aspect-[4/3] rounded-lg overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] opacity-0 scale-90 rotate-2 group-hover:opacity-100 group-hover:scale-100 group-hover:-rotate-3 transition-all duration-500 ease-out z-20">
                  <NextImage
                    src={stage.image}
                    alt={stage.title}
                    fill
                    sizes="192px"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConceptToCreation;
