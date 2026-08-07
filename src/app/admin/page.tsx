"use client";

import React from "react";
import Link from "next/link";
import { MaskReveal } from "@/src/components/TextChoreography";

export default function AdminAccessPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-24">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="hero-orb absolute left-1/2 top-10 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-md w-full text-center">
          <MaskReveal direction="up" className="mb-8">
            <h1 className="text-4xl font-bold mb-4">Admin Access</h1>
            <p className="text-white/70">For authorized administrators only</p>
          </MaskReveal>

          <MaskReveal direction="up" className="space-y-4">
            <Link
              href="/admin/login"
              className="block rounded-lg bg-amber-400 px-6 py-4 text-center font-semibold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-amber-500 hover:shadow-2xl"
            >
              Go to Admin Login
            </Link>

            <Link
              href="/"
              className="block rounded-lg border-2 border-amber-400 px-6 py-4 text-center font-semibold text-amber-400 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-black"
            >
              Back to Home
            </Link>
          </MaskReveal>
        </div>
      </section>
    </main>
  );
}
