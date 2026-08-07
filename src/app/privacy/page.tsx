"use client";

import React from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        label="Privacy"
        title="Privacy Policy"
        description="How Gem Reserve manages personal data during the pre-launch phase."
        accent="sky"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-white/70">Last updated: July 2026</p>
          </MaskReveal>

          <div className="space-y-8 text-white/80">
            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">1. Introduction</h2>
                <p className="leading-relaxed">
                  Gem Reserve (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;, or &quot;Company&quot;) operates this website. This Privacy Policy explains our data handling practices and your privacy rights.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">2. Information We Collect</h2>
                <p className="mb-4 leading-relaxed">We collect information you provide directly, including:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name, email address, country of residence</li>
                  <li>Enquiry type (individual or institutional)</li>
                  <li>Communication preferences</li>
                  <li>Contact form submissions</li>
                </ul>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">3. How We Use Your Information</h2>
                <p className="mb-4 leading-relaxed">We use collected information to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Manage your waitlist registration</li>
                  <li>Send project updates (with your consent)</li>
                  <li>Respond to your inquiries</li>
                  <li>Improve our website and services</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">4. Data Security</h2>
                <p className="leading-relaxed">
                  We implement appropriate security measures to protect your personal data. However, no online platform is completely secure. We encourage you to use strong passwords and protect your account information.
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">5. Your Rights</h2>
                <p className="mb-4 leading-relaxed">Depending on your jurisdiction, you may have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Withdraw consent for communications</li>
                  <li>Data portability</li>
                </ul>
              </div>
            </MaskReveal>

            <MaskReveal direction="up">
              <div>
                <h2 className="text-2xl font-semibold mb-4 text-white">6. Contact Us</h2>
                <p className="leading-relaxed">
                  For privacy-related inquiries, please contact us at hello@gemreserve.io
                </p>
              </div>
            </MaskReveal>

            <MaskReveal direction="up" className="border-t border-white/10 pt-8">
              <div className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-6">
                <p className="text-sm text-amber-100">
                  <strong>Pre-Launch Notice:</strong> Gem Reserve is currently in development. This Privacy Policy is provided for information purposes. The final privacy and data protection terms may be updated as the platform develops and legal structures are finalized.
                </p>
              </div>
            </MaskReveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
