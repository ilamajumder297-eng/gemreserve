"use client";

import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";
import { PageVisual } from "@/src/components/PageVisual";

const cards = [
  { title: "Certification", description: "Detailed certification records for garnet collection.", type: "Certification" },
  { title: "Valuation", description: "Indicative valuation details and pricing context for garnet collection.", type: "Valuation" },
  { title: "Custody", description: "Custody and storage status for garnet collection.", type: "Custody" },
  { title: "Digital Passport", description: "Digital passport and provenance record for garnet collection.", type: "Digital Passport" },
];

export default function GarnetCollectionAssetPage() {
  return (
    <PageShell>
      <PageHero
        label="Asset Profile"
        title="Garnet Collection"
        description="A curated garnet collection profile with multiple gemstone assets, verification cards, custody, and registry details."
        accent="sky"
      />

      <section className="relative overflow-hidden px-6 py-24 md:px-10">
        <div className="relative mx-auto max-w-7xl space-y-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-white/10 bg-[#111111]/95 p-8 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                <p className="text-lg leading-relaxed text-white/70">A curated garnet collection profile with multiple gemstone assets, verification cards, custody, and registry details.</p>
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

            <PageVisual title="Garnet Collection" caption="Imaginary asset profile visual for garnet collection." />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
