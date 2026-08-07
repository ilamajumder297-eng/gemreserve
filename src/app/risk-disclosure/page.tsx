"use client";

import React from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function RiskDisclosurePage() {
  return (
    <PageShell>
      <PageHero
        label="Risk Disclosure"
        title="Important risk information"
        description="Critical pre-launch disclosure of regulatory, market, and custody risks associated with Gem Reserve."
        accent="rose"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-rose-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">Risk Disclosure</h1>
            <p className="text-white/70">Important information about Gem Reserve</p>
          </MaskReveal>

          <div className="space-y-8 text-white/80">
            <MaskReveal direction="up" className="bg-rose-900/20 border border-rose-500/40 rounded-lg p-6">
              <p className="text-lg font-semibold text-rose-200 mb-4">Pre-Launch Status</p>
              <p className="leading-relaxed">
                Gem Reserve is currently in development and has not yet completed Swiss corporate formation. No tokens are being offered or sold. This is a pre-launch institutional platform for interest registration only.
              </p>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">1. Regulatory Risk</h2>
                <p className="leading-relaxed">
                  The gemstone tokenization industry is subject to evolving regulations. Future regulatory requirements may affect the viability or terms of any eventual offering. Legal structuring and compliance frameworks are subject to final review and may change significantly.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">2. Technology Risk</h2>
                <p className="leading-relaxed">
                  Any future blockchain-based implementation carries technology risks including smart contract vulnerabilities, network disruptions, and evolving standards. No technology is guaranteed to function as intended.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">3. Market Risk</h2>
                <p className="leading-relaxed">
                  Gemstone valuations can be volatile and are subject to market conditions, supply and demand, and appraisal uncertainties. Historical performance does not guarantee future results.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">4. Custody and Operational Risk</h2>
                <p className="leading-relaxed">
                  Proposed custody arrangements are not yet finalized. Physical gemstones carry risks including theft, loss, damage, insurance gaps, and custody provider failures.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">5. Liquidity Risk</h2>
                <p className="leading-relaxed">
                  Any future tokens may have limited liquidity and trading opportunities. You may not be able to sell your holdings quickly or at desired prices.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">6. Platform Risk</h2>
                <p className="leading-relaxed">
                  The proposed platform, infrastructure, and custody arrangements are not yet operational or fully tested. All current information is illustrative and subject to significant change.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">7. No Investment Promise</h2>
                <p className="leading-relaxed">
                  Registration on the waitlist does not guarantee participation in any future offering, allocation of tokens, or returns on investment. Gem Reserve makes no representation about future profitability or value.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">8. Jurisdictional Restrictions</h2>
                <p className="leading-relaxed">
                  Gem Reserve does not intend to offer tokens to residents of the European Union or European Economic Area. Future offerings will be subject to jurisdiction-specific restrictions and eligibility verification.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up" className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-6">
              <p className="text-sm text-amber-100">
                <strong>Disclaimer:</strong> This disclosure is provided for informational purposes only and does not constitute investment advice. Please conduct your own research and consult with qualified legal, financial, and tax advisors before making any investment decisions.
              </p>
            </MaskReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
