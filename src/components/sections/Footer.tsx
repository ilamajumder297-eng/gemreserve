"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { navigation } from "@/src/lib/navigation";

export function Footer() {
  return (
    <footer className="border-t border-[#D89A2B]/45 bg-[radial-gradient(circle_at_bottom,_rgba(227,176,75,0.1),_transparent_42%),_linear-gradient(180deg,_#060606_0%,_#101010_100%)] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-[#D89A2B]/30 pb-12 lg:grid-cols-[1.2fr_2.8fr] lg:gap-10">
          <div className="max-w-sm">
            <div className="relative h-24 w-56 sm:h-28 sm:w-64">
              <Image
                src="/GemReserve_Complete_Visual_Assets/01_branding/png/gemreserve_logo_horizontal_gold.png"
                alt="Gem Reserve logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
            <p className="mt-5 text-sm leading-7 text-white/65">
              Gem Reserve is developing infrastructure for gemstone tokenization. This is a pre-launch institutional platform for project interest registration and information.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.24em] text-[#E3B04B]">Built on Trust. Backed by Gems.</p>
          </div>

          <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7" aria-label="Footer navigation">
            {navigation.slice(1).map((group) => (
              <div key={group.name}>
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E3B04B]">{group.name}</h2>
                <div className="space-y-2.5">
                  {group.items?.map((item) => (
                    <Link key={`${group.name}-${item.name}`} href={item.href} className="block text-xs leading-5 text-white/55 transition-colors hover:text-[#E3B04B]">
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-5 pt-6 text-center text-xs text-white/50 md:flex-row md:text-left">
          <p>© 2026 Gem Reserve. All rights reserved. Pre-launch platform.</p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-end">
            <Link href="/privacy" className="transition-colors hover:text-[#E3B04B]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[#E3B04B]">Terms</Link>
            <Link href="/risk-disclosure" className="transition-colors hover:text-[#E3B04B]">Risk Disclosure</Link>
            <Link href="/contact" className="transition-colors hover:text-[#E3B04B]">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
