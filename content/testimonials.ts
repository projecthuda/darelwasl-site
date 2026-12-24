import type { Testimonial } from "./types";

/**
 * Client reviews, supplied by the owner on 24 December 2026.
 *
 * The words are the client's own: only capitals in names were corrected. They
 * say "Dar el Wasl" because that was the firm's name then; do not change it to
 * the new name. `key` is a sentence copied from the quote, set in stronger ink.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Setting up my manufacturing business in Saudi Arabia felt quite intimidating at first, especially with the number of government procedures involved. The team at Dar el Wasl made the entire process surprisingly smooth. They handled everything from licensing to government portals and kept me informed at every step. What I appreciated most was their responsiveness and honesty. It genuinely felt like having a local partner rather than just a service provider.",
    key: "It genuinely felt like having a local partner rather than just a service provider.",
    name: "Michael Turner",
    country: "United Kingdom",
  },
  {
    quote:
      "I had been considering expanding my operations to Saudi Arabia for quite some time, but the regulatory process seemed complicated. Dar el Wasl guided me through each stage with clarity and professionalism. From securing the necessary approvals to advising on residency matters, they ensured everything moved forward smoothly. Their experience and network made a real difference, and I would highly recommend them to any entrepreneur entering the Saudi market.",
    key: "Their experience and network made a real difference, and I would highly recommend them to any entrepreneur entering the Saudi market.",
    name: "Ahmed Sheikh",
    country: "Pakistan and UAE",
  },
  {
    quote:
      "I’m very glad for choosing Dar el Wasl. Their team simplified what initially looked like a very complex process. From company registration to residency guidance, everything was coordinated efficiently. They anticipated issues before they happened and resolved them quickly. Thanks to them, our company was operational much faster than we expected.",
    key: "They anticipated issues before they happened and resolved them quickly.",
    name: "Daniel Cooper",
    country: "United States",
  },
  {
    quote:
      "Thank you Dar el Wasl team. They were extremely organized, professional, and patient with all my questions. Every step was clearly explained, and the process was handled with remarkable efficiency. Best part is that I got all the updates & documents on my client portal while I was outside of Saudi.",
    key: "Every step was clearly explained, and the process was handled with remarkable efficiency.",
    name: "Fredd Kohl",
    country: "Germany",
  },
];
