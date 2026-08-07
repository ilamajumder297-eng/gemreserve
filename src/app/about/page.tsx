"use client";

import React from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        label="About"
        title="About Gem Reserve"
        description="Building the infrastructure for gemstone tokenization with proposed custody, verification, and pre-launch access frameworks."
        accent="amber"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">About Gem Reserve</h1>
            <p className="text-white/70">Building the infrastructure for gemstone tokenization</p>
          </MaskReveal>

          <div className="space-y-8 text-white/80">
            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">Our Mission</h2>
                <p className="leading-relaxed">
                  Gem Reserve is developing infrastructure to bring transparency, fractional access, and professional custody to fine gemstones through proposed blockchain-based tokenization. We aim to create an institutional-grade platform that combines the permanence of physical gemstones with the accessibility and verifiability of digital technology.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">Pre-Launch Status</h2>
                <p className="mb-4 leading-relaxed">
                  Gem Reserve is currently in the development phase. Our Swiss corporate formation, legal structuring, asset verification, custody arrangements, and technical implementation are ongoing.
                </p>
                <p className="leading-relaxed">
                  This website serves as a pre-launch institutional platform designed to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
                  <li>Register public interest in the project</li>
                  <li>Provide insight into our proposed model</li>
                  <li>Communicate development progress</li>
                  <li>Collect information from interested parties</li>
                  <li>Deliver project updates as they become available</li>
                </ul>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">Our Approach</h2>
                <div className="space-y-4">
                  <div className="border-l-4 border-amber-400 pl-4">
                    <p className="font-semibold text-white mb-2">Transparency</p>
                    <p>Complete documentation of gemstone origin, certification, and history through independent verification.</p>
                  </div>
                  <div className="border-l-4 border-amber-400 pl-4">
                    <p className="font-semibold text-white mb-2">Institutional Grade</p>
                    <p>Built from inception with professional custody, insurance, and compliance frameworks.</p>
                  </div>
                  <div className="border-l-4 border-amber-400 pl-4">
                    <p className="font-semibold text-white mb-2">Compliance First</p>
                    <p>Designed to support jurisdictional restrictions, KYC/KYB, sanctions screening, and regulatory requirements.</p>
                  </div>
                  <div className="border-l-4 border-amber-400 pl-4">
                    <p className="font-semibold text-white mb-2">Verifiable</p>
                    <p>Proposed use of blockchain technology to create immutable audit trails and transparent provenance.</p>
                  </div>
                </div>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">Corporate Development</h2>
                <p className="mb-4 leading-relaxed">Current status:</p>
                <ul className="space-y-3">
                  <li className="flex gap-3">
                    <span className="text-amber-400">✓</span>
                    <span>Pre-launch platform development underway</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">→</span>
                    <span>Swiss corporate formation in progress</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">→</span>
                    <span>Legal structuring and financial arrangements being finalized</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">→</span>
                    <span>Asset verification and custody arrangements pending</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">→</span>
                    <span>Technical implementation in development</span>
                  </li>
                </ul>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">Geographic Focus</h2>
                <p className="leading-relaxed">
                  Gem Reserve is a Swiss-registered entity focused on European institutional investors. We do not intend to offer tokens to residents of the European Union or European Economic Area. Any future offerings will be subject to comprehensive jurisdiction-specific legal review.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up" className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-6">
              <p className="text-sm text-amber-100">
                <strong>Important:</strong> Gem Reserve is currently in development. No tokens are being offered or sold. Waitlist registration does not constitute an investment, token purchase, or entitlement to any future offering. All proposed features and timelines are subject to final legal, regulatory, and business review.
              </p>
            </MaskReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
