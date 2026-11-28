import { FinalCta } from "@/components/FinalCta";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageEntrance } from "@/components/PageEntrance";

type PageShellProps = {
  children: React.ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <PageEntrance>
      <Navbar />
      {children}
      <FinalCta />
      <Footer />
    </PageEntrance>
  );
}