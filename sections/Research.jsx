"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaFlask,
  FaPenNib,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { SiOrcid } from "react-icons/si";

const EASE = [0.22, 1, 0.36, 1];

const GITHUB_BADGES = ["Pull Shark x3", "Pair Extraordinaire x2", "Quickdraw", "YOLO"];
const INTEGRATIONS = [
  "Recharge",
  "Gorgias",
  "AfterShip",
  "Smile.io",
  "Postscript",
  "Skio",
  "Okendo",
  "KnoCommerce",
];

const CARDS = [
  {
    id: "open-source",
    icon: FaGithub,
    eyebrow: "Contributions",
    title: "Open source on GitHub",
    body: "Public projects, coursework builds and collaboration on GitHub since 2023, recognised with these GitHub achievements:",
    chips: GITHUB_BADGES,
    link: { href: "https://github.com/WaqasZafar9", label: "github.com/WaqasZafar9" },
  },
  {
    id: "integration-research",
    icon: FaFlask,
    eyebrow: "Research",
    title: "Integration research",
    body: "Researched and documented OAuth 2.0 flows, scopes, rate limits and endpoints for eight e-commerce integrations while building Zanderio AI:",
    chips: INTEGRATIONS,
  },
  {
    id: "writing",
    icon: FaPenNib,
    eyebrow: "Writing",
    title: "Articles on Medium",
    body: "How to Transition from Frontend to Backend Development, a step-by-step roadmap to becoming a full-stack engineer (Aug 2026).",
    link: {
      href: "https://medium.com/@waqaszafar01/how-to-transition-from-frontend-to-backend-development-a-complete-roadmap-eeeba70592ef",
      label: "Read the article",
    },
  },
];

function Research() {
  const reduce = useReducedMotion();

  return (
    <section
      id="research"
      className="relative overflow-hidden bg-background px-4 py-16 sm:py-24"
    >
      <div className="absolute top-0 left-0 h-px w-full bg-linear-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container mx-auto max-w-6xl">
        <p className="mb-3 flex items-center justify-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
          Contributions &amp; Research
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
        </p>
        <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight text-foreground md:mb-14 md:text-3xl">
          What I share beyond client work
        </h2>

        <ul className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CARDS.map(({ id, icon: Icon, eyebrow, title, body, chips, link }, i) => (
            <motion.li
              key={id}
              className="flex"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.08 }}
            >
              <article className="group flex w-full flex-col rounded-2xl border border-black/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-20px_color-mix(in_srgb,var(--color-primary)_45%,transparent)] dark:border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/15 bg-black/[0.06] p-2.5 text-primary transition-colors duration-300 group-hover:bg-primary/10 dark:border-white/15 dark:bg-white/[0.06]">
                    <Icon className="h-full w-full" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-primary">
                    {eyebrow}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>

                {chips && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-black/10 bg-black/[0.05] px-2.5 py-1 text-xs font-medium text-foreground/90 dark:border-white/10 dark:bg-white/[0.05]"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                )}

                {link && (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                  >
                    {link.label}
                    <FaArrowUpRightFromSquare className="text-[0.65rem]" aria-hidden="true" />
                  </a>
                )}
              </article>
            </motion.li>
          ))}
        </ul>

        <motion.div
          className="mt-8 flex justify-center"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}
        >
          <a
            href="https://orcid.org/0009-0000-5849-7038"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-card px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary dark:border-white/10"
          >
            <SiOrcid className="text-base text-primary" aria-hidden="true" />
            ORCID 0009-0000-5849-7038
            <FaArrowUpRightFromSquare className="text-[0.65rem]" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Research;
