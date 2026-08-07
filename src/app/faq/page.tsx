"use client";

import React, { useState } from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

const faqs = [
  {
    question: "What is Gem Reserve?",
    answer: "Gem Reserve is a pre-launch platform in development that aims to create infrastructure for gemstone tokenization. We are currently registering interest and communicating our proposed model. No tokens are being offered or sold at this time.",
  },
  {
    question: "Is Gem Reserve currently operational?",
    answer: "No. Gem Reserve is in pre-launch development. Swiss corporate formation, legal structuring, asset verification, custody arrangements, and technical implementation are all ongoing. This website is for information and interest registration only.",
  },
  {
    question: "What does the waitlist mean?",
    answer: "Joining the waitlist registers your interest in Gem Reserve and means you wish to receive project updates. Waitlist registration does NOT constitute an investment, token purchase, asset reservation, or entitlement to participate in any future offering.",
  },
  {
    question: "Will I be guaranteed a chance to invest?",
    answer: "No. Waitlist registration does not guarantee participation in any future offering. Any future availability will be subject to final legal structure, offering documentation, jurisdictional eligibility, KYC/KYB, sanctions screening, and individual approval.",
  },
  {
    question: "Which jurisdictions will be supported?",
    answer: "Gem Reserve does not intend to offer tokens to residents of the EU or EEA. Other jurisdictions are subject to final legal review. You will need to verify your jurisdiction eligibility before any future offering.",
  },
  {
    question: "When will tokens be available?",
    answer: "We have not announced a timeline. The project is in active development. Tokens will only become available after completion of corporate formation, legal structuring, asset verification, custody arrangements, and comprehensive testing. No launch date has been set.",
  },
  {
    question: "What information on this site is illustrative?",
    answer: "All asset examples, valuations, and feature descriptions on this site are preliminary, illustrative, and subject to independent verification. They do not represent verified assets or confirmed operational capabilities.",
  },
  {
    question: "Who is Gem Reserve managed by?",
    answer: "Gem Reserve is a Swiss company in formation. Corporate governance structure, management team, and advisory arrangements are being finalized.",
  },
  {
    question: "How will gemstones be stored?",
    answer: "Gem Reserve proposes to partner with professional custodians for secure vault storage. Specific custody arrangements and insurance are not yet finalized and remain subject to legal and operational review.",
  },
  {
    question: "Can I contact Gem Reserve?",
    answer: "Yes. Please use our contact form at hello@gemreserve.io with your inquiry. We aim to respond to legitimate inquiries.",
  },
];

export default function FAQPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <PageShell>
      <PageHero
        label="FAQ"
        title="Frequently Asked Questions"
        description="Answers to common questions about Gem Reserve’s pre-launch development, documentation, and tokenization model."
        accent="emerald"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-white/70">Common questions about Gem Reserve</p>
          </MaskReveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <MaskReveal key={index} direction="up">
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="w-full text-left rounded-lg border border-white/10 bg-[#161616]/50 p-6 transition-all hover:border-amber-400/40 hover:bg-[#161616]/80"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white pr-6">
                      {faq.question}
                    </h3>
                    <span className="shrink-0 text-amber-400 text-2xl">
                      {activeIndex === index ? "−" : "+"}
                    </span>
                  </div>

                  {activeIndex === index && (
                    <p className="mt-4 text-white/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </button>
              </MaskReveal>
            ))}
          </div>

          <MaskReveal direction="up" className="mt-12">
            <div className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-6 text-center">
              <p className="text-amber-100 text-sm">
                Can&apos;t find the answer you&apos;re looking for?{" "}
                <a href="/contact" className="text-amber-300 font-semibold hover:underline">
                  Contact us
                </a>
              </p>
            </div>
          </MaskReveal>
        </div>
      </section>
    </PageShell>
  );
}
