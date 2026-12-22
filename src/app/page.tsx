import { Hero } from "@/components/Hero";
import { LetterSection } from "@/components/LetterSection";
import { ClosingSection } from "@/components/ClosingSection";
import { letterContent } from "@/data/letter";

export default function HomePage() {
  return (
    <main>
      <Hero
        eyebrow={letterContent.eyebrow}
        recipientName={letterContent.recipientName}
        subtitle={letterContent.subtitle}
        scrollLabel={letterContent.scrollLabel}
      />

      <LetterSection
        heading={letterContent.letterHeading}
        date={letterContent.date}
        salutation={letterContent.salutation}
        paragraphs={letterContent.paragraphs}
        valediction={letterContent.valediction}
      />

      <ClosingSection
        closingStatement={letterContent.closingStatement}
        signature={letterContent.signature}
        footerNote={letterContent.footerNote}
        backToTopLabel={letterContent.backToTopLabel}
      />
    </main>
  );
}
