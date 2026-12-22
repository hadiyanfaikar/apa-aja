import type { Variants } from "motion/react";

/** Shared editorial easing: unhurried entrance, soft settle */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/** Viewport trigger config used by scroll-revealed letter elements */
export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.25,
} as const;

export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

export const fadeUpSoft: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: EASE_EDITORIAL,
    },
  },
};

export const dividerReveal: Variants = {
  hidden: {
    opacity: 0,
    scaleX: 0.4,
  },
  visible: {
    opacity: 1,
    scaleX: 1,
    transition: {
      duration: 0.9,
      ease: EASE_EDITORIAL,
    },
  },
};

export const letterParagraphReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE_EDITORIAL,
    },
  },
};
