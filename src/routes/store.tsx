import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { MobileNav } from "@/components/MobileNav";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/store")({
  head: () => ({
    meta: [
      { title: "Store & Booking — Murika Entertainment" },
      { name: "description", content: "Numbered fine-art prints and bookings for portraits, events, commercial and music videos." },
      { property: "og:title", content: "Store & Booking — Murika Entertainment" },
      { property: "og:description", content: "Take a piece home. Or step in front of the lens." },
    ],
  }),
  component: Store,
});

const prints = [
  { src: "https://murika-creative-studio.lovable.app/assets/print1-DoSmeock.jpg", title: "Hills, At First Mist", spec: "50 × 70 cm · Hahnemühle", ed: "Edition of 25", price: "$180" },
  { src: "https://murika-creative-studio.lovable.app/assets/print2-DNZC2dlA.jpg", title: "Profile in White", spec: "60 × 90 cm · Baryta", ed: "Edition of 15", price: "$240" },
  { src: "https://murika-creative-studio.lovable.app/assets/print3-BI-aoaUF.jpg", title: "Market, Late Light", spec: "40 × 50 cm · Photo Rag", ed: "Edition of 30", price: "$160" },
  { src: "https://murika-creative-studio.lovable.app/assets/p1-BWu3aDTy.jpg", title: "Adèle, Study II", spec: "70 × 90 cm · Baryta", ed: "Edition of 10", price: "$320" },
];

const services = [
  { name: "Event Coverage", from: "from $850" },
  { name: "Portrait Session", from: "from $320" },
  { name: "Commercial Shoot", from: "from $1,400" },
  { name: "Music Video", from: "from $2,200" },
];

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow block mb-2">{label}</span>
      {children}
    </label>
  );
}

function Store() {
  const [service, setService] = useState(services[0].name);
  const [sent, setSent] = useState(false);

  return (
    <div>
      <MobileNav />

      {/* Hero */}
      <section className="px-6 pt-12 pb-12">
        <div className="eyebrow mb-6">The shop & studio</div>
        <h1 className="display-xl">
          Take a piece <span className="italic font-serif">home.</span><br />
          <span className="text-coral">Or step in front of the lens.</span>
        </h1>
      </section>

      {/* Prints */}
      <section className="px-6 pb-16">
        <div className="flex items-baseline justify-between mb-8 border-t border-border pt-6">
          <h2 className="text-2xl font-bold tracking-tight">Fine-art archive</h2>
          <span className="eyebrow">Numbered & signed</span>
        </div>

        <div className="space-y-10">
          {prints.map((p) => (
            <article key={p.title}>
              <div className="overflow-hidden rounded-md bg-muted aspect-[4/5]">
                <img src={p.src} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold tracking-tight">{p.title}</h3>
                <span className="text-lg font-semibold">{p.price}</span>
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{p.spec}</div>
              <div className="mt-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">{p.ed}</div>
              <button className="mt-4 w-full pill pill-outline justify-center py-3.5 active:bg-foreground active:text-background">
                Add to cart
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section className="ink-section px-6 py-16">
        <div className="eyebrow text-white/50 mb-6">Book a session</div>
        <h2 className="display-lg">
          Tell us about <span className="text-coral italic font-serif">the moment.</span>
        </h2>
        <p className="mt-6 text-white/70 leading-relaxed">
          We respond within 24 hours with availability, a tailored quote and the next step. No templates, no rushing.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3">
          {services.map((s) => (
            <button
              key={s.name}
              onClick={() => setService(s.name)}
              className={`text-left rounded-lg border p-4 transition ${
                service === s.name
                  ? "border-coral bg-white/5"
                  : "border-white/15"
              }`}
            >
              <div className="text-sm font-semibold leading-tight">{s.name}</div>
              <div className="mt-1 text-xs text-white/55">{s.from}</div>
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="mt-10 space-y-5"
        >
          <Field label="Your name">
            <input required type="text" className="w-full bg-transparent border-b border-white/25 py-3 focus:border-coral focus:outline-none text-white placeholder-white/40" />
          </Field>
          <Field label="Email">
            <input required type="email" className="w-full bg-transparent border-b border-white/25 py-3 focus:border-coral focus:outline-none text-white" />
          </Field>
          <Field label="Service">
            <input readOnly value={service} className="w-full bg-transparent border-b border-white/25 py-3 text-white" />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Preferred date">
              <input type="date" className="w-full bg-transparent border-b border-white/25 py-3 text-white" />
            </Field>
            <Field label="Preferred time">
              <input type="time" className="w-full bg-transparent border-b border-white/25 py-3 text-white" />
            </Field>
          </div>
          <Field label="Tell us more">
            <textarea rows={3} className="w-full bg-transparent border-b border-white/25 py-3 focus:border-coral focus:outline-none text-white resize-none" />
          </Field>

          <button type="submit" className="pill pill-coral w-full justify-center py-4 mt-4 text-base">
            {sent ? <>Sent <Check className="w-4 h-4" /></> : <>Request booking <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>
      </section>

      <Footer />
    </div>
  );
}
