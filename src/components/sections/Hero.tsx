"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MaskReveal } from "@/src/components/TextChoreography";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-24">
      <div className="luxury-grid absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_48%,rgba(227,176,75,0.12),transparent_28%),#060606]" />
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-10 lg:flex-row lg:items-center">
        <div className="relative z-20 min-w-0 space-y-8 lg:max-w-2xl lg:flex-1">
          <div className="inline-flex border border-[#D89A2B]/45 bg-[#101010]/80 px-4 py-2 text-[0.75rem] uppercase tracking-[0.32em] text-[#E3B04B]">
            Gem Reserve {'>'} Home
          </div>

          <MaskReveal direction="up">
            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-[3.4rem]">
              Building the infrastructure for gemstone tokenization.
            </h1>
          </MaskReveal>

          <MaskReveal direction="up" delay={0.05}>
            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Gem Reserve is developing a professional platform for project interest registration, proposed verification, custody and tokenization frameworks. No tokens are currently offered, and this site is informational only.
            </p>
          </MaskReveal>

          <Image
            src="/Line_golen.png"
            alt=""
            width={320}
            height={18}
            className="h-auto w-[70%] max-w-none object-contain object-left"
          />
          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            <Link
              href="/waitlist"
              className="gold-button inline-flex min-w-0 w-full items-center justify-center rounded-[12px] border border-[#F3C463]/70 px-4 py-4 text-lg font-semibold transition-all duration-300 hover:-translate-y-1 sm:px-6"
            >
              Join the Waitlist
            </Link>
            <Link
              href="/documents"
              className="inline-flex min-w-0 w-full items-center justify-center rounded-[12px] border border-amber-400 px-4 py-4 text-lg font-semibold text-amber-400 transition duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-black sm:px-6"
            >
              View Documents
            </Link>
          </div>

          <div className="luxury-surface rounded-[20px] p-6 text-sm text-white/70">
            <p>
              <strong>Important Notice:</strong> This website is a pre-launch informational platform. Registration does not constitute an investment, token purchase or entitlement to any future offering.
            </p>
          </div>
        </div>

        <div className="relative z-0 mx-auto w-full max-w-3xl lg:-ml-10 lg:flex-[1.35]">
          <div className="vintage-image-frame relative w-full scale-105 lg:scale-[1.16]">
            <Image
              src="/GemReserve_Complete_Visual_Assets/02_heroes/home_multigem_loupe_crest_hero.png"
              alt="Gem Reserve gemstone vault hero"
              width={960}
              height={640}
              className="vintage-image h-auto w-full object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
