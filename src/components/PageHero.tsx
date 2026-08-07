"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaskReveal } from "@/src/components/TextChoreography";
import { getBreadcrumbForPath } from "@/src/lib/navigation";

interface PageHeroProps {
  label: string;
  title: string;
  description: string;
  accent?: "amber" | "sky" | "rose" | "emerald" | "violet" | "indigo";
  imageSrc?: string;
}

type Accent = NonNullable<PageHeroProps["accent"]>;

const accentClasses: Record<Accent, string> = {
  amber: "from-amber-500/20 to-amber-400/10",
  sky: "from-sky-500/20 to-sky-400/10",
  rose: "from-rose-500/20 to-rose-400/10",
  emerald: "from-emerald-500/20 to-emerald-400/10",
  violet: "from-violet-500/20 to-violet-400/10",
  indigo: "from-indigo-500/20 to-indigo-400/10",
};

const pageHeroAssets = [
  { match: ["/about"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/future_infrastructure_globe_gems_city_hero.png" },
  { match: ["/access-guide"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/restricted_map_gems_compliance_card_hero.png" },
  { match: ["/access-verified-assets"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/anti_fraud_devices_shield_gems_hero.png" },
  { match: ["/asset-registry"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/licensing_gr_chip_gems_circuit_hero.png" },
  { match: ["/bring-verified-assets"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/emerald_cut_rough_rock_hero.png" },
  { match: ["/digital-passports"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/participant_portal_devices_gems_hero.png" },
  { match: ["/early-participants"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/tokenization_blue_gem_pedestal_hero.png" },
  { match: ["/faq"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/contact_shield_notebook_gems_hero.png" },
  { match: ["/frameworks"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/technology_shield_platform_panels_hero.png" },
  { match: ["/governance"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/enterprise_globe_gems_card_gold_bars_hero.png" },
  { match: ["/how-it-works"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/future_infrastructure_globe_gems_city_hero.png" },
  { match: ["/identity-compliance"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/kyc_six_gems_rough_slate_hero.png" },
  { match: ["/institutional-infrastructure"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/platform_infrastructure_shield_servers_hero.png" },
  { match: ["/jurisdictional-eligibility"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/restricted_map_gems_compliance_card_hero.png" },
  { match: ["/knowledge-hub"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/resources_gems_book_tablet_hero.png" },
  { match: ["/launch-platform"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/licensing_gr_chip_gems_circuit_hero.png" },
  { match: ["/news"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/resources_gems_book_tablet_hero.png" },
  { match: ["/participant-portal"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/participant_portal_devices_gems_hero.png" },
  { match: ["/participate-future", "/participation-overview"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/future_infrastructure_globe_gems_city_hero.png" },
  { match: ["/platform-infrastructure"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/platform_infrastructure_shield_servers_hero.png" },
  { match: ["/presentation"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/investor_presentation_book_tablet_gems_hero.png" },
  { match: ["/proof-of-reserves"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/risk_globe_book_tablet_gems_hero.png" },
  { match: ["/valuation-model"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/enterprise_globe_gems_card_gold_bars_hero.png" },
  { match: ["/waitlist"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/contact_shield_notebook_gems_hero.png" },
  { match: ["/whitepaper"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/whitepaper_books_gems_network_hero.png" },
  { match: ["aquamarine"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/aquamarine_tweezers_slate_hero.png" },
  { match: ["ruby"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/ruby_emerald_cut_black_mineral_hero.png" },
  { match: ["emerald"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/emerald_cut_rough_rock_hero.png" },
  { match: ["sapphire"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/tokenization_blue_gem_pedestal_hero.png" },
  { match: ["opal", "peridot", "garnet", "spinel", "alexandrite", "diamond"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/home_multigem_loupe_crest_hero.png" },
  { match: ["custody", "vault"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/custody_open_vault_diamond_pedestal_hero.png" },
  { match: ["document", "whitepaper", "knowledge", "news"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/documents_portfolio_tablet_gems_hero.png" },
  { match: ["technology", "platform", "tokenization", "token"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/technology_shield_platform_panels_hero.png" },
  { match: ["risk", "protect", "fraud", "security"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/anti_fraud_devices_shield_gems_hero.png" },
  { match: ["redemption"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/physical_redemption_vault_ruby_hero.png" },
  { match: ["enterprise", "corporate", "institutional"], src: "/GemReserve_Complete_Visual_Assets/02_heroes/enterprise_globe_gems_card_gold_bars_hero.png" },
];

export function PageHero({
  label,
  title,
  description,
  accent = "amber",
  imageSrc = "/GemReserve_Complete_Visual_Assets/02_heroes/home_multigem_loupe_crest_hero.png",
}: PageHeroProps) {
  const pathname = usePathname() ?? "/";
  const breadcrumb = getBreadcrumbForPath(pathname, label);
  const suppliedAsset = pageHeroAssets.find(({ match }) => match.some((term) => `${pathname} ${title}`.toLowerCase().includes(term)))?.src;
  const resolvedImageSrc = imageSrc === "/GemReserve_Complete_Visual_Assets/02_heroes/home_multigem_loupe_crest_hero.png" ? suppliedAsset ?? imageSrc : imageSrc;
  const pageActions = pathname.includes("asset")
    ? { primary: "Explore Assets", primaryHref: "/assets", secondary: "View Registry", secondaryHref: "/asset-registry" }
    : pathname.includes("document") || pathname.includes("whitepaper") || pathname.includes("knowledge")
      ? { primary: "View Documents", primaryHref: "/documents", secondary: "Join the Waitlist", secondaryHref: "/waitlist" }
      : pathname.includes("custody") || pathname.includes("reserve")
        ? { primary: "View Verification", primaryHref: "/verification", secondary: "Explore Custody", secondaryHref: "/custody" }
        : pathname.includes("technology") || pathname.includes("platform") || pathname.includes("token")
          ? { primary: "Explore Frameworks", primaryHref: "/frameworks", secondary: "View Technology", secondaryHref: "/technology" }
          : pathname.includes("contact")
            ? { primary: "Contact the Team", primaryHref: "/contact", secondary: "Read About Us", secondaryHref: "/about" }
            : { primary: "Join the Waitlist", primaryHref: "/waitlist", secondary: "View Documents", secondaryHref: "/documents" };

  return (
    <section className="relative overflow-hidden px-6 py-20 md:px-10">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className={`absolute left-0 top-16 h-72 w-72 rounded-full bg-gradient-to-br ${accentClasses[accent]} blur-3xl`} />
        <div className={`absolute right-0 bottom-16 h-72 w-72 rounded-full bg-gradient-to-br ${accentClasses[accent]} blur-3xl`} />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-6">
          <MaskReveal direction="up">
            <div className="gold-eyebrow inline-flex items-center rounded-full border border-[#D89A2B]/45 bg-[#101010]/80 px-4 py-2 shadow-sm shadow-amber-500/10">
              Gem Reserve &gt; {breadcrumb}
            </div>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-[3.1rem]">
              {title}
            </h1>
          </MaskReveal>

          <MaskReveal direction="up" delay={0.1}>
            <p className="max-w-3xl text-lg leading-relaxed text-[#D5D5D5]">{description}</p>
          </MaskReveal>

          <Image
            src="/Line_golen.png"
            alt=""
            width={320}
            height={18}
            className="h-auto w-[70%] max-w-none object-contain object-left"
          />

          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            <Link href={pageActions.primaryHref} className="gold-button inline-flex min-w-0 w-full items-center justify-center rounded-[12px] border border-[#F3C463]/70 px-4 py-4 text-center text-sm font-semibold transition hover:-translate-y-0.5 sm:px-6">
              {pageActions.primary}
            </Link>
            <Link href={pageActions.secondaryHref} className="inline-flex min-w-0 w-full items-center justify-center rounded-[12px] border border-[#D89A2B] px-4 py-4 text-center text-sm font-semibold text-[#E3B04B] transition hover:-translate-y-0.5 hover:bg-[#E3B04B] hover:text-black sm:px-6">
              {pageActions.secondary}
            </Link>
          </div>

          <div className="luxury-surface rounded-[16px] p-5 text-sm leading-6 text-white/70">
            <strong className="text-[#E3B04B]">Important Notice:</strong> This website is a pre-launch informational platform. Registration does not constitute an investment, token purchase or entitlement to any future offering.
          </div>
        </div>

        <MaskReveal direction="up" delay={0.15}>
          <div className="relative">
            <div className="vintage-image-frame relative h-72 w-full sm:h-[25rem]">
              <Image
                src={resolvedImageSrc}
                alt={`${title} hero image`}
                fill
                className="vintage-image-solid object-contain"
                priority
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#060606]/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 px-1 py-2 text-sm text-white/80">
              {label}
            </div>
          </div>
        </MaskReveal>
      </div>
    </section>
  );
}
