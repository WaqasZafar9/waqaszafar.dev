"use client";

import { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaExternalLinkAlt, FaAward, FaCertificate, FaAws, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { SiCoursera, SiGoogle, SiCisco, SiPython } from "react-icons/si";

function issuerIcon(issuer) {
  const i = issuer.toLowerCase();
  if (i.includes("amazon")) return { Icon: FaAws };
  if (i.includes("social swirl")) return { src: "/Icons/social-swirl-logo.png" };
  if (i.includes("coursera")) return { Icon: SiCoursera };
  if (i.includes("google")) return { Icon: SiGoogle };
  if (i.includes("cisco")) return { Icon: SiCisco };
  if (i.includes("digicon")) return { Icon: SiPython };
  return { Icon: FaCertificate };
}

import "swiper/css";
import "swiper/css/pagination";

const Certificates = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  const certificatesData = [
    {
      id: 1,
      title: "AWS Academy Cloud Architecting",
      issuer: "Amazon Web Services Training and Certification",
      date: "Jan 2025",
      link: "https://www.credly.com/badges/1129539a-204f-423a-97df-9493644549a6/public_url",
    },
    {
      id: 2,
      title: "Internship in Flutter Development",
      issuer: "Social Swirl",
      date: "Oct 2024",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 3,
      title: "Building a Dynamic Web App Using PHP & MySQL",
      issuer: "Coursera",
      date: "2023",
      link: "https://coursera.org/verify/R73CQWNR6WZ2",
    },
    {
      id: 4,
      title: "Object Oriented Programming in Java",
      issuer: "Coursera",
      date: "2023",
      link: "https://coursera.org/verify/KQG4G7F954N3",
    },
    {
      id: 5,
      title: "Java Fundamentals",
      issuer: "Coursera",
      date: "2023",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 6,
      title: "Introduction to Artificial Intelligence (AI)",
      issuer: "IBM, Coursera",
      date: "2024",
      link: "https://coursera.org/verify/BCZJ499ME9BG",
    },
    {
      id: 7,
      title: "Generative AI",
      issuer: "Google",
      date: "2024",
      link: "https://shorturl.at/ZqryQ",
    },
    {
      id: 8,
      title: "Oracle Database Foundations",
      issuer: "Coursera",
      date: "2023",
      link: "https://coursera.org/verify/KQG4G7F954N3",
    },
    {
      id: 9,
      title: "Ordered Data Structures",
      issuer: "Coursera",
      date: "2023",
      link: "https://coursera.org/verify/H9DEPPFDZT3B",
    },
    {
      id: 10,
      title: "Python 7 days BootCamp",
      issuer: "Digicon Valley",
      date: "2024",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 11,
      title: "Site Reliability Engineering: Measuring and Managing Reliability",
      issuer: "Google",
      date: "2024",
      link: "https://coursera.org/verify/YL8SDS856JQN",
    },
    {
      id: 12,
      title: "Developing a Google SRE Culture",
      issuer: "Google",
      date: "2024",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 13,
      title: "Networking Essentials",
      issuer: "Cisco / Cisco Networking Academy",
      date: "2024",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 14,
      title: "NDG Linux Essentials",
      issuer: "Cisco / Cisco Networking Academy",
      date: "2024",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 15,
      title: "Connect and Protect: Networks and Network Security",
      issuer: "Google",
      date: "2024",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 16,
      title: "Cyber Threat Management",
      issuer: "Cisco",
      date: "2025",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 18,
      title: "Foundations of User Experience (UX) Design",
      issuer: "Google",
      date: "",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 19,
      title: "Google Soft Skills Program",
      issuer: "Google",
      date: "",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
    {
      id: 17,
      title: "Introduction to Cybersecurity",
      issuer: "Cisco",
      date: "2025",
      link: "https://www.linkedin.com/in/m-waqas-zafar/details/certifications/",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="bg-background py-16 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="absolute top-[10%] left-[8%] w-[420px] h-[420px] bg-primary/[0.16] rounded-full blur-[130px] pointer-events-none mix-blend-screen"></div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent"></div>

      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible
              ? "animate-slide-in-left opacity-100"
              : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex justify-center mb-6">
            <button className="bg-black/5 dark:bg-white/5 text-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-black/10 hover:dark:bg-white/10 transition-colors flex items-center gap-2 border border-black/10 dark:border-white/10 backdrop-blur-sm">
              <FaAward className="text-primary" />
              Certifications
            </button>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Professional <span className="text-transparent bg-clip-text bg-linear-to-r from-foreground to-primary">Certificates</span>
          </h2>
          <div className="mt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous certificates"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-card text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 dark:border-white/15"
            >
              <FaChevronLeft className="text-xs" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next certificates"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-card text-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 dark:border-white/15"
            >
              <FaChevronRight className="text-xs" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`transition-all duration-1000 delay-300 relative ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          }`}
        >
          <Swiper
            onSwiper={(sw) => (swiperRef.current = sw)}
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={false}
            loop={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="certificate-swiper pb-24"
          >
            {certificatesData.map((cert) => (
              <SwiperSlide key={cert.id} className="h-auto">
                <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-primary/20 transition-all duration-300 border border-black/10 dark:border-white/10 group h-full flex flex-col max-w-full mx-auto relative">
                   <div className="absolute inset-0 bg-linear-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

                  <div className="relative h-40 shrink-0 overflow-hidden">
                    {(() => {
                      const { Icon, src } = issuerIcon(cert.issuer);
                      return (
                        <div
                          role="img"
                          aria-label={cert.title}
                          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 via-card to-primary/5 dark:to-black/30 transition-transform duration-500 group-hover:scale-105"
                        >
                          {src ? (
                            <img src={src} alt="" className="h-20 w-20 object-contain" />
                          ) : (
                            <Icon className="h-20 w-20 text-primary" />
                          )}
                        </div>
                      );
                    })()}
                    <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-foreground px-5 py-2 rounded-full font-medium text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2 hover:bg-primary shadow-[0_0_15px_color-mix(in_srgb,var(--color-primary)_40%,transparent)]"
                      >
                        Verify <FaExternalLinkAlt className="text-xs" />
                      </a>
                    </div>
                  </div>

                  <div className="p-5 flex flex-col flex-grow relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-primary text-[10px] font-semibold px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                        {cert.issuer}
                      </span>
                      <span className="text-muted-foreground text-[10px] flex items-center gap-1">
                        {cert.date && (<><FaCertificate className="text-muted-foreground" /> {cert.date}</>)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <div className="mt-auto">
                      <a
                        href={cert.link}
                        className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors mt-1"
                      >
                        Verify Credential{" "}
                        <FaExternalLinkAlt className="text-[10px]" />
                      </a>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <style>{`
        /* Container Styling - No side padding needed without navigation */
        .certificate-swiper {
          padding-bottom: 24px;
        }

        /* Pagination Styling - Positioned Outside Cards */
        .certificate-swiper .swiper-pagination {
          bottom: 0 !important;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          padding-top: 32px;
        }

        .certificate-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: var(--border);
          opacity: 1;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 50%;
          margin: 0 6px !important;
        }

        .certificate-swiper .swiper-pagination-bullet:hover {
          background: var(--muted-foreground);
          transform: scale(1.2);
          cursor: pointer;
        }

        .certificate-swiper .swiper-pagination-bullet-active {
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary) 100%);
          width: 40px;
          border-radius: 8px;
          box-shadow: 0 0 20px color-mix(in srgb, var(--color-primary) 40%, transparent);
        }

        /* Mobile adjustments */
        @media (max-width: 640px) {
          .certificate-swiper .swiper-pagination {
            padding-top: 24px;
          }

          .certificate-swiper .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            margin: 0 4px !important;
          }

          .certificate-swiper .swiper-pagination-bullet-active {
            width: 32px;
          }
        }

        /* Smooth slide transitions */
        .certificate-swiper .swiper-slide {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .certificate-swiper .swiper-slide-active {
          z-index: 2;
        }
      `}</style>
    </section>
  );
};

export default Certificates;
