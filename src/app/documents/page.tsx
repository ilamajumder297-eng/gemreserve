import { MaskReveal } from "@/src/components/TextChoreography";
import { PageShell } from "@/src/components/PageShell";
import { PageHero } from "@/src/components/PageHero";

const docs = [
  { title: "Whitepaper — In Preparation", status: "Coming Soon" },
  { title: "Project Overview", status: "Draft" },
  { title: "Verification Framework", status: "Draft" },
  { title: "Risk Disclosure", status: "Published" },
];

export default function DocumentsPage() {
  return (
    <PageShell>
      <PageHero
        label="Documents"
        title="Documentation center for verification, custody and disclosures"
        description="A centralized collection of pre-launch document categories, publication status and planned reporting structure."
        accent="sky"
      />
      <section className="relative overflow-hidden px-6 py-24 md:px-10">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute left-10 top-20 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <MaskReveal direction="up" className="mb-6">
            <p className="text-sm uppercase tracking-[0.3em] text-amber-300/80">Documents</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white md:text-6xl">
              Pre-launch document center
            </h1>
          </MaskReveal>

          <MaskReveal direction="up" delay={0.1} className="mb-12 max-w-3xl text-lg leading-relaxed text-white/70">
            A centralized area to manage document categories, publication status and the planned documentation structure. Actual final documents will be published once legal and operational milestones are completed.
          </MaskReveal>

          <div className="grid gap-6 md:grid-cols-2">
            {docs.map((doc) => (
              <MaskReveal key={doc.title} direction="up" delay={0.12}>
                <div className="rounded-[2rem] border border-white/10 bg-[#111111]/95 p-8 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <h2 className="text-2xl font-semibold text-white">{doc.title}</h2>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-amber-300">{doc.status}</span>
                  </div>
                  <p className="text-white/70">These items are placeholders for the finalized document center once the project moves into publication stage.</p>
                </div>
              </MaskReveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
