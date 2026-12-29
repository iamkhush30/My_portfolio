"use client";

import React, { useRef, useEffect, useMemo, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/shared/ui/badge";
import { ClipWipeHeading, SoftCrossfade } from "@/shared/ui/motion-primitives";
import type { ProjectCategory, ProjectItem } from "@/data/projects";
import { cn } from "@/shared/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export type VaultProjectSummary = Pick<
  ProjectItem,
  | "id"
  | "slug"
  | "title"
  | "category"
  | "tagline"
  | "summary"
  | "image"
  | "hasLivePreview"
  | "isDraftSlot"
>;

const VAULT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: "DevOps", label: "DevOps & Cloud" },
  { id: "UI/UX Design", label: "UI/UX Design" },
];

export default function LayeredPanelReveal({
  projects,
}: {
  projects: VaultProjectSummary[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProjectCategory>("DevOps");
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  const filteredProjects = useMemo(
    () => projects.filter((project) => project.category === activeTab),
    [projects, activeTab]
  );

  const tabCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      DevOps: 0,
      "UI/UX Design": 0,
    };
    projects.forEach((project) => {
      counts[project.category] += 1;
    });
    return counts;
  }, [projects]);

  useEffect(() => {
    const prefetchAll = () => {
      projects.forEach((project) => {
        router.prefetch(`/${project.slug}`);
      });
    };

    if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") {
      const idleId = window.requestIdleCallback(prefetchAll);
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = globalThis.setTimeout(prefetchAll, 400);
    return () => globalThis.clearTimeout(timerId);
  }, [router, projects]);

  const handleTabChange = useCallback(
    (tab: ProjectCategory) => {
      if (tab === activeTab) return;
      setActiveTab(tab);

      const vaultEl = document.getElementById("vault");
      if (vaultEl) {
        const rect = vaultEl.getBoundingClientRect();
        if (rect.top < -20) {
          if (window.__lenis) {
            window.__lenis.scrollTo(vaultEl, {
              offset: 0,
              duration: 0.5,
              force: true,
            });
          } else {
            vaultEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    },
    [activeTab]
  );

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const cards = cardsRef.current.slice(0, filteredProjects.length).filter(Boolean);
    const total = cards.length;
    if (total === 0) return;

    // Use gsap.matchMedia for desktop-only pinning (768px and above)
    // On mobile (< 768px), we use native buttery-smooth scrolling with no pin trapping
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      cards.forEach((card, i) => {
        gsap.set(card, {
          yPercent: i === 0 ? 0 : 100,
          scale: 1,
          opacity: 1,
          zIndex: i,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${Math.max(0, total - 1) * window.innerHeight}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      cards.forEach((_, i) => {
        if (i === total - 1) return;

        tl.set(cards[i + 1], { zIndex: total + i });

        tl.to(cards[i + 1], {
          yPercent: 0,
          ease: "power3.inOut",
        }).to(
          cards[i],
          {
            scale: 0.92,
            opacity: 0.85,
          },
          "<"
        );
      });
    });

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, [activeTab, filteredProjects.length]);

  cardsRef.current = [];

  return (
    <section aria-labelledby="vault-heading" className="relative w-full">
      {/* ── DESKTOP PINNED CINEMATIC CARDS (md and up) ── */}
      <div
        ref={sectionRef}
        className="hidden md:block relative w-full"
        style={{ height: "100vh" }}
      >
        <div className="absolute top-0 left-0 w-full z-40 px-6 md:px-12 pt-8 pointer-events-none">
          <div className="max-w-6xl mx-auto flex items-end justify-between gap-6">
            <div>
              <SoftCrossfade>
                <span className="text-label text-primary uppercase tracking-widest font-mono text-xs block">
                  Selected Archive
                </span>
              </SoftCrossfade>
              <ClipWipeHeading as="h2" className="text-heading text-foreground mt-2">
                <span id="vault-heading">My Vault</span>
              </ClipWipeHeading>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="pointer-events-auto relative inline-flex items-center p-1 rounded-full bg-white border border-border shadow-sm"
            >
              {VAULT_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleTabChange(tab.id)}
                    className={cn(
                      "relative px-4 py-2 rounded-full text-xs font-mono font-semibold transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap z-10",
                      isActive
                        ? "text-white"
                        : "text-slate-600 hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="vault-active-pill-desktop"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#0A0F1E] shadow-sm -z-10"
                      />
                    )}
                    <span>{tab.label}</span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded-full text-[10px] leading-none font-mono transition-colors duration-200",
                        isActive
                          ? "bg-white/15 text-blue-300"
                          : "bg-slate-100 text-slate-500"
                      )}
                    >
                      {tabCounts[tab.id]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredProjects.map((project, i) => (
          <div
            key={`${activeTab}-${project.id}`}
            ref={(el) => {
              if (el) cardsRef.current[i] = el;
            }}
            className="absolute inset-0 flex items-start justify-center px-6 pt-[220px]"
          >
            <motion.div
              initial={i === 0 ? { opacity: 0, y: 24, scale: 0.985 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-[1100px]"
            >
              <DesktopCard
                project={project}
                onPrefetch={() => router.prefetch(`/${project.slug}`)}
              />
            </motion.div>
          </div>
        ))}
      </div>

      {/* ── MOBILE RESPONSIVE VAULT FEED (< md) ── */}
      {/* Free-scrolling, native momentum, touch-friendly, zero pinning glitches */}
      <div className="block md:hidden px-4 pt-10 pb-16">
        <div className="mb-5">
          <SoftCrossfade>
            <span className="text-label text-primary uppercase tracking-widest font-mono text-xs font-semibold block">
              Selected Archive
            </span>
          </SoftCrossfade>
          <ClipWipeHeading as="h2" className="text-3xl font-extrabold text-foreground mt-1 tracking-tight">
            My Vault
          </ClipWipeHeading>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mb-6 relative grid grid-cols-2 gap-1 p-1 rounded-full bg-white border border-border shadow-sm w-full"
        >
          {VAULT_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id)}
                className={cn(
                  "relative px-3 py-2 rounded-full text-[11px] font-mono font-semibold transition-colors duration-200 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap z-10",
                  isActive
                    ? "text-white"
                    : "text-slate-600 hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="vault-active-pill-mobile"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#0A0F1E] shadow-sm -z-10"
                  />
                )}
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "px-1.5 py-0.5 rounded-full text-[10px] leading-none font-mono transition-colors duration-200",
                    isActive
                      ? "bg-white/15 text-blue-300"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {tabCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            {filteredProjects.map((project) => (
              <MobileCard
                key={project.id}
                project={project}
                onPrefetch={() => router.prefetch(`/${project.slug}`)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/** Desktop Card with Split Screen Presentation */
function DesktopCard({
  project,
  onPrefetch,
}: {
  project: VaultProjectSummary;
  onPrefetch: () => void;
}) {
  return (
    <Link
      href={`/${project.slug}`}
      prefetch={true}
      onMouseEnter={onPrefetch}
      onFocus={onPrefetch}
      className="w-full max-w-[1100px] h-[clamp(440px,55vh,520px)] rounded-2xl bg-white shadow-xl overflow-hidden grid grid-cols-[1.05fr_1fr] border border-border group hover:border-primary/50 transition-colors"
    >
      <div className="p-8 lg:p-10 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs uppercase tracking-widest font-mono text-primary font-bold">
              {project.category}
            </span>
            <span className="text-xs font-mono text-muted-foreground opacity-60">·</span>
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider truncate">
              {project.tagline}
            </span>
          </div>

          <h3 className="mt-2 text-[clamp(24px,3.2vw,40px)] font-extrabold leading-tight text-slate-900 group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <p className="mt-4 text-sm text-slate-600 max-w-[560px] line-clamp-3 leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Badge variant="capsule" className="bg-slate-900 text-white border-slate-900 text-[11px] font-mono">
            CASE STUDY
          </Badge>
          {project.hasLivePreview && (
            <Badge variant="capsule" className="bg-emerald-50 text-emerald-700 border-emerald-300 text-[11px] font-mono">
              LIVE PREVIEW
            </Badge>
          )}
          {project.isDraftSlot && (
            <Badge variant="capsule" className="bg-blue-50 text-blue-700 border-blue-200 text-[11px] font-mono">
              DEVOPS SLOT
            </Badge>
          )}
        </div>
      </div>

      <ProjectCardVisual
        project={project}
        className="relative bg-slate-950 overflow-hidden"
      />
    </Link>
  );
}

function ProjectCardVisual({
  project,
  className,
}: {
  project: VaultProjectSummary;
  className: string;
}) {
  if (project.image) {
    return (
      <div className={className}>
        <Image
          src={project.image}
          alt={`${project.title} - ${project.category} case study showcase preview by Khush Makwana`}
          fill
          sizes="(max-width: 1024px) 50vw, 550px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} flex items-center justify-center bg-[#080B14] p-5 sm:p-8`}
      role="img"
      aria-label={`${project.title} architecture preview, not a project screenshot`}
    >
      <div aria-hidden="true" className="w-full max-w-md">
        <p className="mb-5 text-center text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-blue-300">
          Architecture Preview · Not a Screenshot
        </p>
        <div className="flex items-center justify-center gap-2 sm:gap-3">
          <div className="min-w-0 flex-1 rounded-xl border border-blue-400/30 bg-blue-950/40 px-2 py-3 text-center sm:px-4">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-blue-300">
              Public
            </span>
            <span className="mt-1 block text-xs font-bold text-white sm:text-sm">
              ALB · HTTP
            </span>
          </div>
          <ArrowRight size={16} className="shrink-0 text-blue-400" />
          <div className="min-w-0 flex-1 rounded-xl border border-emerald-400/30 bg-emerald-950/30 px-2 py-3 text-center sm:px-4">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-emerald-300">
              Private
            </span>
            <span className="mt-1 block text-xs font-bold text-white sm:text-sm">
              EC2 · Apache
            </span>
          </div>
        </div>
        <p className="mt-4 text-center text-[10px] font-mono text-slate-400 sm:text-xs">
          Auto Scaling · 2–4 instances · 2 Availability Zones
        </p>
      </div>
    </div>
  );
}

/** Mobile Touch-Optimized Card - Crisp, Full Width, Native Scrolling */
function MobileCard({
  project,
  onPrefetch,
}: {
  project: VaultProjectSummary;
  onPrefetch: () => void;
}) {
  return (
    <Link
      href={`/${project.slug}`}
      prefetch={true}
      onTouchStart={onPrefetch}
      onFocus={onPrefetch}
      className="block w-full rounded-2xl bg-white border border-border shadow-md overflow-hidden active:scale-[0.99] transition-transform"
    >
      {/* Top Project Visual */}
      <div className="relative w-full h-[180px] xs:h-[210px] bg-slate-950 overflow-hidden">
        <ProjectCardVisual
          project={project}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <Badge variant="capsule" className="bg-slate-900/90 text-white border-white/20 text-[10px] font-mono backdrop-blur-md">
            {project.category}
          </Badge>
        </div>
      </div>

      {/* Content Details */}
      <div className="p-4 xs:p-5 flex flex-col justify-between space-y-3">
        <div>
          <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider block">
            {project.tagline}
          </span>
          <h3 className="text-lg xs:text-xl font-bold text-slate-900 leading-snug mt-1">
            {project.title}
          </h3>
          <p className="mt-2 text-xs xs:text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Card Footer with CTA */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-primary">CASE STUDY</span>
            {project.hasLivePreview && (
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                LIVE
              </span>
            )}
          </div>
          <span className="text-xs font-mono text-primary font-semibold flex items-center gap-1">
            <span>Explore</span>
            <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
