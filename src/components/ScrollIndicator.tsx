"use client";

import { ArrowDown } from "lucide-react";

interface ScrollIndicatorProps {
  label: string;
  targetId?: string;
}

export function ScrollIndicator({
  label,
  targetId = "letter",
}: ScrollIndicatorProps) {
  return (
    <a
      href={`#${targetId}`}
      aria-label={`${label}: scroll to letter`}
      className="group inline-flex min-h-[44px] flex-col items-center justify-center gap-2.5 px-4 py-2 text-ink-muted transition-colors duration-300 hover:text-charcoal focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dusty-rose-dark"
    >
      <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em]">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-beige-deep bg-paper/80 shadow-[0_6px_16px_-10px_rgba(153,70,90,0.35)] transition-all duration-300 group-hover:translate-y-0.5 group-hover:border-dusty-rose group-hover:bg-blush/60 group-hover:text-dusty-rose-dark"
      >
        <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
    </a>
  );
}
