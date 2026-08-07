export interface NavItem {
  name: string;
  href: string;
  items?: Array<{ name: string; href: string }>;
}

export const navigation: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "Platform",
    href: "/platform",
    items: [
      { name: "How GemReserve Works", href: "/how-it-works" },
      { name: "Platform Infrastructure", href: "/platform-infrastructure" },
      { name: "Gemstone Tokenization", href: "/tokenization" },
      { name: "Technology", href: "/technology" },
      { name: "Independent Verification", href: "/verification" },
      { name: "Custody & Vault Structure", href: "/custody" },
      { name: "Proof of Gemstone Reserves", href: "/proof-of-reserves" },
      { name: "Physical Redemption", href: "/physical-redemption" },
    ],
  },
  {
    name: "Gemstone Assets",
    href: "/assets",
    items: [
      { name: "Explore Gemstone Assets", href: "/explore-assets" },
      { name: "All Gemstone Programs", href: "/all-programs" },
      { name: "Asset Registry", href: "/asset-registry" },
      { name: "Digital Asset Passports", href: "/digital-passports" },
      { name: "Individual Gemstone Assets", href: "/assets" },
    ],
  },
  {
    name: "Participation",
    href: "/participation",
    items: [
      { name: "Early Participation Program", href: "/early-participants" },
      { name: "How Token Acquisition Will Work", href: "/token-acquisition" },
      { name: "20% Discount Methodology", href: "/valuation-model" },
      { name: "Eligibility & KYC", href: "/identity-compliance" },
      { name: "Restricted Jurisdictions", href: "/jurisdictional-eligibility" },
      { name: "Join the Early Participation Waitlist", href: "/waitlist" },
    ],
  },
  {
    name: "For Business",
    href: "/business",
    items: [
      { name: "Gemstone Owners & Originators", href: "/bring-verified-assets" },
      { name: "Gemstone Buyers & Collectors", href: "/access-verified-assets" },
      { name: "Enterprise Tokenization Services", href: "/tokenize-assets" },
      { name: "Technology Licensing & White-Label", href: "/launch-platform" },
    ],
  },
  {
    name: "Resources",
    href: "/resources",
    items: [
      { name: "Resources", href: "/knowledge-hub" },
      { name: "Documents", href: "/documents" },
      { name: "Whitepaper", href: "/whitepaper" },
      { name: "Investor Presentation", href: "/presentation" },
      { name: "News & Announcements", href: "/news" },
      { name: "FAQ", href: "/faq" },
    ],
  },
  {
    name: "Company",
    href: "/company",
    items: [
      { name: "About GemReserve", href: "/about" },
      { name: "Corporate Development Status", href: "/corporate-development" },
      { name: "Governance", href: "/governance" },
      { name: "Risk Disclosure", href: "/risk-disclosure" },
      { name: "Anti-Fraud Notice", href: "/protect-yourself" },
      { name: "Contact", href: "/contact" },
    ],
  },
  {
    name: "Portal",
    href: "/portal",
    items: [
      { name: "Participant Portal", href: "/participant-portal" },
      { name: "Redemption Portal", href: "/redemption-portal" },
    ],
  },
];

export function getBreadcrumbForPath(pathname: string, label: string) {
  const normalizedPath = pathname.replace(/\/$/, "") || "/";

  for (const item of navigation) {
    if (item.href === normalizedPath) {
      return item.name !== label ? `${item.name} > ${label}` : label;
    }

    if (item.items) {
      const match = item.items.find(
        (subItem) => subItem.href === normalizedPath || normalizedPath.startsWith(`${subItem.href}/`)
      );

      if (match) {
        return item.name !== label ? `${item.name} > ${label}` : label;
      }
    }
  }

  return label;
}
