"use client";

import { Header } from "@/src/components/Header";
import { Footer } from "@/src/components/sections/Footer";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="page-atmosphere min-h-screen flex flex-col overflow-x-hidden bg-background text-white">
      <Header />
      <div className="relative flex-1">{children}</div>
      <Footer />
    </main>
  );
}
