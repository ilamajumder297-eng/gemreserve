"use client";

import React from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function TermsOfUsePage() {
  return (
    <PageShell>
      <PageHero
        label="Terms"
        title="Terms of Use"
        description="The terms governing use of this pre-launch informational platform."
        accent="amber"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">Terms of Use</h1>
            <p className="text-white/70">Please read these terms carefully before using this website</p>
          </MaskReveal>

          <div className="space-y-8 text-white/80">
            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">1. Acceptance of Terms</h2>
                <p className="leading-relaxed">
                  By accessing and using this website, you accept and agree to be bound by these Terms of Use. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">2. Pre-Launch Disclaimer</h2>
                <p className="leading-relaxed">
                  Gem Reserve is currently in development and pre-launch stage. No tokens are being offered or sold. This website is provided for information and interest registration only. All information about proposed features, frameworks, and future offerings is preliminary and subject to significant change.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">3. No Investment Advice</h2>
                <p className="leading-relaxed">
                  This website does not constitute investment advice or an offer to sell securities. Nothing on this website should be considered a recommendation to buy or sell any asset. Consult qualified financial, legal, and tax advisors before making any investment decisions.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">4. Illustrative Information</h2>
                <p className="leading-relaxed">
                  All asset examples, valuations, pricing, and feature descriptions on this website are preliminary, illustrative, and for demonstration purposes only. They do not represent actual verified assets, confirmed capabilities, or guarantees of future offerings.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">5. Waitlist Registration</h2>
                <p className="mb-4 leading-relaxed">Registration on the Gem Reserve waitlist:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Does NOT constitute an investment or token purchase</li>
                  <li>Does NOT reserve any future allocation or price</li>
                  <li>Does NOT guarantee participation in any future offering</li>
                  <li>Is subject to verification, KYC/KYB, and jurisdiction eligibility</li>
                  <li>Is non-binding and can be withdrawn at any time</li>
                </ul>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">6. Jurisdictional Restrictions</h2>
                <p className="leading-relaxed">
                  Gem Reserve does not intend to offer tokens to residents of the European Union or European Economic Area. By using this website or joining the waitlist, you represent that you are not a resident of the EU or EEA.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">7. Limitation of Liability</h2>
                <p className="leading-relaxed">
                  Gem Reserve and its operators provide this website &quot;as-is&quot; without warranties of any kind. To the maximum extent permitted by law, Gem Reserve disclaims all liability for any direct, indirect, incidental, or consequential damages arising from your use of this website or reliance on its contents.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">8. Changes to Terms</h2>
                <p className="leading-relaxed">
                  Gem Reserve reserves the right to modify these Terms of Use at any time. Changes will be effective immediately upon posting. Your continued use of the website after changes constitutes acceptance of the modified terms.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">9. Governing Law</h2>
                <p className="leading-relaxed">
                  These Terms of Use are governed by and construed in accordance with the laws of Switzerland, and you irrevocably submit to the exclusive jurisdiction of the courts of Switzerland.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up" className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-6">
              <p className="text-sm text-amber-100">
                <strong>Last updated:</strong> July 2026. For questions about these terms, please contact hello@gemreserve.io
              </p>
            </MaskReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
