"use client";

import { motion } from "motion/react";
import { Flower2, Sparkles, Star } from "lucide-react";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { dividerReveal, fadeUpSoft, heroContainer } from "@/lib/animations";

interface HeroProps {
  eyebrow: string;
  recipientName: string;
  subtitle: string;
  scrollLabel: string;
}

export function Hero({
  eyebrow,
  recipientName,
  subtitle,
  scrollLabel,
}: HeroProps) {
  return (
    <header
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-6 py-10 sm:px-10 sm:py-14"
    >
      {/* Cute floating pastel flowers, stars, and sparkles around the frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <Flower2
          className="animate-float-gentle absolute top-[14%] left-[8%] h-5 w-5 text-dusty-rose/70 sm:left-[12%] sm:h-6 sm:w-6"
          strokeWidth={1.5}
        />
        <Sparkles
          className="animate-float-gentle absolute top-[18%] right-[9%] h-5 w-5 text-dusty-rose/75 sm:right-[14%] sm:h-6 sm:w-6"
          strokeWidth={1.5}
          style={{ animationDelay: "1.2s" }}
        />
        <Star
          className="animate-float-gentle absolute bottom-[22%] left-[11%] h-4 w-4 fill-peach text-dusty-rose/60 sm:left-[16%] sm:h-5 sm:w-5"
          strokeWidth={1.5}
          style={{ animationDelay: "2.4s" }}
        />
        <Flower2
          className="animate-float-gentle absolute right-[10%] bottom-[26%] h-6 w-6 text-dusty-rose/65 sm:right-[15%] sm:h-7 sm:w-7"
          strokeWidth={1.4}
          style={{ animationDelay: "0.7s" }}
        />
        <Sparkles
          className="animate-float-gentle absolute top-[44%] left-[5%] hidden h-4 w-4 text-dusty-rose/55 sm:block"
          strokeWidth={1.5}
          style={{ animationDelay: "3.1s" }}
        />
        <Star
          className="animate-float-gentle absolute top-[52%] right-[6%] hidden h-4 w-4 fill-lilac text-dusty-rose/55 sm:block"
          strokeWidth={1.5}
          style={{ animationDelay: "1.8s" }}
        />
      </div>

      {/* Top balance spacer so the name sits slightly above optical center */}
      <div className="h-6" aria-hidden="true" />

      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        <motion.p
          variants={fadeUpSoft}
          className="inline-flex items-center gap-2 rounded-full border border-beige-deep/90 bg-paper/80 px-4 py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-ink-muted shadow-[0_6px_20px_-14px_rgba(153,70,90,0.35)] backdrop-blur-xs sm:text-xs"
        >
          <Sparkles
            className="h-3 w-3 text-dusty-rose-dark"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          {eyebrow}
        </motion.p>

        <motion.h1
          variants={fadeUpSoft}
          className="mt-8 font-display text-[clamp(2.5rem,7.2vw,5.4rem)] font-normal leading-[1.08] tracking-[-0.02em] text-charcoal sm:mt-10"
        >
          {recipientName}
        </motion.h1>

        <motion.p
          variants={fadeUpSoft}
          className="mt-6 max-w-md font-letter text-xl italic leading-relaxed text-ink-muted sm:mt-7 sm:text-2xl"
        >
          {subtitle}
        </motion.p>

        {/* Subtle divider with centered blossom */}
        <motion.div
          variants={dividerReveal}
          aria-hidden="true"
          className="mt-10 flex w-full max-w-[190px] items-center justify-center gap-3 sm:mt-12"
        >
          <span className="h-px flex-1 bg-dusty-rose/45" />
          <Flower2
            className="h-3.5 w-3.5 text-dusty-rose-dark"
            strokeWidth={1.6}
          />
          <span className="h-px flex-1 bg-dusty-rose/45" />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.72, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <ScrollIndicator label={scrollLabel} targetId="letter" />
      </motion.div>
    </header>
  );
}
