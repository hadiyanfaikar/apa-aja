"use client";

import { motion } from "motion/react";
import { Flower2 } from "lucide-react";
import {
  REVEAL_VIEWPORT,
  fadeUpSoft,
  letterParagraphReveal,
} from "@/lib/animations";

interface LetterSectionProps {
  heading: string;
  date: string;
  salutation: string;
  paragraphs: string[];
  valediction: string;
}

export function LetterSection({
  heading,
  date,
  salutation,
  paragraphs,
  valediction,
}: LetterSectionProps) {
  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative px-5 py-20 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[740px]">
        {/* Section label positioned cleanly above the stationery sheet */}
        <motion.div
          variants={fadeUpSoft}
          initial="hidden"
          whileInView="visible"
          viewport={REVEAL_VIEWPORT}
          className="mb-10 flex flex-col items-center text-center sm:mb-14"
        >
          <h2
            id="letter-heading"
            className="font-display text-3xl font-normal tracking-[-0.01em] text-charcoal sm:text-4xl"
          >
            {heading}
          </h2>
          <span
            aria-hidden="true"
            className="mt-5 h-px w-14 bg-dusty-rose/65"
          />
        </motion.div>

        {/* Cute cream stationery sheet with soft pastel blossom seal */}
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl bg-paper/95 p-3 shadow-[0_24px_60px_-30px_rgba(153,70,90,0.22)] sm:p-4"
        >
          {/* Floating pastel blossom seal centered on the top edge */}
          <span
            aria-hidden="true"
            className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-beige-deep bg-blush shadow-[0_8px_18px_-8px_rgba(153,70,90,0.35)]"
          >
            <Flower2
              className="h-4 w-4 text-dusty-rose-dark"
              strokeWidth={1.6}
            />
          </span>

          {/* Inner letterpress hairline frame */}
          <div className="rounded-2xl border border-beige-deep/90 px-6 py-12 sm:px-14 sm:py-16 md:px-20 md:py-20">
            <div className="mx-auto max-w-[58ch]">
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                {date}
              </p>

              <p className="mt-10 font-display text-2xl italic text-charcoal sm:mt-12 sm:text-[1.75rem]">
                {salutation}
              </p>

              <div className="mt-8 space-y-6 sm:mt-10 sm:space-y-7">
                {paragraphs.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    variants={letterParagraphReveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      delay: index === 0 ? 0.05 : 0.08,
                    }}
                    className={`font-letter text-[1.22rem] leading-[1.78] text-charcoal sm:text-[1.35rem] sm:leading-[1.82] ${
                      index === 0 ? "letter-drop-cap" : ""
                    }`}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.p
                variants={letterParagraphReveal}
                initial="hidden"
                whileInView="visible"
                viewport={REVEAL_VIEWPORT}
                className="mt-12 font-letter text-xl italic text-ink-muted sm:mt-14 sm:text-2xl"
              >
                {valediction}
              </motion.p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
