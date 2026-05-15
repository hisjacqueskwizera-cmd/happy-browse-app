import { Link } from "@tanstack/react-router";
import { BottomNav } from "@/components/BottomNav";

const services = [
  "Cinematography", "Event Photography", "Portrait Sessions",
  "Commercial Shoots", "Visual Storytelling", "Digital Art Prints",
];

export function DesktopShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full ink-section">
      {/* Mobile: full-bleed cream + bottom nav */}
      <div className="lg:hidden bg-background min-h-screen relative pb-24">
        {children}
        <div className="fixed bottom-0 inset-x-0 z-40 p-3 pointer-events-none">
          <div className="pointer-events-auto"><BottomNav /></div>
        </div>
      </div>

      {/* Desktop: editorial showcase around a phone-width canvas */}
      <div className="hidden lg:grid min-h-screen grid-cols-[1fr_440px_1fr] gap-0">
        {/* LEFT RAIL */}
        <aside className="relative flex flex-col justify-between p-10 border-r border-white/10 overflow-hidden">
          <div className="flex items-center gap-3">
            <span className="text-coral text-2xl font-bold italic">Murika</span>
            <span className="h-4 w-px bg-white/30" />
            <span className="text-[0.65rem] tracking-[0.22em] uppercase text-white/70">Entertainment</span>
          </div>

          <div className="space-y-8 max-w-[18rem]">
            <div>
              <div className="eyebrow text-white/40 mb-3">Mobile-first edition</div>
              <h2 className="text-3xl font-bold leading-[1.05] tracking-tight text-white">
                Designed thumb-up.<br />
                <span className="text-coral italic font-serif">Built for the wrist.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-white/60">
                A pocket-sized cut of the Murika studio — a single column made for one hand,
                framed here so it stays itself on any screen.
              </p>
            </div>

            <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] text-white/45">
              <span className="w-8 h-px bg-white/30" />
              <span>Scroll the canvas →</span>
            </div>
          </div>

          <div className="text-[0.65rem] uppercase tracking-[0.22em] text-white/35">
            Est. Kigali · 2017
          </div>

          {/* vertical word */}
          <div
            aria-hidden
            className="absolute right-6 top-1/2 -translate-y-1/2 text-coral/15 font-bold text-[7rem] leading-none tracking-tighter"
            style={{ writingMode: "vertical-rl" }}
          >
            MURIKA
          </div>
        </aside>

        {/* CENTER PHONE CANVAS */}
        <main className="relative py-10">
          <div className="sticky top-10">
            <div className="mx-auto w-[440px] h-[calc(100vh-5rem)] rounded-[2.5rem] bg-background overflow-hidden shadow-[0_30px_120px_-20px_rgba(0,0,0,0.7),0_0_0_8px_rgba(255,255,255,0.04),0_0_0_9px_rgba(255,255,255,0.08)] ring-1 ring-black/40">
              <div className="h-full overflow-y-auto no-scrollbar">
                {children}
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-2 text-[0.65rem] uppercase tracking-[0.22em] text-white/35">
              <span className="w-1.5 h-1.5 rounded-full bg-coral" />
              Live mobile preview
            </div>
          </div>
        </main>

        {/* RIGHT RAIL */}
        <aside className="relative flex flex-col justify-between p-10 border-l border-white/10 overflow-hidden">
          <nav className="flex flex-col items-end gap-3 text-sm">
            <Link to="/" className="text-white/85 hover:text-coral transition" activeProps={{ className: "text-coral" }} activeOptions={{ exact: true }}>Work</Link>
            <Link to="/store" className="text-white/85 hover:text-coral transition" activeProps={{ className: "text-coral" }}>Store & Booking</Link>
            <Link to="/contact" className="text-white/85 hover:text-coral transition" activeProps={{ className: "text-coral" }}>Contact</Link>
          </nav>

          <div className="text-right space-y-8 max-w-[20rem] ml-auto">
            <div>
              <div className="eyebrow text-white/40 mb-3">Three routes</div>
              <ul className="space-y-2 text-white/70 text-sm">
                <li><span className="text-coral mr-2">/</span> Work — selected archive</li>
                <li><span className="text-coral mr-2">/store</span> Prints & booking</li>
                <li><span className="text-coral mr-2">/contact</span> Studio enquiries</li>
              </ul>
            </div>
            <div>
              <div className="eyebrow text-white/40 mb-3">Reach</div>
              <a href="mailto:hello@murika.studio" className="block text-white/85">hello@murika.studio</a>
              <a href="tel:+250788000000" className="block text-white/55 text-sm mt-1">+250 788 000 000</a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="eyebrow text-white/40">Services</div>
            <div className="flex flex-wrap justify-end gap-x-3 gap-y-1.5 text-[0.7rem] uppercase tracking-[0.18em] text-white/55">
              {services.map((s) => (
                <span key={s}>{s} <span className="text-coral">✦</span></span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
