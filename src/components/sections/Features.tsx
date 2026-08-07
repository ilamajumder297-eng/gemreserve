"use client";

import React from "react";
import Image from "next/image";
import { MaskReveal } from "@/src/components/TextChoreography";

const features = [
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/diamond_faceted.svg",
    title: "Verified Gemstones",
    description: "Proposed framework for certification and verification of fine gemstones by international gemological institutes",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/blockchain_cube_network.svg",
    title: "Proposed Blockchain Architecture",
    description: "Framework architecture for transparent provenance tracking - implementation subject to legal and technical review",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/ownership_certificate.svg",
    title: "Transparent Asset Documentation",
    description: "Proposed comprehensive documentation including certificates, valuations, and custody records",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/secure_vault.svg",
    title: "Proposed Custody Framework",
    description: "Framework for secure professional storage arrangements - subject to legal and custody review",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/verified_clipboard.svg",
    title: "Asset Verification",
    description: "Proposed framework for independent verification by gemological laboratories - implementation pending",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/insurance_umbrella.svg",
    title: "Security and Insurance",
    description: "Proposed insurance and security framework for stored assets - subject to final arrangements",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/swiss_compliance_shield.svg",
    title: "Regulatory Compliance",
    description: "Architecture designed to support jurisdiction-specific compliance requirements and eligibility controls",
  },
  {
    icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/document_file.svg",
    title: "Comprehensive Documentation",
    description: "Proposed complete technical and legal documentation center - in development",
  },
];

export function Features() {
  return (
    <section className="relative min-h-screen overflow-hidden px-6 py-32">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-transparent via-transparent to-[#111111] opacity-80" />
      </div>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-[#C98A16]/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-[#E3B04B]/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <MaskReveal direction="up" className="mb-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl lg:text-6xl">
            Proposed Framework
          </h2>
        </MaskReveal>
        <MaskReveal direction="up" delay={0.1} className="mx-auto mb-16 max-w-2xl text-center text-xl text-muted">
          Gem Reserve is developing a comprehensive framework for gemstone tokenization. The following outlines the proposed architecture and key components, all subject to final legal, regulatory and operational confirmation.
        </MaskReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <MaskReveal
              key={index}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={0.08 * index}
            >
              <div className="luxury-surface group h-full rounded-[20px] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#E3B04B]">
                <div className="mb-4 flex h-14 items-center justify-start transition-transform duration-300 group-hover:scale-110">
                  <Image src={feature.icon} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
                </div>
                <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{feature.description}</p>
              </div>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
