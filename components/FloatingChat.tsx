import { generalMessage, whatsappLink } from "@/lib/whatsapp";
import { ChatIcon } from "./Icons";

/** A WhatsApp button that stays in reach on every page. */
export function FloatingChat() {
  return (
    <a className="fab" href={whatsappLink(generalMessage)} target="_blank" rel="noopener">
      <ChatIcon />
      <span className="visually-hidden">Message us on WhatsApp</span>
    </a>
  );
}
