"use client";

import React from "react";
import Image from "next/image";
import { MaskReveal } from "@/src/components/TextChoreography";

const documents = [
  { title: "Whitepaper — In Preparation", description: "The final whitepaper will be published after legal structuring and asset verification.", badge: "Coming Soon" },
  { title: "Project Overview", description: "A preliminary project overview describing the proposed gemstone tokenization infrastructure.", badge: "In Development" },
  { title: "Verification & Custody", description: "Framework placeholders for verification, custody and legal documentation.", badge: "Draft" },
  { title: "Risk Disclosure", description: "Proposed risk and limitations disclosures for pre-launch information.", badge: "Published" },
];

export function DocumentationCenter() {
  return (
    <section id="documents" className="relative min-h-screen overflow-hidden px-6 py-24 md:py-32">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute right-10 bottom-16 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <MaskReveal direction="up" className="mb-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">Documentation Centre</h2>
        </MaskReveal>
        <MaskReveal direction="up" delay={0.1} className="mx-auto mb-12 max-w-3xl text-center text-lg text-white/70 md:text-xl">
          A centralized location for proposed documentation categories, publication status, and preparatory guidance. No final documents are published at this stage.
        </MaskReveal>

        <div className="vintage-image-frame mb-8">
          <Image src="/GemReserve_Complete_Visual_Assets/11_documents_books/gemreserve_whitepaper_closed_book_transparent.png" alt="Gem Reserve whitepaper" width={1254} height={1254} className="vintage-image-solid h-72 w-full object-contain opacity-95 md:h-[28rem]" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {documents.map((doc) => (
            <MaskReveal key={doc.title} direction="up" delay={0.08}>
              <div className="luxury-surface rounded-[20px] p-8">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-white">{doc.title}</h3>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-300">{doc.badge}</span>
                </div>
                <p className="text-white/70">{doc.description}</p>
              </div>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
