import { ClientAIChat } from "@/components/ClientAIChat";
import { ContactForm } from "@/components/ContactForm";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { WhatsAppFloatButton } from "@/components/WhatsAppFloatButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <ServicesGrid />
        <section id="contact" className="scroll-mt-20 border-t border-border px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Get in touch
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Share your project goals. We reply with scope and next steps.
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