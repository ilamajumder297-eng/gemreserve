"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/src/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MaskReveal } from "@/src/components/TextChoreography";

export default function InvestorDashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.role !== "investor") {
      router.push("/investor/login");
    }
  }, [user, router]);

  if (!user || user.role !== "investor") {
    return null;
  }

  const portfolioStats = [
    { label: "Waitlist Status", value: "Registered", status: "verified" },
    { label: "Jurisdiction", value: "Eligible", status: "verified" },
    { label: "Tokens Held", value: "0", status: "pending" },
    { label: "Portfolio Value", value: "$0", status: "pending" },
  ];

  const availableAssets = [
    {
      name: "Aquamarine",
      carats: "2.70 ct",
      indicativeValue: "€14,250",
      status: "Coming Soon",
    },
    {
      name: "Blue Sapphire",
      carats: "3.20 ct",
      indicativeValue: "€24,900",
      status: "Coming Soon",
    },
    {
      name: "Alexandrite",
      carats: "1.80 ct",
      indicativeValue: "€31,500",
      status: "Coming Soon",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <section className="relative overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* Header */}
          <MaskReveal direction="up" className="mb-12">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-5xl font-bold mb-2">Investor Dashboard</h1>
                <p className="text-white/70">Welcome, {user.name}</p>
              </div>
              <button
                onClick={logout}
                className="rounded-lg bg-rose-500/20 border border-rose-500/40 px-6 py-3 font-semibold text-rose-300 transition-all hover:bg-rose-500/30"
              >
                Logout
              </button>
            </div>
          </MaskReveal>

          {/* Status Info */}
          <MaskReveal direction="up" className="mb-12 rounded-lg border border-amber-500/40 bg-amber-900/20 p-6">
            <p className="text-amber-100">
              <strong>Pre-Launch Status:</strong> Gem Reserve is currently in development. You are registered on our waitlist and will receive updates about platform progress, asset availability, and offering details as they become available.
            </p>
          </MaskReveal>

          {/* Portfolio Stats Grid */}
          <MaskReveal direction="up" className="mb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioStats.map((stat, index) => (
              <div key={index} className="rounded-lg border border-white/10 bg-[#161616]/50 p-6">
                <p className="text-white/60 text-sm mb-2">{stat.label}</p>
                <p className="text-2xl font-bold text-amber-300 mb-2">{stat.value}</p>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      stat.status === "verified" ? "bg-emerald-400" : "bg-yellow-400"
                    }`}
                  />
                  <p className="text-xs text-white/50 capitalize">{stat.status}</p>
                </div>
              </div>
            ))}
          </MaskReveal>

          {/* Available Assets */}
          <MaskReveal direction="up" className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-white">Available Assets (Coming Soon)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {availableAssets.map((asset, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-white/10 bg-[#161616]/50 p-6 hover:border-amber-400/40 transition-all"
                >
                  <h3 className="text-lg font-semibold text-white mb-4">{asset.name}</h3>
                  <div className="space-y-3 mb-6">
                    <div>
                      <p className="text-xs text-white/50 mb-1">Carat Weight</p>
                      <p className="text-white font-semibold">{asset.carats}</p>
                    </div>
                    <div>
                      <p className="text-xs text-white/50 mb-1">Indicative Value</p>
                      <p className="text-amber-300 font-semibold">{asset.indicativeValue}</p>
                    </div>
                  </div>
                  <div className="rounded bg-amber-400/10 border border-amber-400/30 py-2 px-3 text-center">
                    <p className="text-sm text-amber-300">{asset.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </MaskReveal>

          {/* Actions */}
          <MaskReveal direction="up">
            <h2 className="text-2xl font-bold mb-6 text-white">What&apos;s Next?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/frameworks">
                <div className="rounded-lg border border-white/10 bg-[#161616]/50 p-6 hover:border-amber-400/40 transition-all cursor-pointer">
                  <h3 className="text-lg font-semibold text-white mb-2">📚 Learn About Frameworks</h3>
                  <p className="text-sm text-white/70 mb-4">
                    Explore the proposed verification, custody, and tokenization frameworks.
                  </p>
                  <p className="text-sm text-amber-300">Read more →</p>
                </div>
              </Link>
              <Link href="/faq">
                <div className="rounded-lg border border-white/10 bg-[#161616]/50 p-6 hover:border-amber-400/40 transition-all cursor-pointer">
                  <h3 className="text-lg font-semibold text-white mb-2">❓ Frequently Asked Questions</h3>
                  <p className="text-sm text-white/70 mb-4">
                    Get answers to common questions about Gem Reserve.
                  </p>
                  <p className="text-sm text-amber-300">Read more →</p>
                </div>
              </Link>
            </div>
          </MaskReveal>
        </div>
      </section>
    </main>
  );
}
