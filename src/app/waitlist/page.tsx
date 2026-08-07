"use client";

import React, { useState } from "react";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function WaitlistPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "",
    enquiryType: "individual",
    interestRange: "interested",
    consentUpdates: false,
    privacyAgreement: false,
    notInvestment: false,
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verificationPending, setVerificationPending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, type } = e.target;
    const value =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.country) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    if (!formData.privacyAgreement || !formData.notInvestment) {
      setError("Please accept the required agreements to continue.");
      setLoading(false);
      return;
    }

    try {
      // In a real implementation, this would send to a secure backend
      // and trigger email verification
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setVerificationPending(true);
      setTimeout(() => {
        setSubmitted(true);
        setVerificationPending(false);
      }, 2000);
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageShell>
      <PageHero
        label="Waitlist"
        title="Join the Gem Reserve waitlist"
        description="Register your interest in the pre-launch gemstone tokenization platform."
        accent="sky"
      />
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="hero-orb absolute bottom-20 right-10 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-2xl w-full">
          <MaskReveal direction="up" className="mb-4 text-center">
            <h1 className="text-5xl font-bold mb-2 text-amber-300">Join the Waitlist</h1>
            <p className="text-lg text-amber-300 mb-4">
              Register your interest in Gem Reserve
            </p>
            <p className="text-sm text-amber-100/80 bg-amber-900/30 border border-amber-500/30 rounded-lg p-3 inline-block">
              Registration does not constitute an investment or entitlement
            </p>
          </MaskReveal>

          {submitted ? (
            <MaskReveal direction="up" className="mt-12 rounded-2xl border border-emerald-500/40 bg-emerald-900/20 p-8 text-center">
              <p className="text-2xl font-semibold text-emerald-300 mb-4">Thank you!</p>
              <p className="text-white/70 mb-4">
                A verification email has been sent to <strong>{formData.email}</strong>
              </p>
              <p className="text-sm text-white/60">
                Please check your email and click the verification link to confirm your registration.
              </p>
            </MaskReveal>
          ) : verificationPending ? (
            <MaskReveal direction="up" className="mt-12 rounded-2xl border border-amber-500/40 bg-amber-900/20 p-8 text-center">
              <p className="text-white/70">Sending verification email...</p>
            </MaskReveal>
          ) : (
            <MaskReveal direction="up" className="mt-12 rounded-2xl border border-white/10 bg-[#161616]/90 p-8">
              {error && (
                <div className="mb-6 rounded-lg border border-rose-500/40 bg-rose-900/20 p-4">
                  <p className="text-rose-200">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First name"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last name"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-amber-400 focus:outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-white">
                      Country of Residence *
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="Your country"
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-amber-300">
                      Enquiry Type *
                    </label>
                    <select
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-white/10 bg-black/40 backdrop-blur-md px-4 py-3 text-amber-300 font-semibold focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/40 transition-all hover:border-amber-400/30"
                    >
                      <option value="individual" className="bg-gray-900 text-amber-300">Individual</option>
                      <option value="institutional" className="bg-gray-900 text-amber-300">Institutional</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-white">
                    Approximate Interest Range *
                  </label>
                  <select
                    name="interestRange"
                    value={formData.interestRange}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-white/10 bg-black/40 backdrop-blur-md px-4 py-3 text-white font-medium focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400/40 transition-all hover:border-white/20"
                  >
                    <option value="learning" className="bg-gray-900 text-white">Learning about the project</option>
                    <option value="interested" className="bg-gray-900 text-white">Interested in updates</option>
                    <option value="serious" className="bg-gray-900 text-white">Serious interest pending future offering</option>
                    <option value="undecided" className="bg-gray-900 text-white">Still evaluating</option>
                  </select>
                </div>

                <div className="space-y-3 border-t border-white/10 pt-6">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="consentUpdates"
                      id="updates"
                      checked={formData.consentUpdates}
                      onChange={handleChange}
                      className="mt-1"
                    />
                    <label htmlFor="updates" className="text-sm text-white/70">
                      I consent to receive project updates, news, and announcements from Gem Reserve
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="privacyAgreement"
                      id="privacy"
                      checked={formData.privacyAgreement}
                      onChange={handleChange}
                      className="mt-1"
                      required
                    />
                    <label htmlFor="privacy" className="text-sm text-white/70">
                      I have read and accept the <a href="#" className="text-amber-300 hover:underline">Privacy Policy</a> *
                    </label>
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      name="notInvestment"
                      id="notinvestment"
                      checked={formData.notInvestment}
                      onChange={handleChange}
                      className="mt-1"
                      required
                    />
                    <label htmlFor="notinvestment" className="text-sm text-white/70">
                      I understand that registration on this waitlist does not constitute an investment, token purchase, asset reservation, price reservation or entitlement to participate in any future offering *
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-amber-400 px-6 py-3 text-center font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:shadow-2xl disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Join the Waitlist"}
                </button>
              </form>
            </MaskReveal>
          )}
        </div>
      </section>
    </PageShell>
  );
}
