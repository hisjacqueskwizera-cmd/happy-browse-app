import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { to: "/", label: "Work" },
  { to: "/store", label: "Store & Booking" },
  { to: "/contact", label: "Contact" },
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border/60">
        <div className="flex items-center justify-between px-5 h-14">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-coral text-xl font-bold tracking-tight italic">Murika</span>
            <span className="h-4 w-px bg-foreground/30" />
            <span className="text-[0.7rem] tracking-[0.2em] uppercase text-foreground/80">Entertainment</span>
          </Link>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="p-2 -mr-2 active:scale-95 transition"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 ink-section flex flex-col">
          <div className="flex items-center justify-between px-5 h-14 border-b border-white/10">
            <span className="text-coral text-xl font-bold italic">Murika</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-2 -mr-2">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col justify-between px-6 py-10">
            <ul className="space-y-6">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group flex items-center justify-between text-4xl font-bold tracking-tight"
                    activeProps={{ className: "text-coral" }}
                    activeOptions={{ exact: true }}
                  >
                    <span>{l.label}</span>
                    <ArrowUpRight className="w-7 h-7 opacity-50 group-active:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-6">
              <Link to="/store" className="pill pill-coral w-full justify-center text-base py-4">
                Book a session →
              </Link>
              <div className="text-xs uppercase tracking-[0.18em] text-white/40 space-y-1">
                <div>Kigali · Rwanda</div>
                <div>hello@murika.studio</div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
