import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import PROJECTS_DATA from "@/sections/projectsData";
import { SITE_URL } from "@/shared/site";
import { PERSON_ID } from "@/shared/siteData";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ id: p.id }));
}

function getProject(id) {
  return PROJECTS_DATA.find((p) => p.id === id);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  const cs = project.caseStudy || {};
  const description = cs.tagline ? `${cs.tagline} ${project.description}` : project.description;
  const image = project.image ? [{ url: project.image, alt: project.title }] : undefined;
  return {
    title: `${project.title} case study`,
    description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.id}`,
      title: `${project.title} | Waqas Zafar`,
      description,
      images: image,
    },
  };
}

function List({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/90">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const cs = project.caseStudy || {};
  const glance = cs.glance || cs.overview;
  const brief = cs.brief || cs.problem;
  const approach = cs.approach?.length
    ? cs.approach
    : (cs.highlights || []).map((h) => ({ title: h.name, desc: h.desc }));
  const shipped = cs.shipped?.length ? cs.shipped : cs.workedOn || [];
  const outcome = cs.outcome?.length ? cs.outcome : [cs.impact].filter(Boolean);
  const stack = cs.stack?.length ? cs.stack : cs.technologies || [];
  const ext = project.liveUrl || project.githubUrl;
  const idx = PROJECTS_DATA.findIndex((p) => p.id === project.id);
  const next = PROJECTS_DATA[(idx + 1) % PROJECTS_DATA.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    url: `${SITE_URL}/projects/${project.id}`,
    description: project.description,
    creator: { "@id": PERSON_ID },
    genre: project.category,
    keywords: stack.join(", "),
    ...(project.image ? { image: `${SITE_URL}${project.image}` } : {}),
    ...(ext ? { sameAs: ext } : {}),
    isPartOf: { "@type": "CollectionPage", name: "Projects", url: `${SITE_URL}/projects` },
  };
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${SITE_URL}/projects/${project.id}` },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <JsonLd data={crumbs} />
      <article className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary">Home</a> /{" "}
          <a href="/projects" className="hover:text-primary">Projects</a>
        </nav>

        <p className="mt-6 font-mono text-[0.7rem] uppercase tracking-[0.25em] text-primary">
          {cs.type || project.category}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {cs.title || project.title}
        </h1>
        {cs.tagline && <p className="mt-3 text-lg text-muted-foreground">{cs.tagline}</p>}

        <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-black/10 py-6 dark:border-white/10 sm:grid-cols-3">
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Role</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">{cs.role || "Developer"}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Category</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">{project.category}</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Stack</dt>
            <dd className="mt-1 text-sm font-semibold text-foreground">{stack.join(", ")}</dd>
          </div>
        </dl>

        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            className="mt-8 w-full rounded-2xl border border-black/10 dark:border-white/10"
            loading="eager"
          />
        )}

        {glance && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">At a glance</h2>
            <p className="mt-3 leading-relaxed text-foreground/90">{glance}</p>
          </section>
        )}
        {brief && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">The brief</h2>
            <p className="mt-3 leading-relaxed text-foreground/90">{brief}</p>
          </section>
        )}
        {approach.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">Approach</h2>
            <ol className="mt-4 space-y-4">
              {approach.map((a) => (
                <li key={a.title}>
                  <h3 className="font-semibold text-foreground">{a.title}</h3>
                  <p className="mt-1 leading-relaxed text-foreground/90">{a.desc}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
        {shipped.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">What shipped</h2>
            <List items={shipped} />
          </section>
        )}
        {cs.hardParts?.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">Hard parts</h2>
            <ul className="mt-4 space-y-4">
              {cs.hardParts.map((h) => (
                <li key={h.challenge}>
                  <p className="font-semibold text-foreground">{h.challenge}</p>
                  <p className="mt-1 leading-relaxed text-foreground/90">{h.solution}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {outcome.length > 0 && (
          <section className="mt-10">
            <h2 className="text-xl font-semibold text-foreground">Outcome</h2>
            <List items={outcome} />
          </section>
        )}

        <div className="mt-12 flex flex-wrap gap-3">
          {project.liveUrl && project.liveUrl !== "#" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md transition-transform hover:scale-105"
            >
              Visit live site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary dark:border-white/15"
            >
              View source on GitHub
            </a>
          )}
          <a
            href="/contact"
            className="rounded-full border border-black/15 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary dark:border-white/15"
          >
            Discuss a similar project
          </a>
        </div>

        <nav aria-label="More projects" className="mt-12 border-t border-black/10 pt-6 dark:border-white/10">
          <a href={`/projects/${next.id}`} className="text-sm font-semibold text-primary hover:underline">
            Next project: {next.title}
          </a>
          {" · "}
          <a href="/projects" className="text-sm text-muted-foreground hover:text-primary">
            All projects
          </a>
        </nav>
      </article>
    </PageShell>
  );
}
