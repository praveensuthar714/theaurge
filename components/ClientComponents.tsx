'use client';

import dynamic from 'next/dynamic';

export const GlobalBackground = dynamic(() => import("@/components/GlobalBackground"), { ssr: false });
export const CustomCursor = dynamic(() => import("@/components/CustomCursor"), { ssr: false });
export const SmoothScroll = dynamic(() => import("@/components/SmoothScroll"), { ssr: false });
export const AnimatedFavicon = dynamic(() => import("@/components/AnimatedFavicon"), { ssr: false });
export const WhatsAppWidget = dynamic(() => import("@/components/WhatsAppWidget"), { ssr: false });

export default {
  GlobalBackground,
  CustomCursor,
  SmoothScroll,
  AnimatedFavicon,
  WhatsAppWidget
};
