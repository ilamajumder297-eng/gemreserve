import React from "react";

interface SectionCard {
  title: string;
  description: string;
  type: string;
}

const iconMap: Record<string, JSX.Element> = {
  Overview: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h16M4 12h10M4 18h16" />
    </svg>
  ),
  Purpose: (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8Z" />
      <path d="M12 8v4l2 2" />
    </svg>
  ),
  "Key Benefits": (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M5 6h14M5 18h14" />
      <path d="M8 9l2 2 4-4" />
    </svg>
  ),
  "Next Steps": (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  ),
};

const defaultIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12h8" />
    <path d="M12 8v8" />
  </svg>
);

export function SectionCards({ cards }: { cards: SectionCard[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {cards.map((card) => (
        <div key={card.title} className="luxury-surface rounded-[20px] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#E3B04B]">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-[12px] border border-[#D89A2B]/45 bg-[#E3B04B]/10 text-[#E3B04B]">
            {iconMap[card.type] ?? defaultIcon}
          </div>
          <p className="gold-eyebrow">{card.type}</p>
          <h2 className="mt-4 text-xl font-semibold text-white">{card.title}</h2>
          <p className="mt-3 text-sm leading-6 text-white/70">{card.description}</p>
        </div>
      ))}
    </div>
  );
}
