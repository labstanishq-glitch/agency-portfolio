import { Button } from "@/components/ui/Button";
import { SurfacePanel } from "@/components/ui/SurfacePanel";
import { Reveal } from "@/components/motion/Reveal";
import { bookCallHref } from "@/lib/navigation";

type LuxuryQualifierCtaProps = {
  title: string;
  description: string;
  className?: string;
  align?: "left" | "center";
};

export function LuxuryQualifierCta({
  title,
  description,
  className = "",
  align = "center",
}: LuxuryQualifierCtaProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <Reveal className={className}>
      <SurfacePanel
        className={`rounded-2xl p-8 sm:p-10 lg:p-12 ${alignClass} ${align === "center" ? "max-w-2xl" : "max-w-none"}`}
      >
        <h2 className="section-title tracking-tight text-pretty">{title}</h2>
        <p
          className={`mt-4 max-w-md text-[0.9375rem] leading-relaxed text-zinc-400 sm:text-base ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
        <div
          className={`mt-9 flex flex-col gap-3 sm:flex-row sm:items-center ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <Button projectQualifier className="w-full sm:w-auto">
            Start a Project
          </Button>
          <Button href={bookCallHref} variant="secondary" className="w-full sm:w-auto">
            Book a discovery call
          </Button>
        </div>
      </SurfacePanel>
    </Reveal>
  );
}