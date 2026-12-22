"use client";

import { motion } from "motion/react";
import { ArrowUp, Feather } from "lucide-react";
import {
  REVEAL_VIEWPORT,
  dividerReveal,
  fadeUpSoft,
} from "@/lib/animations";

interface ClosingSectionProps {
  closingStatement: string;
  signature: string;
  footerNote: string;
  backToTopLabel: string;
}

export function ClosingSection({
  closingStatement,
  signature,
  footerNote,
  backToTopLabel,
}: ClosingSectionProps) {
  return (
    <section
      aria-label="Closing and signature"
      className="px-6 pt-20 pb-12 sm:px-10 sm:pt-28 sm:pb-16"
    >
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <motion.div
          variants={dividerReveal}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          aria-hidden="true"
          className="flex w-full max-w-[160px] items-center justify-center gap-3 text-dusty-rose-dark"
        >
          <span className="h-px flex-1 bg-dusty-rose/45" />
          <Feather className="h-4 w-4" strokeWidth={1.5} />
          <span className="h-px flex-1 bg-dusty-rose/45" />
        </motion.div>

        <motion.p
          variants={fadeUpSoft}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="mt-10 font-letter text-xl leading-relaxed text-ink-muted sm:text-2xl"
        >
          {closingStatement}
        </motion.p>

        <motion.div
          variants={fadeUpSoft}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="mt-10 flex flex-col items-center"
        >
          <p className="font-display text-3xl italic tracking-[-0.01em] text-charcoal sm:text-4xl">
            {signature}
          </p>
          <span
            aria-hidden="true"
            className="mt-3 h-px w-24 bg-dusty-rose/65"
          />
        </motion.div>

        <footer className="mt-24 flex w-full flex-col items-center gap-5 border-t border-beige-deep/90 pt-8 sm:mt-28 sm:flex-row sm:justify-between">
          <p className="font-sans text-xs tracking-[0.14em] text-ink-muted uppercase">
            {footerNote}
          </p>

          <a
            href="#top"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-full px-3 font-sans text-xs font-medium tracking-[0.14em] text-ink-muted uppercase transition-colors duration-200 hover:bg-blush/50 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dusty-rose-dark"
          >
            <span>{backToTopLabel}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </a>
        </footer>
      </div>
    </section>
  );
}
