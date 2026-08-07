"use client";

import React from "react";
import Image from "next/image";
import { MaskReveal } from "@/src/components/TextChoreography";

const gems = [
  { name: "Aquamarine", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/aquamarine_emerald_cut_pale_blue_transparent.png", carats: "2.70 ct", indicativePrice: "€5,278/ct", totalIndicative: "€14,250", status: "Illustrative" },
  { name: "Blue Sapphire", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/blue_sapphire_oval_transparent.png", carats: "3.20 ct", indicativePrice: "€7,781/ct", totalIndicative: "€24,900", status: "Illustrative" },
  { name: "Padparadscha Sapphire", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/pink_sapphire_oval_transparent.png", carats: "0.95 ct", indicativePrice: "€9,895/ct", totalIndicative: "€9,400", status: "Illustrative" },
  { name: "Burmese Ruby", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/ruby_cushion_deep_red_transparent.png", carats: "2.10 ct", indicativePrice: "€8,857/ct", totalIndicative: "€18,600", status: "Illustrative" },
  { name: "Colombian Emerald", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/emerald_emerald_cut_transparent.png", carats: "1.50 ct", indicativePrice: "€7,800/ct", totalIndicative: "€11,700", status: "Illustrative" },
  { name: "Spinel", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/spinel_cushion_red_transparent.png", carats: "1.30 ct", indicativePrice: "€6,846/ct", totalIndicative: "€8,900", status: "Illustrative" },
  { name: "Pink Diamond", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/pink_sapphire_oval_transparent.png", carats: "0.85 ct", indicativePrice: "€26,000/ct", totalIndicative: "€22,100", status: "Illustrative" },
  { name: "Alexandrite", image: "/GemReserve_Complete_Visual_Assets/04_gems_rough/natural_rough_alexandrite_cluster_transparent.png", carats: "1.80 ct", indicativePrice: "€17,500/ct", totalIndicative: "€31,500", status: "Illustrative" },
  { name: "Garnet Collection", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/tsavorite_garnet_round_vivid_green_transparent.png", carats: "12.00 ct", indicativePrice: "€1,350/ct", totalIndicative: "€16,200", status: "Illustrative" },
  { name: "Ruby", image: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/ruby_cushion_deep_red_transparent.png", carats: "2.10 ct", indicativePrice: "€8,286/ct", totalIndicative: "€17,400", status: "Illustrative" },
];

export function AvailableGemLots() {
  return (
    <section id="assets" className="relative min-h-screen overflow-hidden px-6 py-24 md:py-32">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-900/20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <MaskReveal direction="up" className="mb-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">Illustrative Asset Examples</h2>
        </MaskReveal>
        <MaskReveal direction="up" delay={0.08} className="mx-auto mb-10 max-w-3xl text-center text-lg text-white/70 md:text-xl">
          These examples demonstrate the proposed format for Gem Reserve asset presentation. Preliminary illustrative information only — subject to independent verification and valuation. Not offered for sale.
        </MaskReveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {gems.map((gem, index) => (
            <MaskReveal key={gem.name} direction={index % 2 === 0 ? "left" : "right"} delay={0.05 * index}>
              <div className="luxury-surface group rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E3B04B]">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="vintage-image-frame relative h-16 w-16 shrink-0">
                      <Image src={gem.image} alt={gem.name} fill className="vintage-image-solid object-contain" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{gem.name}</h3>
                      <p className="text-sm text-white/50">Certified lot</p>
                    </div>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] ${gem.status === "Flagship" ? "bg-amber-400/20 text-amber-300" : gem.status === "Reserved" ? "bg-rose-500/15 text-rose-300" : "bg-emerald-500/15 text-emerald-300"}`}>
                    {gem.status}
                  </span>
                </div>

                <div className="space-y-2 border-t border-white/10 pt-4 text-sm text-white/70">
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Carat Weight</span>
                    <span className="font-medium text-white">{gem.carats}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Indicative Price/ct</span>
                    <span className="font-medium text-white">{gem.indicativePrice}</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-2 mt-2">
                    <span className="text-white/50">Total Indicative Value</span>
                    <span className="font-semibold text-amber-300">{gem.totalIndicative}</span>
                  </div>
                  <p className="text-xs text-white/40 italic pt-2">Preliminary illustrative - subject to verification</p>
                </div>
              </div>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
