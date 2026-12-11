import { ClientAIChat } from "@/components/ClientAIChat";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PreviewBadge } from "@/components/PreviewBadge";
import { ServicesGrid } from "@/components/ServicesGrid";
import { WhatsAppFloatButton } from "@/components/WhatsAppFloatButton";

export default function Home() {
  return (
    <>
      <PreviewBadge />
      <Navbar />
      <main id="main">
        <Hero />
        <ServicesGrid />
        <section
          id="contact"
          className="scroll-mt-28 border-t border-border px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="mx-auto max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Request a consultation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Share your concern and preferred time. Our team in Swaroop Nagar,
              Kanpur will reply with next steps — or message us directly on
              WhatsApp at +91 88534 36234.
            </p>
            <ContactForm className="mt-8" />
          </div>
        </section>
      </main>
      <WhatsAppFloatButton />
      <ClientAIChat />
    </>
  );
}