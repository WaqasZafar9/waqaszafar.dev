"use client";

import { useEffect, useRef, useState } from "react";
import { FaDownload } from "react-icons/fa";
import { SiPython } from "react-icons/si";
import ShinyButton from "@/components/ShinyButton/ShinyButton";

const resume = "/assets/Resume.pdf";

function offsetTopUntil(el, stop) {
  let top = 0;
  let node = el;
  while (node && node !== stop) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return top;
}

const EXPERIENCE_DATA = [
  {
    id: "exp-1",
    company: "Lab 23 Technology",
    logoSrc: "/Icons/lab23.svg",
    
    title: "Associate Software Engineer",
    period: "Oct 2025 - Present",
    type: "Full-Time",
    status: "PRESENT",
    highlights: [
      "Own web and mobile features end to end across several concurrent client products: React.js, Next.js (App Router), Node.js/Express REST APIs and React Native.",
      "Integrate third-party services and headless CMSs (Strapi, Webflow CMS), and implement authentication, authorization and role-based access control.",
      "Handle technical SEO: structured data, sitemaps, redirects, Search Console and audits, including a redirect and sitemap clean-up for a client site.",
      "Use AI-assisted workflows for debugging and code review, take part in Git-based code reviews, and provide production support.",
    ],
    stack: ["React.js", "Next.js", "Node.js", "React Native", "Strapi", "Supabase", "Technical SEO"],
  },
  {
    id: "exp-2",
    company: "Lab 23 Technology",
    logoSrc: "/Icons/lab23.svg",
    
    title: "Frontend Engineer - Intern",
    period: "Jul 2025 - Oct 2025",
    type: "Internship",
    highlights: [
      "Built React and Tailwind interfaces from Figma designs into pixel-accurate, responsive layouts.",
      "Integrated REST APIs with Axios/Fetch and reduced unnecessary re-renders with memoisation and Context.",
    ],
    stack: ["React.js", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "exp-3",
    company: "Social Swirl",
    logoSrc: "/Icons/social-swirl-logo.png",
    
    title: "Flutter App Developer - Intern",
    period: "Aug 2024 - Oct 2024",
    type: "Internship",
    highlights: [
      "Developed mobile application screens in Flutter with modular, reusable UI components.",
      "Connected app features with backend APIs and improved app navigation flow and usability.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "APIs"],
  },
  {
    id: "exp-4",
    company: "Digicon Valley",
    logoIcon: SiPython,
    title: "Internship Trainee",
    period: "Apr 2024",
    type: "Internship",
    highlights: ["Completed a Python bootcamp and hands-on training as an internship trainee."],
    stack: ["Python"],
  },
];

const EDUCATION_DATA = [
  {
    institution: "Riphah International University",
    degree: "BS Computer Science",
    period: "Oct 2021 - Jul 2025",
    field: "Computer Science",
    status: "Completed",
  },
  {
    institution: "Punjab Group of Colleges",
    degree: "FSc Pre-Engineering",
    period: "2019 - 2021",
    field: "Pre-Engineering",
    status: "Completed",
  },
];

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Experience() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const timelineRef = useRef(null);
  const [nodeTops, setNodeTops] = useState([]);
  const [trackEnd, setTrackEnd] = useState(0);
  const [cardInView, setCardInView] = useState(() => EXPERIENCE_DATA.map(() => false));


  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!cards.length) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCardInView(EXPERIENCE_DATA.map(() => true));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setCardInView((prev) => {
          const next = [...prev];
          entries.forEach((entry) => {
            const idx = cardRefs.current.indexOf(entry.target);
            if (idx !== -1) next[idx] = entry.isIntersecting;
          });
          return next;
        });
      },
      { threshold: 0.15, rootMargin: "-8% 0px -8% 0px" }
    );

    cards.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return undefined;

    const measure = () => {
      const cards = cardRefs.current.filter(Boolean);
      if (!cards.length) return;

      const base = offsetTopUntil(container, document.body);
      setNodeTops(cards.map((el) => offsetTopUntil(el, document.body) - base));

      const lastCard = cards[cards.length - 1];
      setTrackEnd(
        offsetTopUntil(lastCard, document.body) - base + lastCard.offsetHeight
      );
    };

    measure();

    document.fonts?.ready?.then(measure);

    const observer = new ResizeObserver(measure);
    observer.observe(container);
    cardRefs.current.forEach((el) => el && observer.observe(el));
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handleChange = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let rafId = 0;
    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const totalScrollDistance = rect.height - windowHeight;
        if (totalScrollDistance <= 0) return;

        const scrolled = Math.max(0, -rect.top);
        const progress = Math.min(1, Math.max(0, scrolled / totalScrollDistance));
        setTimelineProgress(progress);

        let currentActive = 0;
        cardRefs.current.forEach((cardEl, idx) => {
          if (cardEl) {
            const cardRect = cardEl.getBoundingClientRect();
            if (cardRect.top <= windowHeight * 0.45) {
              currentActive = idx;
            }
          }
        });
        setActiveIndex(currentActive);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative bg-background py-20 px-4 sm:px-6 font-sans overflow-hidden min-h-screen"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/50 to-transparent" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-[340px] bg-gradient-to-r from-primary/[0.09] via-primary/[0.03] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] bottom-[-8%] h-[420px] w-[420px] rounded-full bg-primary/[0.1] blur-[130px]"
      />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-black/10 dark:border-white/10 pb-8">
          <div>
            <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              <span className="h-px w-8 bg-primary/60" />
              Experience
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Where I&apos;ve built and shipped.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted-foreground max-w-xl">
              A log of my engineering roles, product contributions, and technical growth.
            </p>
          </div>

          <ShinyButton
            href={resume}
            download="Waqas_Zafar_CV.pdf"
            className={`group !px-6 !py-3 text-xs font-medium ${FOCUS_RING}`}
          >
            Download CV
            <FaDownload className="text-[0.7rem] transition-transform duration-300 group-hover:translate-y-0.5" />
          </ShinyButton>
        </div>

        <div ref={timelineRef} className="relative mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="hidden lg:block lg:col-span-3">
            <div className="relative pl-6" style={{ height: trackEnd || undefined }}>
              <div
                className="absolute left-[32px] z-0 w-1 rounded-full bg-black/20 dark:bg-white/20 border border-black/10 dark:border-white/10"
                style={{
                  top: nodeTops[0] ?? 0,
                  height: Math.max(0, trackEnd - (nodeTops[0] ?? 0)),
                }}
              />

              <div
                className="absolute left-[32px] z-0 w-1 rounded-full bg-gradient-to-b from-foreground to-primary transition-all duration-200 ease-out shadow-[0_0_16px_color-mix(in_srgb,var(--color-primary)_95%,transparent),0_0_30px_rgba(255,255,255,0.7)]"
                style={{
                  top: nodeTops[0] ?? 0,
                  height:
                    Math.max(0, trackEnd - (nodeTops[0] ?? 0)) *
                    Math.min(1, Math.max(0.02, timelineProgress)),
                }}
              />

              <div className="relative z-10">
                {EXPERIENCE_DATA.map((exp, idx) => {
                  const isActive = activeIndex === idx;
                  const isPassed = activeIndex > idx;
                  return (
                    <button
                      key={exp.id}
                      onClick={() => {
                        cardRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                      }}
                      className="group absolute left-0 flex -translate-y-1/2 items-center gap-4 text-left transition-all duration-300 cursor-pointer"
                      style={{
                        top: nodeTops[idx] === undefined ? idx * 160 : nodeTops[idx],
                      }}
                    >
                      <div
                        className={`flex h-5 w-5 items-center justify-center rounded-full transition-all duration-300 ${
                          isActive
                            ? "bg-foreground scale-125 shadow-[0_0_20px_rgba(255,255,255,1),0_0_35px_color-mix(in_srgb,var(--color-primary)_90%,transparent)]"
                            : isPassed
                            ? "bg-primary scale-105 shadow-[0_0_12px_color-mix(in_srgb,var(--color-primary)_60%,transparent)]"
                            : "bg-muted border-2 border-black/30 dark:border-white/30"
                        }`}
                      >
                        {isActive && <span className="h-2 w-2 rounded-full bg-background" />}
                      </div>

                      <div className="transition-all duration-300">
                        <p
                          className={`text-xs sm:text-sm font-bold tracking-wide transition-colors ${
                            isActive ? "text-foreground scale-105" : "text-muted-foreground group-hover:text-foreground/90"
                          }`}
                        >
                          {exp.company}
                        </p>
                        <p
                          className={`text-[0.75rem] transition-colors ${
                            isActive ? "text-primary font-semibold" : "text-muted-foreground/70"
                          }`}
                        >
                          {exp.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 space-y-10 sm:space-y-12 lg:space-y-16 pb-12">
            {EXPERIENCE_DATA.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={item.id}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:blur-none ${
                    cardInView[index]
                      ? "opacity-100 translate-y-0 blur-none"
                      : "opacity-0 translate-y-10 blur-[6px]"
                  }`}
                  style={{
                    zIndex: index + 10,
                  }}
                >
                  <article
                    className={`group relative rounded-2xl border transition-all duration-500 bg-card/95 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] ${
                      isActive
                        ? "border-black/25 dark:border-white/25 shadow-[0_25px_60px_rgba(0,0,0,0.12),0_0_35px_color-mix(in_srgb,var(--color-primary)_15%,transparent)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_35px_color-mix(in_srgb,var(--color-primary)_15%,transparent)] scale-[1.01]"
                        : "border-black/10 dark:border-white/10 opacity-90 hover:border-black/20 hover:dark:border-white/20"
                    }`}
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-black/10 dark:border-white/10 pb-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-black/15 dark:border-white/15 bg-black/[0.06] dark:bg-white/[0.06] p-2.5 shadow-inner">
                          {item.logoSrc ? (
                            <img src={item.logoSrc} alt={`${item.company} logo`} className="h-full w-full object-contain" />
                          ) : item.logoIcon ? (
                            <item.logoIcon aria-label={`${item.company} logo`} className="h-full w-full text-primary" />
                          ) : (
                            <span className="text-sm font-bold text-foreground">{item.logoText}</span>
                          )}
                        </div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                            {item.title}
                          </h3>
                          <div className="mt-1 flex items-center gap-2.5">
                            <p className="text-sm font-semibold text-primary">
                              {item.company}
                            </p>
                            <span className="h-1 w-1 rounded-full bg-black/30 dark:bg-white/30" />
                            <span className="text-xs text-muted-foreground">{item.type}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-col sm:items-end justify-between gap-1 text-xs text-muted-foreground">
                        <span className="font-mono text-[0.6875rem] sm:text-xs font-medium text-foreground/80 bg-black/[0.05] dark:bg-white/[0.05] px-2.5 sm:px-3 py-1 rounded-full border border-black/10 dark:border-white/10 whitespace-nowrap">
                          {item.period}
                        </span>
                        {item.status && (
                          <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-wider uppercase text-primary mt-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                            {item.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/80" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-2 pt-5 border-t border-black/[0.08] dark:border-white/[0.08]">
                      <span className="text-[0.7rem] uppercase tracking-wider font-semibold text-muted-foreground mr-1">
                        Stack:
                      </span>
                      {item.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-black/10 dark:border-white/10 bg-black/[0.04] dark:bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted-foreground transition-all duration-300 hover:border-black/25 hover:dark:border-white/25 hover:text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Experience;
