import type { Testimonial } from "./types";

/**
 * Client quotes. Real entries need the client's permission and a source.
 *
 * The three marked `sample: true` are placeholders the owner asked for while
 * the real reviews are collected. lib/content.ts shows them only in preview
 * builds, under a visible "sample" note, and drops them from the live site.
 * Replace them with real reviews and delete the samples.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "I was setting up from abroad and didn’t know where MISA ended and the Ministry of Commerce began. They sent a written list of what they needed, and I always knew which step we were on.",
    name: "Sample review",
    role: "foreign investor",
    source: "Placeholder text",
    line: "blue",
    sample: true,
  },
  {
    quote: "Everything happened on WhatsApp, with the same person from the first call to the bank account.",
    name: "Sample review",
    role: "entrepreneur",
    source: "Placeholder text",
    line: "orange",
    sample: true,
  },
  {
    quote:
      "We already had our CR but none of the registrations. They set up the portals in the right order and told us exactly what was still missing.",
    name: "Sample review",
    role: "GCC national",
    source: "Placeholder text",
    line: "green",
    sample: true,
  },
];
