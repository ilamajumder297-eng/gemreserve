"use client";

import React from "react";
import Image from "next/image";
import { MaskReveal } from "@/src/components/TextChoreography";

const steps = [
  "Register interest and receive project updates through the pre-launch waitlist.",
  "Review the proposed gemstone tokenization model and documentation framework.",
  "Monitor the development of verification, custody and legal structures.",
  "Prepare for jurisdiction-specific eligibility and compliance requirements.",
  "Receive updates when the project advances toward formal publication and next steps.",
];

export function ProposedProcess() {
  return (
    <section id="how-it-works" className="relative min-h-screen overflow-hidden px-6 py-24 md:py-32">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute right-10 bottom-16 h-72 w-72 rounded-full bg-[#C98A16]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <MaskReveal direction="up" className="mb-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">Proposed Model & Process</h2>
        </MaskReveal>
        <MaskReveal direction="up" delay={0.1} className="mx-auto mb-12 max-w-3xl text-center text-lg text-white/70 md:text-xl">
          Gem Reserve is being developed as a pre-launch institutional platform for project information and interest registration. This website is not an active token offering or investment platform.
        </MaskReveal>

        <div className="vintage-image-frame mb-8">
          <Image src="/GemReserve_Complete_Visual_Assets/14_backgrounds/png/gold_node_network.png" alt="Gold network visual" width={1920} height={1080} className="vintage-image h-36 w-full object-cover opacity-70 md:h-48" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {steps.map((step, index) => (
            <MaskReveal key={step} direction={index % 2 === 0 ? "left" : "right"} delay={0.08 * index}>
              <div className="luxury-surface rounded-[20px] p-8 backdrop-blur-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[12px] border border-[#D89A2B]/45 bg-[#E3B04B]/10 text-lg font-semibold text-[#E3B04B]">
                  {index + 1}
                </div>
                <p className="text-base leading-relaxed text-white/80">{step}</p>
              </div>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
