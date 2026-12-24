"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheck,
} from "react-icons/fa";

const EASE = [0.22, 1, 0.36, 1];

const EDUCATION_DATA = [
  {
    degree: "BS Computer Science",
    institution: "Riphah International University",
    location: "Lahore, Pakistan",
    period: "Oct 2021 - Jul 2025",
    description:
      "Coursework in web and mobile development, databases, AI, site reliability and information security.",
    achievements: [
      "Final year project: Unity Stack, a MERN platform connecting senior and junior developers.",
      "Community work: SIG core team, AWS Learning Club co-lead, SOFTEC'24 ambassador and Codemo Teams marketing lead.",
    ],
  },
  {
    degree: "FSc Pre-Engineering",
    institution: "Punjab Group of Colleges",
    location: "Lahore, Pakistan",
    period: "2019 - 2021",
    description: "Pre-Engineering stream.",
    achievements: [],
  },
];

function Education() {
  const reduce = useReducedMotion();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-background px-4 py-16 sm:py-24"
    >
      <div className="absolute top-0 left-0 h-px w-full bg-linear-to-r from-transparent via-primary/50 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.08] blur-[140px]"
      />

      <div className="container relative mx-auto max-w-5xl">
        <p className="mb-3 flex items-center justify-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-muted-foreground">
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
          Education
          <span aria-hidden="true" className="h-px w-8 bg-primary/70" />
        </p>
        <h2 className="mb-12 text-center text-2xl font-semibold tracking-tight text-foreground md:mb-16 md:text-3xl">
          Where I studied
        </h2>

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-black/15 dark:bg-white/10 md:left-1/2"
          />
          {/* Fill, drawn as the section scrolls into view */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-[2px] -translate-x-1/2 origin-top bg-primary shadow-[0_0_12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)] md:left-1/2"
            style={{ scaleY: reduce ? 1 : fill }}
          />

          <ol className="space-y-10 md:space-y-14">
            {EDUCATION_DATA.map((edu, index) => {
              const fromLeft = index % 2 === 0;
              return (
                <li
                  key={edu.degree}
                  className={`relative flex items-start md:items-center ${
                    fromLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <motion.div
                    className="absolute left-4 z-10 -translate-x-1/2 md:left-1/2"
                    initial={reduce ? false : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary bg-background">
                      <FaGraduationCap className="text-sm text-primary" aria-hidden="true" />
                    </div>
                  </motion.div>

                  <motion.article
                    className={`w-full rounded-2xl border border-black/10 bg-card p-5 pl-5 shadow-sm transition-colors hover:border-primary/40 dark:border-white/10 sm:p-6 ml-12 md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      fromLeft ? "md:mr-auto" : "md:ml-auto"
                    }`}
                    initial={reduce ? false : { opacity: 0, x: fromLeft ? -32 : 32 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <h3 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-primary sm:text-base">
                      {edu.institution}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-primary" aria-hidden="true" />
                        {edu.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FaCalendarAlt className="text-primary" aria-hidden="true" />
                        {edu.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                      {edu.description}
                    </p>

                    {edu.achievements.length > 0 && (
                      <ul className="mt-4 space-y-2 border-t border-black/10 pt-4 dark:border-white/10">
                        {edu.achievements.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                          >
                            <FaCheck
                              className="mt-1 shrink-0 text-[0.65rem] text-primary"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Education;
