'use client';

import React, { useRef } from 'react';
import NextImage from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PremiumButton } from '@/components/ui/PremiumButton';

export const HeroVideo: React.FC = () => {
  const topHeroRef = useRef<HTMLDivElement>(null);
  const showreelRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: topHeroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(heroScroll, [0, 1], ['0%', '16%']);
  const copyY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const copyOpacity = useTransform(heroScroll, [0, 0.75], [1, 0.2]);

  const { scrollYProgress: reelScroll } = useScroll({
    target: showreelRef,
    offset: ['start 95%', 'center 45%'],
  });

  const reelScale = useTransform(reelScroll, [0, 1], [0.82, 1]);
  const reelY = useTransform(reelScroll, [0, 1], [16, -32]);
  const reelRadius = useTransform(reelScroll, [0, 1], [24, 12]);

  const titleY = useTransform(reelScroll, [0, 1], [0, 56]);
  const titleScale = useTransform(reelScroll, [0, 1], [1, 0.92]);
  const titleOpacity = useTransform(reelScroll, [0, 0.7, 1], [1, 0.5, 0.12]);

  return (
    <section className="relative w-full bg-black overflow-x-clip">
      {/* ── FULL-VIEWPORT HERO (100vh) ── */}
      <div
        ref={topHeroRef}
        className="relative w-full min-h-screen flex flex-col items-center justify-end overflow-hidden pt-28 pb-16 md:pb-20"
      >
        {/* Clean atmospheric studio background */}
        <motion.div
          style={{ y: bgY }}
          className="pointer-events-none absolute inset-0 select-none overflow-hidden z-[1]"
        >
          <NextImage
            src="/herobackground.png"
            alt="The Aurge Production Set"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70 scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
        </motion.div>

        {/* Compact, unobtrusive hero copy & CTAs */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="relative z-20 max-w-3xl mx-auto px-6 text-center flex flex-col items-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl sm:text-3xl md:text-[42px] font-medium tracking-tight leading-[1.12] text-white"
          >
            We Build Brands{' '}
            <span className="text-[#E6FF00]">People Remember.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 text-white/65 text-xs sm:text-sm max-w-lg leading-relaxed font-normal"
          >
            Film production, brand identity, websites, and performance marketing —
            crafted under one roof for ambitious businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <PremiumButton href="/contact">Get in Touch</PremiumButton>
            <a
              href="/services"
              className="px-5 py-3 text-[10px] font-bold tracking-[0.2em] uppercase text-white/75 hover:text-[#E6FF00] border border-white/15 hover:border-[#E6FF00]/50 transition-all duration-300 backdrop-blur-md bg-black/45"
            >
              Explore Services
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* ── SHOWREEL + SCROLL-EXPANDING VIDEO (BELOW THE FOLD) ── */}
      <div
        id="showreel"
        ref={showreelRef}
        className="relative z-20 w-full flex flex-col items-center pt-10 md:pt-16 pb-12 md:pb-20"
      >
        <motion.div
          style={{
            y: titleY,
            scale: titleScale,
            opacity: titleOpacity,
          }}
          className="w-full flex justify-center overflow-hidden pointer-events-none select-none -mb-5 sm:-mb-9 md:-mb-12 lg:-mb-16 z-10 will-change-transform"
        >
          <span className="text-[17vw] sm:text-[15.5vw] lg:text-[14.5vw] font-black uppercase tracking-[-0.04em] leading-[0.8] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/85 to-white/15">
            SHOWREEL
          </span>
        </motion.div>

        <motion.div
          style={{
            scale: reelScale,
            y: reelY,
            borderRadius: reelRadius,
          }}
          className="relative z-20 w-[95vw] max-w-[1660px] aspect-video overflow-hidden bg-zinc-950 border border-white/10 shadow-[0_30px_120px_rgba(0,0,0,0.92)] will-change-transform"
        >
          <video
            src="/video/aurge-showreel.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />

          <div className="pointer-events-none absolute bottom-4 left-4 md:bottom-6 md:left-6 flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#E6FF00] animate-pulse" />
            <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.25em] text-white/85">
              The Aurge — Showreel
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroVideo;
