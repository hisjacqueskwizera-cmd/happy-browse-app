import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border/60">
      <div className="flex items-center justify-center px-5 h-14">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-coral text-xl font-bold tracking-tight italic">Murika</span>
          <span className="h-4 w-px bg-foreground/30" />
          <span className="text-[0.7rem] tracking-[0.2em] uppercase text-foreground/80">Entertainment</span>
        </Link>
      </div>
    </header>
  );
}
