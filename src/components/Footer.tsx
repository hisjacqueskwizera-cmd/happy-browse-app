import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="ink-section px-6 pt-14 pb-8 mt-20">
      <div className="space-y-10">
        <div>
          <div className="text-coral text-3xl font-bold italic">Murika</div>
          <p className="mt-4 text-sm text-white/60 max-w-xs leading-relaxed">
            A small cinematic studio in Kigali, Rwanda. Editorial portraits, films and
            commercial work shot with patience.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm">
          <div className="space-y-3">
            <div className="eyebrow text-white/40">Studio</div>
            <Link to="/" className="block text-white/85">Work</Link>
            <Link to="/store" className="block text-white/85">Store</Link>
            <Link to="/contact" className="block text-white/85">Contact</Link>
          </div>
          <div className="space-y-3">
            <div className="eyebrow text-white/40">Reach</div>
            <a href="mailto:hello@murika.studio" className="block text-white/85">hello@murika.studio</a>
            <a href="tel:+250788000000" className="block text-white/85">+250 788 000 000</a>
            <div className="text-white/60">KG 11 Avenue, Kacyiru</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
          <a href="#">Instagram</a>
          <a href="#">Behance</a>
          <a href="#">Vimeo</a>
          <a href="#">YouTube</a>
        </div>

        <div className="pt-6 border-t border-white/10 flex justify-between text-[0.7rem] uppercase tracking-[0.18em] text-white/40">
          <span>© 2025 Murika</span>
          <span>Est. Kigali</span>
        </div>
      </div>
    </footer>
  );
}
