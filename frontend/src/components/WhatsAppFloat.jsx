import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../lib/clinicData";

export default function WhatsAppFloat() {
  return (
    <a
      data-testid="floating-whatsapp-btn"
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid place-items-center w-14 h-14 rounded-full bg-brand-accent text-white shadow-xl hover:shadow-2xl hover:scale-110 hover:bg-brand-accent-dark transition-all duration-200 animate-float-soft"
    >
      <MessageCircle size={26} strokeWidth={2.2} />
      <span className="sr-only">WhatsApp</span>
      <span className="absolute -inset-1 rounded-full bg-brand-accent/30 -z-10 animate-ping" />
    </a>
  );
}
