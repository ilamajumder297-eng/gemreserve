"use client";

import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";
import { PageVisual } from "@/src/components/PageVisual";

const cards = [
  { title: "Certification", description: "Detailed certification records for pink diamond.", type: "Certification" },
  { title: "Valuation", description: "Indicative valuation details and pricing context for pink diamond.", type: "Valuation" },
  { title: "Custody", description: "Custody and storage status for pink diamond.", type: "Custody" },
  { title: "Digital Passport", description: "Digital passport and provenance record for pink diamond.", type: "Digital Passport" },
];

export default function PinkDiamondAssetPage() {
  return (
    <PageShell>
      <PageHero
        label="Asset Profile"
        title="Pink Diamond"
        description="A luxury pink diamond asset profile with high-end verification, valuation, custody, and redemption planning."
        accent="rose"
      />

      <section className="relative overflow-hidden px-6 py-24 md:px-10">
        <div className="relative mx-auto max-w-7xl space-y-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-white/10 bg-[#111111]/95 p-8 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                <p className="text-lg leading-relaxed text-white/70">A luxury pink diamond asset profile with high-end verification, valuation, custody, and redemption planning.</p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {cards.map((card) => (
                  <div key={card.title} className="rounded-[2rem] border border-white/10 bg-[#111111]/95 p-6">
                    <p className="text-sm uppercase tracking-[0.28em] text-amber-300/80">{card.type}</p>
                    <h2 className="mt-4 text-xl font-semibold text-white">{card.title}</h2>
                    <p className="mt-3 text-sm leading-6 text-white/70">{card.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <PageVisual title="Pink Diamond" caption="Imaginary asset profile visual for pink diamond." />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
