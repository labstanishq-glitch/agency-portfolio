export function ServiceDetailFallback() {
  return (
    <div className="min-h-[50vh] animate-pulse" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading service</span>
      <section className="border-b border-border pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 h-3 w-40 rounded-sm bg-border/80" />
          <div className="h-10 max-w-md rounded-sm bg-surface/60 sm:h-12" />
          <div className="mt-6 h-4 max-w-xl rounded-sm bg-border/70" />
          <div className="mt-2 h-4 max-w-lg rounded-sm bg-border/50" />
        </div>
      </section>
      <section className="section-pad border-b border-border pt-0">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="h-4 max-w-2xl rounded-sm bg-border/60" />
          <div className="mt-2 h-4 max-w-xl rounded-sm bg-border/40" />
          <div className="mt-12 border border-border bg-surface/15 p-8 sm:p-10">
            <div className="h-4 w-full max-w-3xl rounded-sm bg-border/50" />
            <div className="mt-6 flex gap-2 overflow-hidden">
              <div className="h-10 w-28 shrink-0 rounded-sm bg-accent/25" />
              <div className="h-10 w-32 shrink-0 rounded-sm bg-border/60" />
              <div className="h-10 w-36 shrink-0 rounded-sm bg-border/60" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}