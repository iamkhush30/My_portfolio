"use client";

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/features/header';
import { Footer } from '@/features/footer';
import { Badge } from '@/shared/ui/badge';
import {
  ClipWipeHeading,
  EaseUpHeading,
  SoftCrossfade,
  StaggerRise,
} from '@/shared/ui/motion-primitives';
import { Breadcrumbs } from '@/features/case-study/breadcrumbs';
import { StickySectionNav, SectionLink } from '@/features/case-study/sticky-section-nav';
import { ProjectNav, type AdjacentProjects } from '@/features/case-study/project-nav';
import { MobileScreenGallery } from '@/features/case-study/mobile-screen-gallery';
import { WatchScreenGallery } from '@/features/case-study/watch-screen-gallery';
import { ManagedImage, usePreloadImages } from '@/shared/ui/managed-image';
import type { ProjectItem } from '@/data/projects';
import { siteConfig } from '@/shared/lib/site-config';
import { cn } from '@/shared/lib/utils';
import {
  Palette,
  Layout,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  BarChart2,
  LayoutDashboard,
  Briefcase,
  ArrowLeftRight,
  FileText,
  User,
  Layers,
  Zap,
  Smartphone,
  Sparkles,
  Mail,
  Lock,
  Bell,
  Receipt,
  Package,
  CreditCard,
  ShieldCheck,
  Watch,
  HeartPulse,
  AlarmClock,
  Phone,
  Mic,
  Calculator,
  MapPin,
  Calendar,
  Settings,
  LogIn,
  Ruler,
  Target,
  History,
  MessageSquareWarning,
  ArrowUpRight,
  Github,
} from 'lucide-react';

const DESIGN_ICONS: Record<string, React.ReactNode> = {
  BarChart2: <BarChart2 className="w-5 h-5 text-primary" />,
  LayoutDashboard: <LayoutDashboard className="w-5 h-5 text-primary" />,
  Briefcase: <Briefcase className="w-5 h-5 text-primary" />,
  ArrowLeftRight: <ArrowLeftRight className="w-5 h-5 text-primary" />,
  FileText: <FileText className="w-5 h-5 text-primary" />,
  User: <User className="w-5 h-5 text-primary" />,
  Layers: <Layers className="w-5 h-5 text-primary" />,
  Zap: <Zap className="w-5 h-5 text-primary" />,
  Smartphone: <Smartphone className="w-5 h-5 text-primary" />,
  Sparkles: <Sparkles className="w-5 h-5 text-primary" />,
  Bell: <Bell className="w-5 h-5 text-primary" />,
  Receipt: <Receipt className="w-5 h-5 text-primary" />,
  Package: <Package className="w-5 h-5 text-primary" />,
  CreditCard: <CreditCard className="w-5 h-5 text-primary" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-primary" />,
  Watch: <Watch className="w-5 h-5 text-primary" />,
  HeartPulse: <HeartPulse className="w-5 h-5 text-primary" />,
  AlarmClock: <AlarmClock className="w-5 h-5 text-primary" />,
  Phone: <Phone className="w-5 h-5 text-primary" />,
  Mic: <Mic className="w-5 h-5 text-primary" />,
  Calculator: <Calculator className="w-5 h-5 text-primary" />,
  MapPin: <MapPin className="w-5 h-5 text-primary" />,
  Calendar: <Calendar className="w-5 h-5 text-primary" />,
  Settings: <Settings className="w-5 h-5 text-primary" />,
  LogIn: <LogIn className="w-5 h-5 text-primary" />,
  Ruler: <Ruler className="w-5 h-5 text-primary" />,
  Target: <Target className="w-5 h-5 text-primary" />,
  History: <History className="w-5 h-5 text-primary" />,
};

export const DesignProjectTemplate: React.FC<{
  project: ProjectItem;
  adjacentProjects: AdjacentProjects;
}> = ({ project, adjacentProjects }) => {
  const [activeScreenIndex, setActiveScreenIndex] = useState<number>(0);
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  const proofImageUrls = useMemo(
    () => (project.proofScreens || []).map((s) => s.image),
    [project.proofScreens]
  );
  usePreloadImages(proofImageUrls, activeScreenIndex);

  const sections: SectionLink[] = [
    { id: 'overview', label: '01. Overview' },
    { id: 'screens', label: '02. Screen Breakdown' },
    { id: 'design-system', label: '03. Design System' },
    { id: 'research', label: '04. Insights & Heuristics' },
    {
      id: 'prototype',
      label:
        project.mobileShowcase?.length || project.watchShowcase?.length
          ? '05. Interactive Screens'
          : project.proofScreens
        ? '05. Production Interface'
        : project.uxDecisions
        ? '05. Design Architecture'
        : '05. Interactive Prototype',
    },
  ];

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    headline: project.title,
    description: project.seoDescription,
    author: {
      '@type': 'Person',
      name: siteConfig.name,
      url: baseUrl,
    },
    datePublished: project.date ? `${project.date}-01-01` : undefined,
    image: project.image ? `${baseUrl}${project.image}` : undefined,
    url: `${baseUrl}/${project.slug}`,
    keywords: project.tools.join(', '),
  };

  return (
    <main className="relative min-h-screen bg-background overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header />

      <div className="relative z-10 pt-24 sm:pt-32 md:pt-36 pb-16 sm:pb-20">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
          {/* Breadcrumbs */}
          <Breadcrumbs projectTitle={project.title} projectSlug={project.slug} />

          {/* Top Hero Section */}
          <div className="mb-10 sm:mb-16 md:mb-20">
            <SoftCrossfade immediate>
              <div className="flex flex-wrap items-center gap-2 mb-3 sm:mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
                  {project.category} Case Study
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono text-muted-foreground bg-slate-100 border border-slate-200">
                  {project.role}
                </span>
              </div>
            </SoftCrossfade>

            <ClipWipeHeading
              as="h1"
              immediate
              className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight leading-[1.15] sm:leading-[1.1] mb-4 sm:mb-6 max-w-4xl break-words"
            >
              {project.title}
            </ClipWipeHeading>

            <SoftCrossfade immediate delay={0.08}>
              <p className="text-sm sm:text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed mb-6 sm:mb-8">
                {project.subtitle}
              </p>
            </SoftCrossfade>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {project.figmaUrl ? (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-xs font-mono font-semibold"
                >
                  <Palette size={15} />
                  <span>Explore Figma Design</span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              ) : project.githubUrl ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors text-xs font-mono font-semibold"
                  >
                    <Github size={14} />
                    <span>View UI on GitHub</span>
                    <ExternalLink size={12} className="opacity-60" />
                  </a>
                  {project.availabilityNote && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-mono">
                      <Lock size={12} className="shrink-0" />
                      <span>{project.availabilityNote}</span>
                    </span>
                  )}
                </div>
              ) : project.repoRequest ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${siteConfig.links.email}?subject=${encodeURIComponent(project.repoRequest.subject)}`}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors text-xs font-mono font-semibold"
                  >
                    <Mail size={14} />
                    <span>{project.repoRequest.label}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-mono">
                    <Lock size={12} className="shrink-0" />
                    <span>{project.repoRequest.note || 'Private repository'}</span>
                  </span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>TODO: Add direct Figma prototype URL</span>
                </div>
              )}
            </div>

            {/* Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border">
              {project.metrics.map((metric, i) => (
                <StaggerRise key={i} index={i} immediate>
                  <div className="p-4 sm:p-5 rounded-xl bg-white border border-border shadow-sm min-w-0 h-full">
                    <span className="block text-2xl sm:text-3xl font-extrabold font-mono text-primary">
                      {metric.value}
                    </span>
                    <span className="block text-[11px] sm:text-xs font-mono uppercase tracking-wider text-foreground font-semibold mt-1">
                      {metric.label}
                    </span>
                    {metric.note && (
                      <span className="block text-[11px] sm:text-xs text-muted-foreground mt-1 leading-snug">
                        {metric.note}
                      </span>
                    )}
                  </div>
                </StaggerRise>
              ))}
            </div>
          </div>

          {/* Main Layout: Sticky TOC on XL desktop + Full-Width Content Body on Mobile/Tablet */}
          <div className="flex flex-col xl:flex-row gap-10 xl:gap-14 items-start relative w-full">
            {/* Sticky TOC on desktop (strictly hidden on mobile & tablets) */}
            <StickySectionNav sections={sections} />

            {/* Content Body */}
            <div className="w-full flex-1 min-w-0 space-y-12 sm:space-y-20 xl:space-y-24">
              {/* 01. Overview */}
              <section id="overview" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <SoftCrossfade>
                    <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                      01 · Design Narrative & Challenge
                    </span>
                  </SoftCrossfade>
                  <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                    Project Overview
                  </EaseUpHeading>
                </div>

                <SoftCrossfade delay={0.06} className="prose prose-slate max-w-none text-foreground/80 leading-relaxed space-y-4">
                  <p className="text-sm sm:text-base md:text-lg font-medium text-foreground leading-relaxed">
                    {project.summary}
                  </p>
                  {project.archivedParagraph && (
                    <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border-l-4 border-primary text-xs sm:text-sm md:text-base text-foreground/90 my-4 leading-relaxed">
                      {project.archivedParagraph}
                    </div>
                  )}
                </SoftCrossfade>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
                  {project.challenge && (
                    <StaggerRise index={0} className="min-w-0 h-full">
                      <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-border space-y-2.5 sm:space-y-3 min-w-0 h-full">
                        <div className="flex items-center gap-2 text-rose-600 font-mono text-xs uppercase tracking-wider font-bold">
                          <AlertCircle size={15} className="shrink-0" />
                          <span>The Challenge</span>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                          {project.challenge}
                        </p>
                      </div>
                    </StaggerRise>
                  )}
                  {project.solution && (
                    <StaggerRise index={1} className="min-w-0 h-full">
                      <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-border space-y-2.5 sm:space-y-3 min-w-0 h-full">
                        <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider font-bold">
                          <Sparkles size={15} className="shrink-0" />
                          <span>The Design Solution</span>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </StaggerRise>
                  )}
                </div>

                {/* Design Ownership & optional User Feedback (e.g. ServiceTrack) */}
                {project.designOwnershipNote && (
                  <div
                    className={cn(
                      'grid grid-cols-1 gap-3 sm:gap-4 w-full min-w-0',
                      project.designOwnershipNote.feedbackTitle &&
                        project.designOwnershipNote.feedbackText &&
                        'md:grid-cols-2'
                    )}
                  >
                    <StaggerRise index={0} className="min-w-0 h-full">
                      <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 border border-border space-y-2 min-w-0 h-full">
                        <div className="flex items-center gap-2 text-primary font-mono text-xs uppercase tracking-wider font-bold">
                          <Palette size={14} className="shrink-0" />
                          <span>{project.designOwnershipNote.ownershipTitle}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                          {project.designOwnershipNote.ownershipText}
                        </p>
                      </div>
                    </StaggerRise>
                    {project.designOwnershipNote.feedbackTitle &&
                      project.designOwnershipNote.feedbackText && (
                        <StaggerRise index={1} className="min-w-0 h-full">
                          <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2 min-w-0 h-full">
                            <div className="flex items-center gap-2 text-blue-700 font-mono text-xs uppercase tracking-wider font-bold">
                              <CheckCircle2 size={14} className="shrink-0" />
                              <span>{project.designOwnershipNote.feedbackTitle}</span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                              {project.designOwnershipNote.feedbackText}
                            </p>
                          </div>
                        </StaggerRise>
                      )}
                  </div>
                )}

                {/* Tools Stack */}
                <StaggerRise index={1} className="pt-2 sm:pt-4">
                  <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider block mb-2.5 sm:mb-3 font-semibold">
                    Design & Prototyping Tools
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tools.map((tool) => (
                      <Badge
                        key={tool}
                        variant="outline"
                        className="rounded-full border-primary/20 text-primary bg-primary/10 px-3 sm:px-4 py-1 text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase"
                      >
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </StaggerRise>
              </section>

              {/* 02. Screen Breakdown */}
              {project.screens && (
                <section id="screens" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        02 · Interface Architecture
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Screen Breakdown & Flows
                    </EaseUpHeading>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 w-full min-w-0">
                    {project.screens.map((screen, idx) => (
                      <StaggerRise key={idx} index={idx} className="min-w-0 h-full">
                        <div
                          className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-border space-y-2.5 sm:space-y-3 hover:border-primary/40 hover:shadow-md transition-[border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group min-w-0 h-full"
                        >
                        {project.hideScreenCount ? (
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
                              {screen.iconName && DESIGN_ICONS[screen.iconName]
                                ? DESIGN_ICONS[screen.iconName]
                                : <Layout className="w-5 h-5 text-primary" />}
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                              {screen.title}
                            </h3>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center justify-between">
                              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                {screen.iconName && DESIGN_ICONS[screen.iconName]
                                  ? DESIGN_ICONS[screen.iconName]
                                  : <Layout className="w-5 h-5 text-primary" />}
                              </div>
                              <span className="text-xs font-mono text-muted-foreground">
                                Screen 0{idx + 1}
                              </span>
                            </div>
                            <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors">
                              {screen.title}
                            </h3>
                          </>
                        )}
                        <p className="text-xs sm:text-sm text-foreground/75 leading-relaxed">
                          {screen.desc}
                        </p>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* 03. Design System & Tokens */}
              {project.designSystemTokens && (
                <section id="design-system" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        03 · Design Foundation
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Design System & Tokens
                    </EaseUpHeading>
                  </div>

                  <StaggerRise index={1} className="p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl bg-white border border-border space-y-5 sm:space-y-6 w-full min-w-0">
                    {/* Typography */}
                    <div>
                      <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider block mb-2.5 sm:mb-3 font-semibold">
                        Typography Stack
                      </span>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {project.designSystemTokens.typography.map((font, fi) => (
                          <span
                            key={fi}
                            className="px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg bg-slate-100 text-slate-800 text-[11px] sm:text-xs font-mono break-words"
                          >
                            {font}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Color Tokens */}
                    <div>
                      <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider block mb-2.5 sm:mb-3 font-semibold">
                        Core Color Tokens
                        {project.designSystemTokens.tokensCount
                          ? ` (${project.designSystemTokens.tokensCount} total tokens)`
                          : ''}
                      </span>
                      {project.designSystemTokens.colorsNote && (
                        <p className="text-xs sm:text-sm text-muted-foreground mb-3.5 leading-relaxed">
                          {project.designSystemTokens.colorsNote}
                        </p>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-3 w-full min-w-0">
                        {project.designSystemTokens.colors.map((c, ci) => (
                          <div
                            key={ci}
                            className="p-3 sm:p-3.5 rounded-xl border border-border flex items-center gap-3 bg-slate-50 min-w-0"
                          >
                            <span
                              className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg border border-black/10 shrink-0 shadow-sm"
                              style={{ backgroundColor: c.hex }}
                            />
                            <div className="overflow-hidden min-w-0 flex-1">
                              <span className="block text-xs font-semibold text-foreground truncate">
                                {c.name}
                              </span>
                              <span className="block text-[10px] sm:text-[11px] font-mono text-muted-foreground uppercase">
                                {c.hex}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </StaggerRise>
                </section>
              )}

              {/* 04. Research & Findings */}
              {project.keyFindings && (
                <section id="research" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        04 · User Insights
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Heuristic Evaluation & Research Findings
                    </EaseUpHeading>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3 w-full min-w-0">
                    {project.keyFindings.map((finding, idx) => (
                      <StaggerRise key={idx} index={idx} className="w-full min-w-0">
                        <div
                          className="p-4 sm:p-5 rounded-xl bg-white border border-border flex items-start gap-3 sm:gap-3.5 w-full min-w-0"
                        >
                          <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
                            {finding}
                          </p>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* 05. Production Implementation & Visual Proof */}
              <section id="prototype" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <SoftCrossfade>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full min-w-0">
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold">
                        {project.proofSectionSubtitle || '05 · Code Implementation & Visual Proof'}
                      </span>
                      {project.proofSectionBadge && (
                        <span className="px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 self-start sm:self-auto max-w-full">
                          {project.proofSectionBadge}
                        </span>
                      )}
                    </div>
                  </SoftCrossfade>
                  <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                    {project.proofSectionTitle || 'Prototype Walkthrough & Visual Proof'}
                  </EaseUpHeading>
                </div>

                {project.mobileShowcase && project.mobileShowcase.length > 0 ? (
                  <div className="space-y-6">
                    <StaggerRise index={1}>
                      <MobileScreenGallery
                        screens={project.mobileShowcase}
                        appName={project.shortTitle || project.title}
                        config={project.mobileShowcaseConfig}
                      />
                    </StaggerRise>

                    {project.dialogShowcase && project.dialogShowcase.items.length > 0 && (
                      <StaggerRise index={2}>
                        <div className="rounded-xl sm:rounded-2xl border border-border bg-white p-4 sm:p-6 md:p-8 space-y-5">
                          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-border">
                            <div className="space-y-1">
                              <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-primary">
                                <MessageSquareWarning size={13} />
                                {project.dialogShowcase.eyebrow || 'Dialogs & System States'}
                              </span>
                              <h3 className="text-base sm:text-lg md:text-xl font-bold text-foreground">
                                {project.dialogShowcase.title}
                              </h3>
                              {project.dialogShowcase.subtitle && (
                                <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                                  {project.dialogShowcase.subtitle}
                                </p>
                              )}
                            </div>

                            {project.dialogShowcase.moreLink && (
                              project.dialogShowcase.moreLink.href.startsWith('http') ? (
                                <a
                                  href={project.dialogShowcase.moreLink.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors text-[11px] font-mono font-semibold shrink-0 self-start sm:self-auto"
                                >
                                  <span>{project.dialogShowcase.moreLink.label}</span>
                                  <ArrowUpRight size={13} />
                                </a>
                              ) : (
                                <a
                                  href={project.dialogShowcase.moreLink.href}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors text-[11px] font-mono font-semibold shrink-0 self-start sm:self-auto"
                                >
                                  <Mail size={12} />
                                  <span>{project.dialogShowcase.moreLink.label}</span>
                                </a>
                              )
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                            {project.dialogShowcase.items.map((dialog) => (
                              <div
                                key={dialog.id}
                                className="flex flex-col rounded-xl border border-border overflow-hidden bg-slate-50/70"
                              >
                                <div
                                  className="p-4 sm:p-5 flex items-center justify-center bg-slate-100/60 border-b border-border"
                                  style={
                                    project.dialogShowcase?.canvasBg
                                      ? { backgroundColor: project.dialogShowcase.canvasBg }
                                      : undefined
                                  }
                                >
                                  <div className="relative w-full aspect-[402/361]">
                                    <ManagedImage
                                      src={dialog.image}
                                      alt={`${dialog.title} — ${project.title} dialog UI by Khush Makwana`}
                                      fill
                                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                                      theme="light"
                                      accentColor={project.mobileShowcaseConfig?.accentColor || '#314536'}
                                      loadingLabel="Loading dialog…"
                                      fallbackTitle={dialog.title}
                                      fallbackSubtitle={dialog.tag}
                                      fallbackDescription={dialog.desc}
                                      fallbackBadge="Preview unavailable"
                                      className="object-contain"
                                    />
                                  </div>
                                </div>
                                <div className="p-4 space-y-1.5 flex-1">
                                  <div className="flex items-center justify-between gap-2">
                                    <h4 className="text-sm font-bold text-foreground">
                                      {dialog.title}
                                    </h4>
                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-white text-slate-600 border border-border shrink-0">
                                      {dialog.tag}
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground leading-relaxed">
                                    {dialog.desc}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </StaggerRise>
                    )}
                  </div>
                ) : project.watchShowcase && project.watchShowcase.length > 0 ? (
                  <StaggerRise index={1}>
                    <WatchScreenGallery
                      screens={project.watchShowcase}
                      appName={project.shortTitle || project.title}
                    />
                  </StaggerRise>
                ) : project.proofScreens && project.proofScreens.length > 0 ? (
                  <StaggerRise index={1} className="rounded-xl sm:rounded-2xl border border-border bg-white p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 w-full min-w-0">
                    {/* Interactive Tab Switcher */}
                    <div className="relative flex flex-wrap gap-1.5 sm:gap-2 p-1.5 rounded-xl bg-slate-100 border border-slate-200 w-full min-w-0">
                      {project.proofScreens.map((screen, sIdx) => {
                        const isSelected = activeScreenIndex === sIdx;
                        return (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => setActiveScreenIndex(sIdx)}
                            className={cn(
                              "relative flex-1 min-w-[95px] sm:min-w-[140px] px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-mono font-bold transition-colors duration-200 text-center flex items-center justify-center cursor-pointer z-10",
                              isSelected
                                ? "text-blue-600"
                                : "text-slate-600 hover:text-slate-900"
                            )}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="preed-proof-tab-pill"
                                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                                className="absolute inset-0 rounded-lg bg-white shadow-sm border border-slate-200 -z-10"
                              />
                            )}
                            <span className="truncate">{screen.title}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Screen Display inside Browser Window Frame */}
                    <AnimatePresence mode="wait">
                      {project.proofScreens[activeScreenIndex] && (
                        <motion.div
                          key={activeScreenIndex}
                          initial={{ opacity: 0, y: 12, scale: 0.99 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.995 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-4 sm:space-y-5 w-full min-w-0"
                        >
                          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0A0F1E] shadow-2xl w-full min-w-0">
                            {/* Browser Window Chrome */}
                            <div className="px-3 sm:px-4 py-2 sm:py-3 bg-[#0E172C] border-b border-slate-800 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                                <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-rose-500/80 inline-block shrink-0" />
                                <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-amber-500/80 inline-block shrink-0" />
                                <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-emerald-500/80 inline-block shrink-0" />
                                <span className="ml-1.5 sm:ml-3 text-[10px] sm:text-[11px] font-mono text-slate-400 bg-[#080D1A] px-2 sm:px-3 py-0.5 sm:py-1 rounded border border-slate-800 truncate max-w-[140px] xs:max-w-[200px] sm:max-w-none">
                                  preed.app / {project.proofScreens[activeScreenIndex].title.toLowerCase().replace(/\s+/g, '-')}
                                </span>
                              </div>
                              <span className="hidden sm:inline-block text-[10px] font-mono text-blue-400 font-semibold uppercase tracking-wider shrink-0">
                                React Client View
                              </span>
                            </div>

                            {/* Screenshot Container */}
                            <div className="relative w-full overflow-hidden bg-[#0B1326] flex items-center justify-center">
                              <ManagedImage
                                src={project.proofScreens[activeScreenIndex].image}
                                alt={`${project.proofScreens[activeScreenIndex].title} — ${project.title} Interface View by Khush Makwana`}
                                width={1920}
                                height={880}
                                sizes="(max-width: 1200px) 100vw, 1200px"
                                priority
                                theme="dark"
                                accentColor="#2563EB"
                                loadingLabel="Loading view…"
                                fallbackTitle={project.proofScreens[activeScreenIndex].title}
                                fallbackSubtitle={`Screen 0${activeScreenIndex + 1} of 0${project.proofScreens.length}`}
                                fallbackDescription={project.proofScreens[activeScreenIndex].desc}
                                fallbackBadge="Preview unavailable"
                                wrapperClassName="min-h-[260px] sm:min-h-[360px] flex items-center justify-center"
                                className="w-full h-auto object-contain block"
                              />
                            </div>
                          </div>

                          {/* Technical Highlights & Implementation Notes */}
                          <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-border space-y-2.5 sm:space-y-3 w-full min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                              <p className="text-sm font-bold text-foreground">
                                {project.proofScreens[activeScreenIndex].title}
                              </p>
                              <span className="text-[11px] sm:text-xs font-mono text-muted-foreground">
                                Screen 0{activeScreenIndex + 1} of 0{project.proofScreens.length}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                              {project.proofScreens[activeScreenIndex].desc}
                            </p>

                            {project.proofScreens[activeScreenIndex].highlights && (
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5 pt-2 border-t border-slate-200 w-full min-w-0">
                                {project.proofScreens[activeScreenIndex].highlights.map((hl, hIdx) => (
                                  <div key={hIdx} className="flex items-start gap-2 text-[11px] font-medium text-slate-700">
                                    <CheckCircle2 size={13} className="text-blue-600 shrink-0 mt-0.5" />
                                    <span className="leading-snug">{hl}</span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </StaggerRise>
                ) : project.uxDecisions && project.uxDecisions.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full min-w-0">
                    {project.uxDecisions.map((decision, dIdx) => (
                      <StaggerRise key={decision.id} index={dIdx} className="min-w-0 h-full">
                        <div
                          className="p-4 sm:p-6 md:p-7 rounded-xl sm:rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between space-y-4 sm:space-y-5 w-full min-w-0 h-full"
                        >
                        <div className="space-y-3.5 sm:space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0">
                              {decision.id}
                            </span>
                            <span className="px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-mono bg-blue-50 text-blue-700 border border-blue-200 self-start sm:self-auto shrink-0 max-w-full">
                              {decision.tag}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-base sm:text-lg font-bold text-foreground">
                              {decision.title}
                            </h3>
                            <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                              {decision.overview}
                            </p>
                          </div>

                          <div className="space-y-2.5 sm:space-y-3 pt-3 border-t border-slate-100 w-full min-w-0">
                            {decision.keyPoints.map((point, pIdx) => (
                              <div key={pIdx} className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <CheckCircle2 size={14} className="text-primary shrink-0" />
                                  <span className="text-xs font-semibold text-foreground">
                                    {point.title}
                                  </span>
                                </div>
                                <p className="text-xs text-muted-foreground pl-5 leading-relaxed">
                                  {point.detail}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                ) : project.image ? (
                  <StaggerRise index={1} className="rounded-xl sm:rounded-2xl border border-border bg-white p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 w-full min-w-0">
                    <div className="relative aspect-[16/10] sm:aspect-[21/9] rounded-lg sm:rounded-xl overflow-hidden bg-slate-900 border border-border">
                      <ManagedImage
                        src={project.image}
                        alt={`${project.title} — Interface design and UX system visual by Khush Makwana`}
                        fill
                        sizes="(max-width: 1200px) 100vw, 1000px"
                        theme="dark"
                        accentColor="#2563EB"
                        loadingLabel="Loading preview…"
                        fallbackTitle={project.title}
                        fallbackSubtitle={project.category}
                        fallbackDescription={project.subtitle}
                        fallbackBadge="Preview unavailable"
                        className="object-cover"
                      />
                    </div>
                  </StaggerRise>
                ) : null}
              </section>

              {/* Previous / Next Project Navigation */}
              <ProjectNav adjacent={adjacentProjects} />
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};
