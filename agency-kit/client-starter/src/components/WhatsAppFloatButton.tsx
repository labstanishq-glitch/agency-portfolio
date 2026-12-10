import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export function WhatsAppFloatButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-20 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-[#0b0d0f] shadow-lg transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}