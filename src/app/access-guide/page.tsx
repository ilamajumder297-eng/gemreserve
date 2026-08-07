"use client";

import React from "react";
import Link from "next/link";
import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

export default function AccessGuidePage() {
  return (
    <PageShell>
      <PageHero
        label="Access Guide"
        title="How to navigate Gem Reserve access"
        description="A guide to the public investor, admin, and waitlist access points within the pre-launch platform."
        accent="amber"
      />
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl">
          <MaskReveal direction="up" className="mb-12 text-center">
            <h1 className="text-5xl font-bold mb-4">Access Guide</h1>
            <p className="text-white/70">Learn how to access different parts of Gem Reserve</p>
          </MaskReveal>

          <div className="space-y-12">
            {/* Admin Section */}
            <MaskReveal direction="up">
              <div className="rounded-lg border border-amber-500/30 bg-amber-900/20 p-8">
                <h2 className="text-3xl font-bold text-amber-300 mb-4">🔐 Admin Access</h2>
                <p className="text-white/80 mb-6">
                  The admin section is hidden from public view and available only to authorized administrators.
                </p>

                <div className="bg-[#161616]/50 rounded-lg p-6 mb-6 border border-white/10">
                  <h3 className="text-lg font-semibold text-white mb-4">Admin Login Portal</h3>
                  <p className="text-white/70 mb-4">Access the admin dashboard at:</p>
                  <code className="block bg-black/50 rounded px-4 py-3 text-amber-300 mb-4 overflow-x-auto">
                    /admin/login
                  </code>
                  <p className="text-white/70 mb-2">Demo Credentials:</p>
                  <ul className="space-y-2 text-sm text-white/70">
                    <li>
                      <strong>Email:</strong> admin@gemreserve.io
                    </li>
                    <li>
                      <strong>Password:</strong> password123
                    </li>
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Link
                    href="/admin/login"
                    className="block rounded-lg bg-amber-400 px-6 py-3 text-center font-semibold text-black transition-all hover:bg-amber-500"
                  >
                    Go to Admin Login
                  </Link>
                  <Link
                    href="/admin"
                    className="block rounded-lg border-2 border-amber-400 px-6 py-3 text-center font-semibold text-amber-400 transition-all hover:bg-amber-400 hover:text-black"
                  >
                    Admin Access Portal
                  </Link>
                </div>

                <div className="text-sm text-amber-100 bg-black/30 rounded px-4 py-3">
                  <p>
                    <strong>Note:</strong> Admin access is restricted and only available to authorized team members. The admin login is not visible in the main header and is intentionally hidden from investors.
                  </p>
                </div>
              </div>
            </MaskReveal>

            {/* Investor Section */}
            <MaskReveal direction="up">
              <div className="rounded-lg border border-emerald-500/30 bg-emerald-900/20 p-8">
                <h2 className="text-3xl font-bold text-emerald-300 mb-4">👥 Investor Access</h2>
                <p className="text-white/80 mb-6">
                  Investors can register their interest and access the investor dashboard to monitor the project development.
                </p>

                <div className="space-y-6 mb-6">
                  <div className="bg-[#161616]/50 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Join the Waitlist</h3>
                    <p className="text-white/70 mb-4">
                      New investors should register their interest on the public waitlist:
                    </p>
                    <code className="block bg-black/50 rounded px-4 py-3 text-emerald-300 mb-4 overflow-x-auto">
                      /waitlist
                    </code>
                    <p className="text-sm text-white/60">
                      Available in the main navigation header under &quot;Register Interest&quot;
                    </p>
                  </div>

                  <div className="bg-[#161616]/50 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Investor Login</h3>
                    <p className="text-white/70 mb-4">Existing investors can log in to access the dashboard:</p>
                    <code className="block bg-black/50 rounded px-4 py-3 text-emerald-300 mb-4 overflow-x-auto">
                      /investor/login
                    </code>
                    <p className="text-white/70 mb-2">Demo Credentials:</p>
                    <ul className="space-y-2 text-sm text-white/70">
                      <li>
                        <strong>Email:</strong> investor@gemreserve.io
                      </li>
                      <li>
                        <strong>Password:</strong> password123
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <Link
                    href="/waitlist"
                    className="block rounded-lg bg-emerald-400 px-6 py-3 text-center font-semibold text-black transition-all hover:bg-emerald-500"
                  >
                    Join the Waitlist
                  </Link>
                  <Link
                    href="/investor/login"
                    className="block rounded-lg border-2 border-emerald-400 px-6 py-3 text-center font-semibold text-emerald-400 transition-all hover:bg-emerald-400 hover:text-black"
                  >
                    Investor Login
                  </Link>
                </div>

                <div className="text-sm text-emerald-100 bg-black/30 rounded px-4 py-3">
                  <p>
                    <strong>Note:</strong> Investor registration and login are prominently displayed in the main header and throughout the public website. Investors can join the waitlist anytime and will receive updates about project development.
                  </p>
                </div>
              </div>
            </MaskReveal>

            {/* Security Info */}
            <MaskReveal direction="up">
              <div className="rounded-lg border border-white/10 bg-[#161616]/50 p-8">
                <h2 className="text-2xl font-bold text-white mb-4">🔒 Security & Privacy</h2>
                <ul className="space-y-4 text-white/80">
                  <li className="flex gap-3">
                    <span className="text-amber-400">✓</span>
                    <span>All passwords are stored securely with hashing (in production)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">✓</span>
                    <span>Admin login is hidden from public navigation</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">✓</span>
                    <span>Each role has access to different dashboard and features</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">✓</span>
                    <span>Sessions are stored in browser localStorage (demo only - use secure cookies in production)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-amber-400">✓</span>
                    <span>Logout clears all session data</span>
                  </li>
                </ul>
              </div>
            </MaskReveal>

            {/* Flow Diagram */}
            <MaskReveal direction="up">
              <div className="rounded-lg border border-white/10 bg-[#161616]/50 p-8">
                <h2 className="text-2xl font-bold text-white mb-6">📊 Access Flow</h2>

                <div className="space-y-8">
                  {/* Investor Flow */}
                  <div>
                    <p className="text-sm text-white/70 mb-4 font-semibold">INVESTOR FLOW</p>
                    <div className="flex items-center gap-4 overflow-x-auto pb-4">
                      <div className="bg-emerald-900/30 border border-emerald-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-emerald-300 min-w-max">
                        Public Home
                      </div>
                      <div className="text-white/40">→</div>
                      <div className="bg-emerald-900/30 border border-emerald-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-emerald-300 min-w-max">
                        Join Waitlist
                      </div>
                      <div className="text-white/40">→</div>
                      <div className="bg-emerald-900/30 border border-emerald-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-emerald-300 min-w-max">
                        Investor Login
                      </div>
                      <div className="text-white/40">→</div>
                      <div className="bg-emerald-900/30 border border-emerald-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-emerald-300 min-w-max">
                        Investor Dashboard
                      </div>
                    </div>
                  </div>

                  {/* Admin Flow */}
                  <div>
                    <p className="text-sm text-white/70 mb-4 font-semibold">ADMIN FLOW</p>
                    <div className="flex items-center gap-4 overflow-x-auto pb-4">
                      <div className="bg-amber-900/30 border border-amber-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-amber-300 min-w-max">
                        /admin/login
                      </div>
                      <div className="text-white/40">→</div>
                      <div className="bg-amber-900/30 border border-amber-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-amber-300 min-w-max">
                        Admin Login
                      </div>
                      <div className="text-white/40">→</div>
                      <div className="bg-amber-900/30 border border-amber-500/50 rounded px-4 py-3 text-center text-sm font-semibold text-amber-300 min-w-max">
                        Admin Dashboard
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </MaskReveal>
          </div>

          <MaskReveal direction="up" className="mt-12 text-center">
            <Link
              href="/"
              className="inline-block rounded-lg bg-white/10 border border-white/20 px-6 py-3 font-semibold text-white transition-all hover:bg-white/20"
            >
              Back to Home
            </Link>
          </MaskReveal>
        </div>
      </section>
    </PageShell>
  );
}
