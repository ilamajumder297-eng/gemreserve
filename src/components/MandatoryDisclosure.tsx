"use client";

import React from "react";

export function MandatoryDisclosure() {
  return (
    <div className="w-full bg-gradient-to-r from-amber-900/30 to-rose-900/20 border-b border-amber-500/30 px-4 py-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-lg border border-amber-500/40 bg-amber-900/20 p-4 sm:p-6">
          <p className="text-center text-sm sm:text-base leading-relaxed text-amber-50">
            <strong>IMPORTANT NOTICE:</strong> Gem Reserve is currently in development. No tokens are being offered or sold through this website. Registration on the waitlist does not constitute an investment, token purchase, asset reservation, price reservation or entitlement to participate in any future offering. Any future availability will be subject to the final legal structure, offering documentation, jurisdictional eligibility, KYC/KYB, sanctions screening and approval.
          </p>
        </div>
      </div>
    </div>
  );
}
