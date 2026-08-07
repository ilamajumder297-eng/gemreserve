"use client";

import React from "react";
import Image from "next/image";
import { MaskReveal } from "@/src/components/TextChoreography";

const verificationItems = [
  "Independent gemological certification and provenance documentation.",
  "Country-of-residence capture and jurisdiction-specific disclosures.",
  "Nationality and current-location support when legally required.",
  "Eligibility checks, sanctions screening and approval workflows.",
  "Framework designed for jurisdictional controls and geographic restrictions.",
];

const custodyItems = [
  "Proposed professional custody arrangements with secure storage.",
  "Insurance framework for gemstones subject to final confirmation.",
  "Custody records and asset segregation designed for institutional standards.",
  "Documented custody status and chain-of-custody traceability.",
  "Pending operational and legal verification before implementation.",
];

export function VerificationCustody() {
  return (
    <section id="verification" className="relative min-h-screen overflow-hidden px-6 py-24 md:py-32">
      <span id="custody" className="absolute -top-32" />
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute right-10 bottom-20 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <MaskReveal direction="up" className="mb-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">Verification & Custody Framework</h2>
        </MaskReveal>
        <MaskReveal direction="up" delay={0.1} className="mx-auto mb-14 max-w-3xl text-center text-lg text-white/70 md:text-xl">
          The proposed model includes independent verification and custody frameworks that are subject to final legal, operational and regulatory approval.
        </MaskReveal>

        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="vintage-image-frame lg:col-span-2">
            <Image src="/GemReserve_Complete_Visual_Assets/05_vaults_custody/open_vault_multigem_collection_wide.png" alt="Open gemstone vault" width={1666} height={944} className="vintage-image-solid h-[22rem] w-full object-contain opacity-90 md:h-[32rem]" />
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <MaskReveal direction="left">
            <div className="luxury-surface rounded-[20px] p-8">
              <div className="mb-6 flex items-center gap-3 text-amber-300">
                <Image src="/GemReserve_Complete_Visual_Assets/09_icons/common/shield_check.svg" alt="" width={48} height={48} className="h-12 w-12" />
                <h3 className="text-2xl font-semibold">Proposed Verification</h3>
              </div>
              <ul className="space-y-4 text-white/70">
                {verificationItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MaskReveal>

          <MaskReveal direction="right">
            <div className="luxury-surface rounded-[20px] p-8">
              <div className="mb-6 flex items-center gap-3 text-amber-300">
                <Image src="/GemReserve_Complete_Visual_Assets/09_icons/common/secure_vault.svg" alt="" width={48} height={48} className="h-12 w-12" />
                <h3 className="text-2xl font-semibold">Proposed Custody</h3>
              </div>
              <ul className="space-y-4 text-white/70">
                {custodyItems.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
