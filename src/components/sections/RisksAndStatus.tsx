"use client";

import React from "react";
import { MaskReveal } from "@/src/components/TextChoreography";

const risks = [
  "This website is for informational purposes only and does not constitute an offer or solicitation.",
  "No gemstone token offering is currently available, and no purchases may be made through this platform.",
  "Asset values, custody arrangements and tokenization structures are proposed and subject to final verification.",
  "Jurisdictional restrictions and eligibility controls are under development and are subject to legal confirmation.",
  "Registration on the waitlist does not guarantee participation in any future offering.",
];

export function RisksAndStatus() {
  return (
    <section id="risk" className="relative min-h-screen overflow-hidden px-6 py-24 md:py-32">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute left-10 top-16 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute right-10 bottom-16 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <MaskReveal direction="up" className="mb-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">Risks, Limitations & Status</h2>
        </MaskReveal>
        <MaskReveal direction="up" delay={0.1} className="mx-auto mb-12 max-w-3xl text-center text-lg text-white/70 md:text-xl">
          The information presented here is preliminary and subject to confirmation by Gem Reserve and its future legal, operational and custody partners.
        </MaskReveal>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_0.7fr]">
          <MaskReveal direction="left">
            <div className="rounded-[1.75rem] border border-white/10 bg-[#131313]/90 p-8 shadow-[0_0_35px_rgba(255,255,255,0.05)]">
              <h3 className="mb-6 text-2xl font-semibold text-white">Key Limitations</h3>
              <ul className="space-y-4 text-white/70">
                {risks.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MaskReveal>

          <MaskReveal direction="right">
            <div className="rounded-[1.75rem] border border-white/10 bg-[#121212]/90 p-8 shadow-[0_0_35px_rgba(255,255,255,0.05)]">
              <h3 className="mb-6 text-2xl font-semibold text-white">Corporate Development Status</h3>
              <div className="space-y-4 text-white/75">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Formation Status</p>
                  <p>Swiss corporate formation in progress.</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Legal Structure</p>
                  <p>Final legal and custody arrangements are pending.</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Project Role</p>
                  <p>Pre-launch institutional project-interest registration platform.</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-amber-300">Publication Status</p>
                  <p>Content is subject to final approval and independent verification.</p>
                </div>
              </div>
            </div>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
