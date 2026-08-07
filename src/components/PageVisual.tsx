"use client";

import Image from "next/image";

const visualAssets = [
  { match: ["about", "future"], src: "/GemReserve_Complete_Visual_Assets/06_globes_maps/png/global_gold_nodes_map.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/global_globe.svg" },
  { match: ["access", "eligibility", "jurisdiction"], src: "/GemReserve_Complete_Visual_Assets/06_globes_maps/png/cloud_regions_pins_map.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/location_map_pin.svg" },
  { match: ["compliance", "identity", "governance"], src: "/GemReserve_Complete_Visual_Assets/13_illustrations/security_padlock_network_globe_blue.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/swiss_compliance_shield.svg" },
  { match: ["participant", "portal", "waitlist"], src: "/GemReserve_Complete_Visual_Assets/12_devices_technology/premium_black_smartphone_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/digital_wallet.svg" },
  { match: ["enterprise", "corporate", "partnership"], src: "/GemReserve_Complete_Visual_Assets/13_illustrations/corporate_partnership_handshake.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/partnership_handshake.svg" },
  { match: ["verification", "verified", "authenticity"], src: "/GemReserve_Complete_Visual_Assets/09_icons/common_png/authenticity_rosette.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/authenticity_rosette.svg" },
  { match: ["redemption"], src: "/GemReserve_Complete_Visual_Assets/15_charts_diagrams/png/redemption_flow.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/redemption_package.svg" },
  { match: ["valuation", "performance"], src: "/GemReserve_Complete_Visual_Assets/15_charts_diagrams/png/gem_market_growth_gold.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/growth_chart.svg" },
  { match: ["reserve", "proof"], src: "/GemReserve_Complete_Visual_Assets/15_charts_diagrams/png/reserve_backing_donut.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/proof_of_custody.svg" },
  { match: ["faq", "contact", "support"], src: "/GemReserve_Complete_Visual_Assets/17_other/gold_black_fountain_pen_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/telephone_support.svg" },
  { match: ["all programs", "explore"], src: "/GemReserve_Complete_Visual_Assets/05_vaults_custody/open_vault_multigem_collection_wide.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/collection_display.svg" },
  { match: ["framework", "process", "how it works"], src: "/GemReserve_Complete_Visual_Assets/15_charts_diagrams/png/gemstone_asset_lifecycle.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/circular_value_arrows.svg" },
  { match: ["technology", "platform", "tokenization", "token"], src: "/GemReserve_Complete_Visual_Assets/13_illustrations/tokenization_glowing_cube_stack.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/blockchain_cube_network.svg" },
  { match: ["aquamarine"], src: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/aquamarine_emerald_cut_pale_blue_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/diamond_faceted.svg" },
  { match: ["sapphire"], src: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/blue_sapphire_oval_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/rarity_sparkle.svg" },
  { match: ["emerald"], src: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/emerald_emerald_cut_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/quality_sliders.svg" },
  { match: ["ruby"], src: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/ruby_cushion_deep_red_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/authenticity_rosette.svg" },
  { match: ["spinel"], src: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/spinel_cushion_red_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/rarity_sparkle.svg" },
  { match: ["alexandrite"], src: "/GemReserve_Complete_Visual_Assets/04_gems_rough/natural_rough_alexandrite_cluster_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/inspection_loupe.svg" },
  { match: ["garnet"], src: "/GemReserve_Complete_Visual_Assets/03_gems_faceted/tsavorite_garnet_round_vivid_green_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/diamond_faceted.svg" },
  { match: ["opal"], src: "/GemReserve_Complete_Visual_Assets/04_gems_rough/natural_rough_charoite_cluster_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/gem_camera.svg" },
  { match: ["vault", "custody"], src: "/GemReserve_Complete_Visual_Assets/05_vaults_custody/institutional_open_vault_front_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/secure_vault.svg" },
  { match: ["document", "whitepaper", "news", "knowledge"], src: "/GemReserve_Complete_Visual_Assets/11_documents_books/gemreserve_whitepaper_closed_book_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/document_file.svg" },
  { match: ["passport"], src: "/GemReserve_Complete_Visual_Assets/10_certificates_passports/digital_asset_passport_emerald_transparent.png", icon: "/GemReserve_Complete_Visual_Assets/09_icons/common/digital_passport.svg" },
];

const fallbackAssets = [
  ["/GemReserve_Complete_Visual_Assets/12_devices_technology/premium_black_laptop_transparent.png", "/GemReserve_Complete_Visual_Assets/09_icons/common/secure_laptop.svg"],
  ["/GemReserve_Complete_Visual_Assets/13_illustrations/blockchain_orbs/png/blockchain_network_orb_gold.png", "/GemReserve_Complete_Visual_Assets/09_icons/common/global_network.svg"],
  ["/GemReserve_Complete_Visual_Assets/15_charts_diagrams/png/development_progress_bars.png", "/GemReserve_Complete_Visual_Assets/09_icons/common/analytics_bars.svg"],
  ["/GemReserve_Complete_Visual_Assets/08_jewelry/emerald_halo_pendant_transparent.png", "/GemReserve_Complete_Visual_Assets/09_icons/common/luxury_watch.svg"],
] as const;

export function PageVisual({ title, caption }: { title: string; caption?: string }) {
  const normalizedTitle = title.toLowerCase();
  const matchedAsset = visualAssets.find(({ match }) => match.some((term) => normalizedTitle.includes(term)));
  const fallbackIndex = [...normalizedTitle].reduce((sum, character) => sum + character.charCodeAt(0), 0) % fallbackAssets.length;
  const [fallbackSrc, fallbackIcon] = fallbackAssets[fallbackIndex];
  const asset = matchedAsset?.src ?? fallbackSrc;
  const icon = matchedAsset?.icon ?? fallbackIcon;

  return (
    <div className="relative min-h-[22rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(227,176,75,0.12),transparent_55%)]" />
      <div className="vintage-image-frame relative flex min-h-[22rem] flex-col items-start justify-between p-6 text-white">
          <Image src={asset} alt={`${title} visual`} width={1254} height={1254} className="vintage-image-solid absolute inset-0 h-full w-full object-contain" />
          <Image src={icon} alt="" width={48} height={48} className="absolute right-6 top-6 z-10 h-12 w-12 object-contain opacity-90" />
          <div className="relative z-10 mt-auto p-1">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300/70">Imaginary Visualization</p>
            <h3 className="mt-4 text-3xl font-semibold">{title}</h3>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/70">{caption ?? 'A premium conceptual design study for the page.'}</p>
          </div>
        </div>
      </div>
  );
}
