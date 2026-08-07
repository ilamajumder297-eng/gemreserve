"use client";

import React from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function ProposedFrameworksPage() {
  return (
    <PageShell>
      <PageHero
        label="Frameworks"
        title="Proposed tokenization, custody and verification frameworks"
        description="An overview of the planned architecture for gemstones, custody, verification, and potential redemption workflows."
        accent="emerald"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">Proposed Frameworks</h1>
            <p className="text-white/70">The architecture of gemstone tokenization - subject to final legal review</p>
          </MaskReveal>

          <MaskReveal direction="up" className="mb-12 bg-amber-900/20 border border-amber-500/30 rounded-lg p-6">
            <p className="text-amber-100 text-center">
              All frameworks described below are PROPOSED and SUBJECT TO FINAL LEGAL, REGULATORY, AND OPERATIONAL CONFIRMATION
            </p>
          </MaskReveal>

          <div className="space-y-12 text-white/80">
            <MaskReveal direction="up">
              <div className="border border-white/10 rounded-lg p-8 bg-[#161616]/50">
                <h2 className="text-2xl font-semibold mb-4 text-white">1. Proposed Verification Framework</h2>
                <p className="mb-4 leading-relaxed">
                  The verification framework describes how Gem Reserve proposes to establish and maintain the authenticity and specifications of gemstones.
                </p>
                <div className="space-y-3">
                  <p className="text-sm"><strong>Proposed components:</strong></p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Independent gemological laboratory certification</li>
                    <li>Comprehensive documentation of stone specifications</li>
                    <li>Digital asset records with certification references</li>
                    <li>Re-verification procedures at defined intervals</li>
                    <li>Immutable audit trail of all verification events</li>
                  </ul>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">Status: Framework in development - pending legal and operational finalization</p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div className="border border-white/10 rounded-lg p-8 bg-[#161616]/50">
                <h2 className="text-2xl font-semibold mb-4 text-white">2. Proposed Custody Framework</h2>
                <p className="mb-4 leading-relaxed">
                  The custody framework describes how Gem Reserve proposes to securely store and maintain gemstones.
                </p>
                <div className="space-y-3">
                  <p className="text-sm"><strong>Proposed components:</strong></p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Professional vault storage with insurance</li>
                    <li>Qualified custodian arrangements (pending finalization)</li>
                    <li>Secure asset tracking and reconciliation</li>
                    <li>Regular custody audits and verification</li>
                    <li>Transparent reporting on custodial status</li>
                  </ul>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">Status: Arrangements being negotiated - not yet finalized</p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div className="border border-white/10 rounded-lg p-8 bg-[#161616]/50">
                <h2 className="text-2xl font-semibold mb-4 text-white">3. Proposed Tokenization Framework</h2>
                <p className="mb-4 leading-relaxed">
                  The tokenization framework describes the proposed technical architecture for representing gemstone ownership.
                </p>
                <div className="space-y-3">
                  <p className="text-sm"><strong>Proposed components:</strong></p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Blockchain-based asset representation (pending blockchain selection)</li>
                    <li>Smart contract architecture for token issuance and management</li>
                    <li>Fractional ownership token structure</li>
                    <li>Digital wallet integration</li>
                    <li>Transfer restrictions and compliance controls</li>
                  </ul>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">Status: Technical design in progress - pending legal and regulatory review</p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div className="border border-white/10 rounded-lg p-8 bg-[#161616]/50">
                <h2 className="text-2xl font-semibold mb-4 text-white">4. Proposed Redemption Framework</h2>
                <p className="mb-4 leading-relaxed">
                  The redemption framework describes how token holders may propose to redeem physical gemstones.
                </p>
                <div className="space-y-3">
                  <p className="text-sm"><strong>Proposed process:</strong></p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Token holder submits redemption request</li>
                    <li>Custody provider verifies gemstone possession and status</li>
                    <li>Redemption authorization and insurance coordination</li>
                    <li>Secure logistics and delivery</li>
                    <li>Final authentication and transfer of physical asset</li>
                  </ul>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">Status: Framework proposed - final terms subject to legal review and custody arrangements</p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div className="border border-white/10 rounded-lg p-8 bg-[#161616]/50">
                <h2 className="text-2xl font-semibold mb-4 text-white">5. Proposed Compliance Framework</h2>
                <p className="mb-4 leading-relaxed">
                  The compliance framework describes how Gem Reserve proposes to meet regulatory and jurisdictional requirements.
                </p>
                <div className="space-y-3">
                  <p className="text-sm"><strong>Proposed components:</strong></p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Jurisdiction eligibility verification</li>
                    <li>KYC/KYB verification procedures</li>
                    <li>Sanctions screening and AML compliance</li>
                    <li>Permitted/restricted jurisdiction lists</li>
                    <li>Nationality and residency documentation</li>
                    <li>Geographic transfer restrictions</li>
                  </ul>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">Status: Under legal review - final compliance architecture pending regulatory consultation</p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div className="border border-white/10 rounded-lg p-8 bg-[#161616]/50">
                <h2 className="text-2xl font-semibold mb-4 text-white">6. Proposed Governance Structure</h2>
                <p className="mb-4 leading-relaxed">
                  The governance structure describes the proposed legal, operational, and technical management of the platform.
                </p>
                <div className="space-y-3">
                  <p className="text-sm"><strong>Proposed arrangements:</strong></p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Swiss-registered corporate entity</li>
                    <li>Professional board and advisory structure (pending)</li>
                    <li>Third-party custody separation</li>
                    <li>Independent verification protocols</li>
                    <li>Regular audit and compliance review</li>
                  </ul>
                </div>
                <p className="text-xs text-white/50 mt-4 italic">Status: Corporate formation in progress</p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up" className="bg-rose-900/20 border border-rose-500/30 rounded-lg p-6">
              <p className="text-sm text-rose-100">
                <strong>Critical Disclaimer:</strong> All frameworks presented above are PROPOSED and have NOT YET BEEN IMPLEMENTED. They are subject to material change based on legal review, regulatory requirements, operational feasibility, and final business decisions. No framework should be interpreted as a guarantee or commitment. No tokens are currently being offered or sold.
              </p>
            </MaskReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
