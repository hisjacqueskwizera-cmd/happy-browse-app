import { BottomNav } from "@/components/BottomNav";
import { SiteHeader } from "@/components/SiteHeader";

export function DesktopShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background min-h-screen">
      {/* Mobile: full-bleed cream + header + bottom nav */}
      <div className="lg:hidden bg-background text-foreground min-h-screen relative pb-24">
        <SiteHeader />
        {children}
        <BottomNav />
      </div>

      {/* Desktop: clean centered column — no dark rails, no phone chrome,
          full content height so web-to-Figma captures the entire page */}
      <div className="hidden lg:flex justify-center bg-background min-h-screen">
        <div className="relative w-110 min-h-screen bg-background text-foreground pb-24">
          <SiteHeader />
          {children}
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
