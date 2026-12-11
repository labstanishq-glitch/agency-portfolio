export function PreviewBadge() {
  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] border-b border-gold/30 bg-foreground/95 px-3 py-2 text-center backdrop-blur-sm"
      role="status"
    >
      <p className="text-[11px] font-medium leading-snug tracking-wide text-background sm:text-xs">
        <span className="text-gold">Interactive Preview</span>
        {" built by "}
        <a
          href="https://www.valtrexstudios.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-gold/50 underline-offset-2 transition-colors hover:text-gold"
        >
          Valtrex Studios
        </a>
        {" for Dr. Preeti Chaubey"}
      </p>
    </div>
  );
}