import PageShell from "@/components/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import PROJECTS_DATA from "@/sections/projectsData";
import { SITE_URL } from "@/shared/site";

export const metadata = {
  title: "Projects",
  description:
    "Case studies of web platforms, mobile apps and desktop projects built by Waqas Zafar: Zanderio AI, Lynx Systems, Lahoriya, Max Retirement, Guest Pass and more.",
  alternates: { canonical: "/projects" },
};

const CATEGORIES = ["Web platforms", "Mobile apps", "Desktop"];

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Projects by Waqas Zafar",
    url: `${SITE_URL}/projects`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PROJECTS_DATA.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE_URL}/projects/${p.id}`,
        name: p.title,
      })),
    },
  };

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <p className="mb-3 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          Selected work
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Projects and case studies
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          {PROJECTS_DATA.length} projects across web platforms, mobile apps and desktop software,
          each with a case study covering the brief, approach and outcome.
        </p>

        {CATEGORIES.map((cat) => {
          const items = PROJECTS_DATA.filter((p) => p.category === cat);
          if (!items.length) return null;
          return (
            <div key={cat} className="mt-12">
              <h2 className="text-xl font-semibold text-foreground">{cat}</h2>
              <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <li key={p.id} className="flex">
                    <a
                      href={`/projects/${p.id}`}
                      className="group flex w-full flex-col rounded-2xl border border-black/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 dark:border-white/10"
                    >
                      <h3 className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                        {p.title}
                      </h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {p.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {(p.tags || []).map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-black/10 bg-black/[0.05] px-2.5 py-1 text-[0.65rem] font-medium text-foreground/90 dark:border-white/10 dark:bg-white/[0.05]"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
    </PageShell>
  );
}
