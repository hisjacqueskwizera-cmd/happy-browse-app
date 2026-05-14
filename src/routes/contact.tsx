import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Plus, Minus, Check } from "lucide-react";
import { MobileNav } from "@/components/MobileNav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Murika Entertainment" },
      { name: "description", content: "Let's make something quiet, and unforgettable. Reach out for editorial, commercial and event projects." },
      { property: "og:title", content: "Contact — Murika Entertainment" },
      { property: "og:description", content: "Let's make something quiet, and unforgettable." },
    ],
  }),
  component: Contact,
});

const testimonials = [
  { q: "We trusted Murika with the most personal day of our lives. They were invisible and exceptional.", w: "Aline & Eric · Wedding · 2024" },
  { q: "The campaign film outperformed our paid benchmarks by 3×. Visual storytelling at its sharpest.", w: "Hervé K. · L'Espace · Brand" },
  { q: "Calm energy, ridiculous taste. Already booked them for the next album rollout.", w: "Sandra M. · Artist Manager" },
  { q: "They turned our small product launch into something that felt like a film.", w: "Mutoni N. · Founder · Kigali" },
];

const faqs = [
  { q: "How far in advance should I book?", a: "Editorial and weddings: 6–10 weeks. Commercial: 2–4 weeks. We hold a small number of last-minute slots each month — just ask." },
  { q: "Do you travel outside Rwanda?", a: "Yes — across East Africa as standard, and worldwide for select projects. Travel and accommodation are quoted transparently." },
  { q: "What's included in a session?", a: "Pre-production call, on-set direction, fully retouched delivery in web + print, and a private gallery for one year." },
  { q: "Can I license images for commercial use?", a: "Absolutely. We license per region, channel and duration. We'll structure the right scope for your campaign." },
];

function Contact() {
  const [open, setOpen] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  return (
    <div>
      <MobileNav />

      {/* Hero */}
      <section className="px-6 pt-12 pb-12">
        <div className="eyebrow mb-6">Say hello</div>
        <h1 className="display-xl">
          Let's make <span className="text-coral italic font-serif">something quiet,</span> and unforgettable.
        </h1>
      </section>

      {/* Contact details */}
      <section className="px-6 pb-14 space-y-8 border-t border-border pt-10">
        {[
          { l: "Email", v: "hello@murika.studio", href: "mailto:hello@murika.studio" },
          { l: "Phone", v: "+250 788 000 000", href: "tel:+250788000000" },
        ].map((c) => (
          <div key={c.l}>
            <div className="eyebrow mb-2">{c.l}</div>
            <a href={c.href} className="text-2xl font-semibold tracking-tight">{c.v}</a>
          </div>
        ))}
        <div>
          <div className="eyebrow mb-2">Studio</div>
          <div className="text-2xl font-semibold tracking-tight leading-tight">
            KG 11 Avenue, Kacyiru<br />
            <span className="text-foreground/60">Kigali, Rwanda</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-2 text-foreground/80">
          {["Instagram", "Behance", "Vimeo", "YouTube"].map((s) => (
            <a key={s} href="#" className="border-b border-foreground/40">{s}</a>
          ))}
        </div>
      </section>

      {/* Form */}
      <section className="ink-section px-6 py-16">
        <div className="eyebrow text-white/50 mb-3">Project enquiry</div>
        <p className="text-white/80 leading-relaxed mb-10">
          The more you tell us, the sharper our reply. We read every message ourselves.
        </p>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-5">
          {[
            { l: "Full name", t: "text" },
            { l: "Email", t: "email" },
            { l: "Company / project", t: "text" },
            { l: "Budget (USD)", t: "text" },
          ].map((f) => (
            <label key={f.l} className="block">
              <span className="eyebrow text-white/50 block mb-2">{f.l}</span>
              <input type={f.t} className="w-full bg-transparent border-b border-white/25 py-3 focus:border-coral focus:outline-none text-white" />
            </label>
          ))}
          <label className="block">
            <span className="eyebrow text-white/50 block mb-2">Tell us more</span>
            <textarea rows={4} className="w-full bg-transparent border-b border-white/25 py-3 focus:border-coral focus:outline-none text-white resize-none" />
          </label>
          <button type="submit" className="pill pill-coral w-full justify-center py-4 mt-4 text-base">
            {sent ? <>Sent <Check className="w-4 h-4" /></> : <>Send enquiry <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-16">
        <div className="eyebrow mb-4">Client feedback</div>
        <h2 className="display-lg">
          What it feels like to <span className="text-coral italic font-serif">work with us.</span>
        </h2>
        <div className="mt-10 space-y-8">
          {testimonials.map((t) => (
            <blockquote key={t.w} className="border-l-2 border-coral pl-5">
              <p className="text-lg leading-snug">{t.q}</p>
              <footer className="mt-3 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">{t.w}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-16 border-t border-border pt-12">
        <div className="eyebrow mb-4">FAQ</div>
        <h2 className="display-lg">
          Good to <span className="italic font-serif text-coral">know.</span>
        </h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full text-left py-5"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold tracking-tight">{f.q}</span>
                  {isOpen ? <Minus className="w-4 h-4 text-coral shrink-0" /> : <Plus className="w-4 h-4 shrink-0" />}
                </div>
                {isOpen && (
                  <p className="mt-3 text-foreground/75 leading-relaxed text-[0.95rem]">{f.a}</p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
