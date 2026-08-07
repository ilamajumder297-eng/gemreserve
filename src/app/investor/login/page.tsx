"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/src/context/AuthContext";
import { MaskReveal } from "@/src/components/TextChoreography";

export default function InvestorLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, isLoading, error } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password, "investor");
  };

  return (
    <main className="min-h-screen bg-background">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
          <div className="hero-orb absolute bottom-20 right-10 h-96 w-96 rounded-full bg-rose-500/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-md w-full">
          <MaskReveal direction="up" className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Investor Portal</h1>
            <p className="text-white/70">Access your investor dashboard</p>
          </MaskReveal>

          <MaskReveal direction="up" className="rounded-2xl border border-white/10 bg-[#161616]/90 p-8">
            {error && (
              <div className="mb-6 rounded-lg border border-rose-500/40 bg-rose-900/20 p-4">
                <p className="text-rose-200 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-white">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-white">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-amber-400 focus:outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-lg bg-amber-400 px-6 py-3 text-center font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:shadow-2xl disabled:opacity-50"
              >
                {isLoading ? "Logging in..." : "Investor Login"}
              </button>
            </form>

            <div className="mt-8 border-t border-white/10 pt-8 text-center">
              <p className="text-sm text-white/70 mb-4">New to Gem Reserve?</p>
              <Link
                href="/waitlist"
                className="inline-block rounded-lg border-2 border-amber-400 px-6 py-2 text-amber-400 font-semibold transition-all hover:bg-amber-400 hover:text-black mb-4"
              >
                Join the Waitlist
              </Link>
              <p className="text-xs text-white/50 mt-4">
                Don&apos;t have an account yet? Register your interest in Gem Reserve on the waitlist.
              </p>
            </div>

            <div className="mt-6 text-center text-xs text-white/50 border-t border-white/10 pt-6">
              <p className="mb-2">Demo credentials:</p>
              <p>investor@gemreserve.io / password123</p>
            </div>
          </MaskReveal>
        </div>
      </section>
    </main>
  );
}
