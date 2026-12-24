import JsonLd from "@/components/seo/JsonLd";
import { FAQ_ITEMS } from "@/shared/siteData";

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section id="faq" className="relative bg-background px-4 py-16 sm:py-24">
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 flex items-center justify-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
          Quick answers
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
        </p>
        <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-card dark:divide-white/10 dark:border-white/10">
          {FAQ_ITEMS.map(({ q, a }) => (
            <details key={q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-foreground">
                {q}
                <span
                  aria-hidden="true"
                  className="text-primary transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
