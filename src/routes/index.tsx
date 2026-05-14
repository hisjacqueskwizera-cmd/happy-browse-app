import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { MobileNav } from "@/components/MobileNav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Murika Entertainment — Cinematic studio in Kigali" },
      { name: "description", content: "A small studio in Rwanda shaping cinematic portraits, films and editorial work." },
      { property: "og:title", content: "Murika Entertainment — Cinematic studio in Kigali" },
      { property: "og:description", content: "Cinematic portraits, films and editorial work for people who care about the way they're seen." },
    ],
  }),
  component: Index,
});

const HERO = "https://murika-creative-studio.lovable.app/assets/hero-CpagcloS.jpg";
const ABOUT = "https://murika-creative-studio.lovable.app/assets/about-ti5zEXGS.jpg";

const works = [
  { src: "https://murika-creative-studio.lovable.app/assets/p1-BWu3aDTy.jpg", title: "Adèle, in Light", tag: "Portraits", year: "2025", cat: "Portraits" },
  { src: "https://murika-creative-studio.lovable.app/assets/p3-CPzw2Vos.jpg", title: "Echoes Festival", tag: "Events", year: "2025", cat: "Events" },
  { src: "https://murika-creative-studio.lovable.app/assets/p2-BL-NsJyo.jpg", title: "Hills & Vows", tag: "Weddings", year: "2024", cat: "Weddings" },
  { src: "https://murika-creative-studio.lovable.app/assets/p6-B5XuCSu2.jpg", title: "Intore", tag: "Events", year: "2024", cat: "Events" },
  { src: "https://murika-creative-studio.lovable.app/assets/p4-Bw5parWM.jpg", title: "Lanneex No. 03", tag: "Commercial", year: "2025", cat: "Commercial" },
  { src: "https://murika-creative-studio.lovable.app/assets/p5-3BA2vrKq.jpg", title: "Silas", tag: "Portraits", year: "2024", cat: "Portraits" },
];

const services = ["Cinematography", "Event Photography", "Portrait Sessions", "Commercial Shoots", "Visual Storytelling", "Digital Art Prints"];
const filters = ["All", "Events", "Portraits", "Commercial", "Weddings"] as const;

const testimonials = [
  { quote: "Murika treats every frame like an heirloom. The wedding film still makes us cry.", who: "Aline & Eric · Wedding clients" },
  { quote: "They gave our brand a visual language we didn't know we needed.", who: "Hervé K. · Director, L'Espace" },
  { quote: "Calm on set, cinematic on screen. Easily the best in Kigali.", who: "Sandra M. · Artist Manager" },
];

function Index() {
  const [filter, setFilter] = useState<typeof filters[number]>("All");
  const visible = filter === "All" ? works : works.filter((w) => w.cat === filter);

  return (
    <div>
      <MobileNav />

      {/* Hero */}
      <section className="relative ink-section overflow-hidden">
        <img src={HERO} alt="Cinematic stage portrait of an African musician" className="absolute inset-0 w-full h-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/80" />
        <div className="relative px-6 pt-16 pb-12 min-h-[88svh] flex flex-col justify-end">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-white/60" />
            <span className="eyebrow text-white/80">Est. Kigali · Visual storytellers</span>
          </div>
          <h1 className="display-xl text-white">
            Light, <span className="text-coral italic font-serif">held</span><br />
            in motion.
          </h1>
          <p className="mt-6 text-white/85 text-[0.95rem] leading-relaxed max-w-md">
            Murika Entertainment is a small studio in Rwanda shaping cinematic portraits, films and editorial work for people who care about the way they're seen.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <Link to="/store" className="pill pill-coral justify-center py-4 text-base">
              Book a session <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#work" className="pill pill-outline-light justify-center py-4 text-base">
              See the work
            </a>
          </div>
        </div>
      </section>

      {/* Service marquee */}
      <div className="border-y border-border bg-background py-4">
        <div className="marquee">
          {[0, 1].map((i) => (
            <div key={i} className="marquee-track" aria-hidden={i === 1}>
              {services.map((s) => (
                <span key={s} className="flex items-center gap-10 text-[0.75rem] tracking-[0.22em] uppercase text-foreground/80">
                  {s}
                  <span className="text-coral">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* The Studio */}
      <section className="px-6 pt-16 pb-14">
        <div className="eyebrow mb-6">01 — The studio</div>
        <h2 className="display-lg">
          We build images that <span className="text-coral italic font-serif">outlive</span> the moment — crafted slowly, lit deliberately, edited with restraint.
        </h2>

        <div className="mt-12 grid grid-cols-3 gap-3 border-t border-border pt-8">
          {[
            { n: "120+", l: "Editorial sessions delivered" },
            { n: "42", l: "Brand & commercial films" },
            { n: "8 yrs", l: "Behind the lens in Rwanda" },
          ].map((s) => (
            <div key={s.n}>
              <div className="text-3xl font-bold tracking-tight">{s.n}</div>
              <div className="mt-2 text-[0.7rem] leading-snug text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="px-6 pb-16">
        <div className="eyebrow mb-4">02 — Selected work</div>
        <h3 className="display-lg">
          A <span className="italic font-serif text-coral">quiet</span> archive.
        </h3>

        <div className="mt-8 -mx-6 px-6 overflow-x-auto no-scrollbar">
          <div className="flex gap-2 pb-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`pill text-sm shrink-0 ${filter === f ? "pill-coral" : "pill-outline"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {visible.map((w, i) => (
            <figure key={w.title} className={i % 2 === 1 ? "ml-6" : ""}>
              <div className="overflow-hidden rounded-md bg-muted">
                <img
                  src={w.src}
                  alt={w.title}
                  loading="lazy"
                  className="w-full h-[68vw] max-h-[420px] object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between">
                <span className="font-semibold tracking-tight">{w.title}</span>
                <span className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                  {w.tag} · {w.year}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Our hand */}
      <section className="px-6 pb-16">
        <div className="overflow-hidden rounded-md">
          <img src={ABOUT} alt="Photographer at sunset in Rwanda" className="w-full h-[80vw] max-h-[480px] object-cover" />
        </div>
        <div className="eyebrow mt-8 mb-4">03 — Our hand</div>
        <h3 className="display-lg">
          Patient with light. <span className="text-coral italic font-serif">Honest</span> with people.
        </h3>
        <p className="mt-6 text-foreground/80 leading-relaxed">
          We're a small team led by photographer-director Eric Murika, shooting on a mix of digital and Super-16. Every project starts with a conversation, a moodboard, and a long walk. We work quietly, never crowding the room — because the best frames happen when no one is performing.
        </p>
        <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-coral font-medium border-b border-coral pb-1">
          Read our process <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Testimonials */}
      <section className="ink-section px-6 py-16">
        <div className="eyebrow text-white/50 mb-6">04 — In their words</div>
        <div className="space-y-10">
          {testimonials.map((t) => (
            <blockquote key={t.who}>
              <p className="text-2xl font-medium leading-snug tracking-tight">
                <span className="text-coral">"</span>{t.quote}<span className="text-coral">"</span>
              </p>
              <footer className="mt-4 text-xs uppercase tracking-[0.18em] text-white/50">{t.who}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
