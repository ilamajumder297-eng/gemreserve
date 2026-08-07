"use client";

import { PageHero } from "@/src/components/PageHero";
import { PageShell } from "@/src/components/PageShell";
import { PageVisual } from "@/src/components/PageVisual";
import { SectionCards } from "@/src/components/SectionCards";

const pageProfiles = [
  {
    match: ["technology", "platform", "tokenization"],
    brief: "The digital infrastructure layer connecting asset records, provenance data, controlled participation, and future tokenized workflows.",
    cards: ["System architecture", "Provenance records", "Access controls", "Future integrations"],
    details: ["Digital records are designed to remain connected to the underlying gemstone and its documentation.", "Structured workflows support review by operators, service providers, and eligible participants.", "Implementation remains subject to technical, legal, and operational confirmation."],
  },
  {
    match: ["custody", "reserve", "vault"],
    brief: "A custody-led operating model for secure storage, asset segregation, documented chain of custody, and reserve transparency.",
    cards: ["Secure storage", "Asset segregation", "Insurance review", "Reserve reporting"],
    details: ["Physical assets are intended to remain identifiable throughout the custody lifecycle.", "Custody records and supporting evidence are designed for institutional review.", "Final providers, locations, insurance, and operating procedures remain subject to confirmation."],
  },
  {
    match: ["identity", "compliance", "jurisdiction", "access"],
    brief: "A controlled access framework for identity review, eligibility checks, jurisdictional controls, and responsible participation.",
    cards: ["Identity review", "Eligibility controls", "Jurisdiction mapping", "Disclosure workflows"],
    details: ["Access pathways can be adapted to residence, nationality, location, and applicable restrictions.", "Screening and approval steps are designed to support documented decisions.", "The final control environment will depend on legal advice and operating jurisdiction."],
  },
  {
    match: ["document", "whitepaper", "knowledge", "news"],
    brief: "A structured documentation centre for technical materials, legal disclosures, verification evidence, and project updates.",
    cards: ["Technical materials", "Legal disclosures", "Asset evidence", "Publication status"],
    details: ["Documents are organized around the information participants need to evaluate the proposed framework.", "Publication status makes clear which materials are illustrative, in preparation, or final.", "No document should be treated as an offer or investment advice unless expressly stated."],
  },
  {
    match: ["redemption", "participation", "investor", "token acquisition"],
    brief: "A proposed participant journey from eligibility and information review through controlled participation and future redemption pathways.",
    cards: ["Participant journey", "Eligibility review", "Asset selection", "Redemption pathway"],
    details: ["Participants are expected to receive clear information before any future action becomes available.", "Every pathway depends on the asset, jurisdiction, provider, and final legal structure.", "The platform is pre-launch and does not currently offer tokens or investments."],
  },
];

const defaultProfile = {
  brief: "GemReserve is building a trusted institutional framework for verified gemstone assets, secure custody, and transparent digital participation.",
  cards: ["Institutional overview", "Verified assets", "Transparent records", "Next steps"],
  details: ["The platform connects physical gemstone evidence with structured digital information.", "Independent verification, professional custody, and clear disclosures are central to the proposed model.", "All launch, offering, and operating details remain subject to final confirmation."],
};

function getPageProfile(label: string) {
  const searchable = label.toLowerCase();
  return pageProfiles.find((profile) => profile.match.some((term) => searchable.includes(term))) ?? defaultProfile;
}

export function GenericContentPage({
  label,
  title,
  accent,
}: {
  label: string;
  title: string;
  accent: "amber" | "emerald" | "sky" | "rose" | "violet" | "indigo";
}) {
  const profile = getPageProfile(`${label} ${title}`);
  const cards = profile.cards.map((cardTitle, index) => ({
    title: cardTitle,
    description: profile.details[index % profile.details.length],
    type: ["Overview", "Purpose", "Key Benefits", "Next Steps"][index],
  }));

  return (
    <PageShell>
      <PageHero
        label={label}
        title={title}
        description="A standardized overview of GemReserve platform features, asset participation, and trusted delivery for marketplace participants."
        accent={accent}
      />

      <section className="relative overflow-hidden px-6 py-24 md:px-10">
        <div className="relative mx-auto max-w-7xl space-y-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="space-y-8">
              <div className="luxury-surface rounded-[20px] p-8 md:p-10">
                <p className="mb-4 text-xs uppercase tracking-[0.32em] text-[#E3B04B]">Institutional brief</p>
                <p className="text-xl leading-relaxed text-white/80 md:text-2xl">{profile.brief}</p>
              </div>
              <SectionCards cards={cards} />
            </div>

            <PageVisual title={title} caption={`${label} visual reference from the Gem Reserve asset library.`} />
          </div>

          <section className="border-y border-[#D89A2B]/20 py-16">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="mb-4 text-xs uppercase tracking-[0.32em] text-[#E3B04B]">Operating model</p>
                <h2 className="text-4xl font-semibold text-white md:text-5xl">Designed for evidence, control, and clarity.</h2>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {profile.details.map((detail, index) => (
                  <div key={detail} className="luxury-surface rounded-[16px] p-6">
                    <p className="mb-5 text-2xl font-semibold text-[#E3B04B]">0{index + 1}</p>
                    <p className="text-sm leading-7 text-white/70">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs uppercase tracking-[0.32em] text-[#E3B04B]">Implementation sequence</p>
                <h2 className="text-4xl font-semibold text-white md:text-5xl">A measured path toward publication.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-white/60">The sequence is illustrative and will evolve as legal, operational, custody, and technology workstreams are confirmed.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-4">
              {["Define scope", "Verify evidence", "Confirm controls", "Publish updates"].map((step, index) => (
                <div key={step} className="flex items-center gap-4 border-t border-[#D89A2B]/45 py-5">
                  <span className="text-2xl font-semibold text-[#E3B04B]">0{index + 1}</span>
                  <span className="text-sm uppercase tracking-[0.16em] text-white/75">{step}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </PageShell>
  );
}
