"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaAws, FaUniversity, FaHandshake, FaBullhorn } from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1];

const VOLUNTEER_DATA = [
  {
    id: "codemo",
    role: "Marketing Team Lead",
    org: "Codemo Teams",
    period: "Apr 2024 - Jan 2026",
    icon: FaBullhorn,
    summary:
      "Led a marketing team and ran outreach and event operations for programs and webinars, using Google Forms/Sheets and ClickUp.",
  },
  {
    id: "aws-club",
    role: "Co-Lead",
    org: "AWS Learning Club, Riphah",
    period: "Nov 2024 - May 2025",
    icon: FaAws,
    summary:
      "Co-led the university's AWS learning club, helping fellow students get started with cloud computing.",
  },
  {
    id: "sig",
    role: "Core Team Member",
    org: "Special Interest Group, Riphah",
    period: "Apr 2024 - May 2025",
    icon: FaUniversity,
    summary:
      "Served on the core team of the university's Special Interest Group, helping organise technical events and activities.",
  },
  {
    id: "softec",
    role: "Campus Ambassador",
    org: "SOFTEC'24, Riphah",
    period: "Dec 2023 - Aug 2024",
    icon: FaHandshake,
    summary:
      "Represented Riphah International University Lahore as a SOFTEC'24 ambassador.",
  },
];

function Volunteering() {
  const reduce = useReducedMotion();

  return (
    <section
      id="volunteering"
      className="relative overflow-hidden bg-background px-4 py-16 sm:py-24"
    >
      <div className="absolute top-0 left-0 h-px w-full bg-linear-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container mx-auto max-w-6xl">
        <p className="mb-3 flex items-center justify-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
          Volunteering &amp; Leadership
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
        </p>
        <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight text-foreground md:mb-14 md:text-3xl">
          Community work and leadership
        </h2>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {VOLUNTEER_DATA.map(({ id, role, org, period, icon: Icon, summary }, i) => (
            <motion.li
              key={id}
              className="flex"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.08 }}
            >
              <article className="group flex w-full flex-col rounded-2xl border border-black/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-20px_color-mix(in_srgb,var(--color-primary)_45%,transparent)] dark:border-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-black/15 bg-black/[0.06] p-2.5 text-primary transition-colors duration-300 group-hover:bg-primary/10 dark:border-white/15 dark:bg-white/[0.06]">
                    <Icon className="h-full w-full" aria-hidden="true" />
                  </div>
                  <span className="whitespace-nowrap rounded-full border border-black/10 bg-black/[0.05] px-2.5 py-1 font-mono text-[0.65rem] font-medium text-muted-foreground dark:border-white/10 dark:bg-white/[0.05]">
                    {period}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {role}
                </h3>
                <p className="mt-1 text-sm font-semibold text-primary">{org}</p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {summary}
                </p>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Volunteering;
