export interface LetterContent {
  /** Small introductory line displayed above the recipient's name */
  eyebrow: string;
  /** Recipient's full name (main visual focal point in the hero) */
  recipientName: string;
  /** Short line below the recipient's name */
  subtitle: string;
  /** Optional label above the scroll button */
  scrollLabel: string;
  /** Heading for the personal letter section */
  letterHeading: string;
  /** Date line at the top of the letter sheet */
  date: string;
  /** Opening greeting line */
  salutation: string;
  /** Body paragraphs. Add, edit, or remove paragraphs freely. */
  paragraphs: string[];
  /** Warm closing phrase just before the signature */
  valediction: string;
  /** Short understated closing line in the final section */
  closingStatement: string;
  /** Sender's name placeholder */
  signature: string;
  /** Optional short note beneath the signature (e.g. city or year) */
  footerNote: string;
  /** Text for the minimal back-to-top link */
  backToTopLabel: string;
}

export const letterContent: LetterContent = {
  eyebrow: "A little note for you",
  recipientName: "Kautsar Amanina Lestari",
  subtitle: "Some words deserve a quieter place to be read.",
  scrollLabel: "Read the letter",
  letterHeading: "A Letter for You",
  date: "December 22, 2026",
  salutation: "Dear Kautsar Amanina Lestari,",
  paragraphs: [
    "I simply wanted to say thank you. Thank you for accepting me as a good friend, and for always letting me be myself without ever making things feel awkward.",
    "Thank you as well for always being there and taking the time to reply to my random messages, even when what I say is not particularly important. Small moments like that mean more than you might realize.",
    "I am genuinely grateful that you have been a part of my life. Your presence has brought warmth, kindness, and good memories that I do not always remember to say thank you for in person.",
    "There is one more thing I want you to know: please never feel insecure or doubt that you are beautiful. You are truly beautiful, especially to someone who knows how to be grateful for having you in their life.",
    "I hope the days ahead bring you gentle moments, people who sincerely appreciate you, and plenty of reasons to smile. Please keep being yourself.",
  ],
  valediction: "Warmly,",
  closingStatement: "Thank you for being such a good friend and a meaningful part of my story.",
  signature: "Hadiyan Faikar",
  footerNote: "Written sincerely",
  backToTopLabel: "Back to top",
};
