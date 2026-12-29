"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/features/header';
import { Footer } from '@/features/footer';
import { Badge } from '@/shared/ui/badge';
import {
  ClipWipeHeading,
  EaseUpHeading,
  SoftCrossfade,
  StaggerRise,
  RadarDot,
  EXPO_EASE,
} from '@/shared/ui/motion-primitives';
import { Breadcrumbs } from '@/features/case-study/breadcrumbs';
import { StickySectionNav, SectionLink } from '@/features/case-study/sticky-section-nav';
import { ProjectNav, type AdjacentProjects } from '@/features/case-study/project-nav';
import { AwsWebHostingArchitecture } from '@/features/case-study/aws-web-hosting-architecture';
import type { ProjectItem } from '@/data/projects';
import { siteConfig } from '@/shared/lib/site-config';
import {
  Gitlab,
  Zap,
  Settings,
  Box,
  Database,
  Activity,
  Layers,
  ShieldCheck,
  Terminal,
  User,
  GitBranch,
  Wrench,
  CheckCircle2,
  FileCode,
  Github,
  ExternalLink,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';

const ICON_MAP: Record<string, React.ReactNode> = {
  Gitlab: <Gitlab className="w-5 h-5 text-primary" />,
  Github: <Github className="w-5 h-5 text-primary" />,
  Zap: <Zap className="w-5 h-5 text-primary" />,
  Settings: <Settings className="w-5 h-5 text-primary" />,
  Box: <Box className="w-5 h-5 text-primary" />,
  Database: <Database className="w-5 h-5 text-primary" />,
  Activity: <Activity className="w-5 h-5 text-primary" />,
  Layers: <Layers className="w-5 h-5 text-primary" />,
};

export const DevOpsProjectTemplate: React.FC<{
  project: ProjectItem;
  adjacentProjects: AdjacentProjects;
}> = ({ project, adjacentProjects }) => {
  const [activeStage, setActiveStage] = useState<number>(0);
  const baseUrl = siteConfig.url.replace(/\/$/, '');

  const hasVerification = Boolean(project.isDraftSlot);
  const isTerraform = Boolean(project.iacWorkflow?.length);
  const hasInteractiveHostingArchitecture =
    project.slug === 'aws-web-hosting';
  const hasEngineeringChallenges = Boolean(project.engineeringChallenges?.length);
  const hasInfrastructureSpecs = Boolean(project.infrastructureSpecs?.length);
  const hasIacWorkflow = Boolean(project.iacWorkflow?.length);

  const terraformSections: SectionLink[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'architecture', label: 'Architecture' },
    ...(project.architectureDecisions?.length
      ? [{ id: 'decisions', label: 'Architecture Decisions & Trade-offs' }]
      : []),
    ...(hasEngineeringChallenges
      ? [{ id: 'challenges', label: 'Engineering Challenges' }]
      : []),
    ...(hasInfrastructureSpecs
      ? [{ id: 'specifications', label: 'Production Guardrails' }]
      : []),
    ...(hasIacWorkflow ? [{ id: 'lifecycle', label: 'IaC Lifecycle & CLI' }] : []),
  ].map((section, index) => ({
    ...section,
    label: `${String(index + 1).padStart(2, '0')}. ${section.label}`,
  }));

  const sections: SectionLink[] = isTerraform
    ? terraformSections
    : [
      { id: 'overview', label: '01. Overview' },
      ...(project.stages && project.stages.length > 0
        ? [{ id: 'architecture', label: '02. Architecture' }]
        : []),
      ...(project.breakdown && project.breakdown.length > 0
        ? [{ id: 'execution', label: '03. Execution Flow' }]
        : []),
      ...(project.infrastructureSpecs && project.infrastructureSpecs.length > 0
        ? [{ id: 'specifications', label: '04. Technical Specs' }]
        : []),
      ...(project.engineeringChallenges && project.engineeringChallenges.length > 0
        ? [{ id: 'challenges', label: '05. Engineering Challenges' }]
        : project.codeSnippets && project.codeSnippets.length > 0
          ? [{ id: 'manifests', label: '05. Code & Manifests' }]
          : []),
      ...(hasVerification ? [{ id: 'verification', label: '06. Verification' }] : []),
    ];

  const sectionNumber = (sectionId: string) =>
    String(sections.findIndex((section) => section.id === sectionId) + 1).padStart(2, '0');

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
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

            {/* Quick Action Links / Repo */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors text-xs font-mono font-semibold"
                >
                  <Github size={15} />
                  <span>View Repository</span>
                  <ExternalLink size={12} className="opacity-60" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono">
                  <AlertCircle size={14} className="shrink-0" />
                  <span>TODO: Add project repository link</span>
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
              {/* Draft / TODO Notification if slot */}
              {project.isDraftSlot && (
                <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-3 w-full min-w-0">
                  <HelpCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm min-w-0">
                    <span className="font-bold block mb-1">
                      DevOps Template Slot (Ready for Custom Data)
                    </span>
                    <p className="text-blue-800 leading-relaxed">
                      This project page is pre-structured with the complete DevOps architecture layout. Review the TODO placeholders below to inject your live diagrams, repository URL, and custom metrics.
                    </p>
                  </div>
                </div>
              )}

              {/* 01. Overview */}
              <section id="overview" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                <div className="space-y-1.5 sm:space-y-2">
                  <SoftCrossfade>
                    <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                      01 · Context & Architecture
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

                {/* Tool Stack Badges */}
                <StaggerRise index={1} className="pt-2 sm:pt-4">
                  <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider block mb-2.5 sm:mb-3 font-semibold">
                    Core Technology Stack
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tools.map((tool) => (
                      <Badge
                        key={tool}
                        variant="outline"
                        className="rounded-full border-primary/20 text-primary bg-primary/5 px-3 sm:px-4 py-1 text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase"
                      >
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </StaggerRise>
              </section>

              {/* 02. Architecture Pipeline Diagram */}
              {project.stages && (
                <section id="architecture" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        02 · {isTerraform ? 'Provisioning Flow' : 'Automated Flow'}
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading
                      as="h2"
                      className={`${isTerraform
                        ? 'text-lg sm:text-xl md:text-2xl'
                        : 'text-xl sm:text-2xl md:text-3xl'} font-bold text-foreground break-words`}
                    >
                      {isTerraform ? 'Infrastructure Architecture' : 'Pipeline Architecture'}
                    </EaseUpHeading>
                  </div>

                  {/* Dark Cyber Architecture Console */}
                  <StaggerRise index={1} className="w-full min-w-0 rounded-xl sm:rounded-2xl bg-[#080B14] p-4 sm:p-7 md:p-10 border border-blue-900/40 shadow-2xl relative overflow-hidden">
                    {!hasInteractiveHostingArchitecture && (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 mb-6 sm:mb-8 pb-3.5 sm:pb-4 border-b border-white/10 w-full min-w-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <RadarDot color="emerald" size="sm" />
                          <span className="text-[11px] sm:text-xs font-mono text-blue-400 uppercase tracking-wider sm:tracking-widest font-semibold truncate">
                            {project.pipelineFlow || 'End-to-End Pipeline'}
                          </span>
                        </div>
                        <span className="text-[10px] sm:text-xs font-mono text-slate-400 shrink-0">
                          {`${project.stages.length} Stages Verified`}
                        </span>
                      </div>
                    )}

                    {hasInteractiveHostingArchitecture ? (
                      <AwsWebHostingArchitecture />
                    ) : (
                      <>
                    {/* Mobile interactive cue */}
                    <div className="sm:hidden mb-3">
                      <span className="text-[10px] font-mono text-blue-400/90 bg-blue-950/70 px-2.5 py-1 rounded-md border border-blue-500/20 inline-block">
                        Tap any stage to view telemetry & commands
                      </span>
                    </div>

                    {/* Interactive Stage Nodes */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3 w-full min-w-0">
                      {project.stages.map((stage, idx) => {
                        const isCurrent = activeStage === idx;
                        return (
                          <div
                            key={idx}
                            onClick={() => setActiveStage(idx)}
                            onMouseEnter={() => setActiveStage(idx)}
                            onFocus={() => setActiveStage(idx)}
                            tabIndex={0}
                            className={cn(
                              "p-3 sm:p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer outline-none select-none min-w-0",
                              isCurrent
                                ? "bg-blue-950/70 border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.35)]"
                                : "bg-white/[0.03] border-white/10 hover:border-blue-400/40 hover:bg-white/[0.06]"
                            )}
                          >
                            <div className="p-1.5 sm:p-2 rounded-lg bg-blue-600/20 text-blue-400 w-fit mb-2 sm:mb-3">
                              {ICON_MAP[stage.iconName] || <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />}
                            </div>
                            <span className="block text-[10px] sm:text-xs font-mono uppercase text-blue-400/90 tracking-wider truncate">
                              {stage.name}
                            </span>
                            <span className="block text-xs sm:text-sm font-bold text-white mt-0.5 truncate">
                              {stage.tool}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Live Stage Telemetry & Mechanics Inspection Panel */}
                    {project.stages[activeStage] && (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeStage}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: EXPO_EASE }}
                          className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-white/10 space-y-3.5 sm:space-y-4 w-full min-w-0"
                        >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/[0.02] p-3 sm:p-4 rounded-xl border border-white/5 w-full min-w-0">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                            <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-blue-500/20 text-blue-400 font-mono text-[11px] sm:text-xs font-bold flex items-center justify-center border border-blue-500/30 shrink-0">
                              {String(activeStage + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                              <span className="text-[10px] sm:text-[11px] font-mono text-blue-400 uppercase tracking-widest block font-semibold truncate">
                                Stage Telemetry · {project.stages[activeStage].name}
                              </span>
                              <p className="text-sm sm:text-base font-bold text-white truncate">
                                {project.stages[activeStage].tool}
                              </p>
                            </div>
                          </div>

                          {project.stages[activeStage].command && (
                            <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg bg-black/60 text-emerald-400 font-mono text-[11px] sm:text-xs border border-emerald-900/40 shrink-0 self-start sm:self-auto max-w-full overflow-x-auto">
                              <Terminal size={13} className="text-emerald-400 shrink-0" />
                              <code className="whitespace-nowrap">{project.stages[activeStage].command}</code>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
                          {/* Responsibility / Action */}
                          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1 sm:space-y-1.5 min-w-0">
                            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-slate-400 block font-semibold">
                              Operational Responsibility
                            </span>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {project.stages[activeStage].responsibility || project.stages[activeStage].detail}
                            </p>
                          </div>

                          {/* Stage Implementation Detail */}
                          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1 sm:space-y-1.5 min-w-0">
                            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-emerald-400/90 flex items-center gap-1.5 font-semibold">
                              <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                              Stage Implementation
                            </span>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {project.stages[activeStage].guardrail || project.stages[activeStage].detail}
                            </p>
                          </div>
                        </div>
                        </motion.div>
                      </AnimatePresence>
                    )}
                      </>
                    )}
                  </StaggerRise>
                </section>
              )}

              {project.architectureDecisions && project.architectureDecisions.length > 0 && (
                <section id="decisions" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        {sectionNumber('decisions')} · Architecture Decisions
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Architecture Decisions & Trade-offs
                    </EaseUpHeading>
                    <SoftCrossfade delay={0.06}>
                      <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                        Configured choices and their operational implications.
                      </p>
                    </SoftCrossfade>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 w-full min-w-0">
                    {project.architectureDecisions.map((decision, dIdx) => (
                      <StaggerRise key={decision.id} index={dIdx} className="w-full min-w-0 h-full">
                        <article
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
                              {decision.configuration}
                            </p>
                          </div>

                          <div className="space-y-2.5 sm:space-y-3 pt-3 border-t border-slate-100 w-full min-w-0">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 size={14} className="text-primary shrink-0" />
                              <span className="text-xs font-semibold text-foreground">
                                Operational implication
                              </span>
                            </div>
                            <p className="text-xs text-muted-foreground pl-5 leading-relaxed">
                              {decision.implication}
                            </p>
                          </div>
                        </div>
                        </article>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* 03. Execution Flow Breakdown (only rendered if project.breakdown exists and not Terraform) */}
              {!isTerraform && project.breakdown && (
                <section id="execution" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        03 · Step-by-Step Delivery
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Execution Flow Breakdown
                    </EaseUpHeading>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3 w-full min-w-0">
                    {project.breakdown.map((item, idx) => (
                      <StaggerRise key={idx} index={idx} className="w-full min-w-0">
                        <div
                          className="p-3.5 sm:p-5 rounded-xl bg-white border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary/40 transition-colors w-full min-w-0"
                        >
                        <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0">
                          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-primary/20">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <span className="text-[11px] sm:text-xs font-mono text-primary font-bold block uppercase tracking-wider">
                              {item.stage.replace(/^\d+\s*·\s*/, '')}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-foreground block">
                              {item.action}
                            </span>
                          </div>
                        </div>
                        <code className="text-[11px] sm:text-xs font-mono bg-slate-100 text-slate-800 px-2.5 sm:px-3 py-1.5 rounded-md border border-slate-200 shrink-0 self-start sm:self-auto max-w-full overflow-x-auto whitespace-nowrap">
                          {item.detail}
                        </code>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* Engineering Challenges & Solutions (Rendered as 03 for Terraform, or 05 for other projects) */}
              {isTerraform && project.engineeringChallenges && project.engineeringChallenges.length > 0 && (
                <section id="challenges" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        {sectionNumber('challenges')} · Troubleshooting & Resilience
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Engineering Challenges & Architectural Solutions
                    </EaseUpHeading>
                    <SoftCrossfade delay={0.06}>
                      <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                        Real-world architectural hurdles resolved during infrastructure automation, addressed at the dynamic provider, AMI resolution, and modular composition layers.
                      </p>
                    </SoftCrossfade>
                  </div>

                  <div className="space-y-4 sm:space-y-6 w-full min-w-0">
                    {project.engineeringChallenges.map((item, idx) => (
                      <StaggerRise key={idx} index={idx} className="w-full min-w-0">
                        <div
                          className="rounded-xl sm:rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden w-full min-w-0"
                        >
                        {/* Header bar */}
                        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-slate-50/80 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 w-full min-w-0">
                          <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                              {item.id}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-foreground">
                              {item.title}
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono bg-blue-50 text-blue-700 border border-blue-200 self-start sm:self-auto shrink-0 max-w-full">
                            {item.category}
                          </span>
                        </div>

                        {/* Content Grid */}
                        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 w-full min-w-0">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
                            {/* Problem Card */}
                            <div className="p-3.5 sm:p-4 rounded-xl bg-rose-50/60 border border-rose-200/70 space-y-1.5 sm:space-y-2 min-w-0">
                              <div className="flex items-center gap-1.5 text-rose-700 font-semibold text-xs uppercase tracking-wider">
                                <AlertCircle size={14} className="shrink-0" />
                                <span>The Challenge</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {item.problem}
                              </p>
                            </div>

                            {/* Solution Card */}
                            <div className="p-3.5 sm:p-4 rounded-xl bg-blue-50/60 border border-blue-200/70 space-y-1.5 sm:space-y-2 min-w-0">
                              <div className="flex items-center gap-1.5 text-blue-700 font-semibold text-xs uppercase tracking-wider">
                                <CheckCircle2 size={14} className="shrink-0" />
                                <span>Architectural Solution</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {item.solution}
                              </p>
                            </div>
                          </div>

                        </div>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* Technical Specifications / Production Guardrails */}
              {hasInfrastructureSpecs && project.infrastructureSpecs && (
                <section id="specifications" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        {isTerraform
                          ? `${sectionNumber('specifications')} · Enterprise Readiness`
                          : '04 · Systems Infrastructure'}
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      {isTerraform ? 'Production Guardrails & Governance' : 'Technical Specifications'}
                    </EaseUpHeading>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full min-w-0">
                    {project.infrastructureSpecs.map((group, idx) => (
                      <StaggerRise key={idx} index={idx} className="min-w-0 h-full">
                        <div
                          className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white border border-border space-y-3 sm:space-y-4 min-w-0 h-full"
                        >
                        <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2 pb-2.5 sm:pb-3 border-b border-border">
                          <Layers size={16} className="text-primary shrink-0" />
                          <span>{group.category}</span>
                        </h3>
                        <ul className="space-y-2 sm:space-y-2.5">
                          {group.items.map((item, ii) => (
                            <li key={ii} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80">
                              <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{item}</span>
                            </li>
                          ))}
                        </ul>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* 05. IaC Lifecycle & CLI for Terraform */}
              {isTerraform && project.iacWorkflow && project.iacWorkflow.length > 0 && (
                <section id="lifecycle" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        {sectionNumber('lifecycle')} · Terraform CLI & Resource Lifecycle
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      IaC Lifecycle & Deployment Operations
                    </EaseUpHeading>
                    <SoftCrossfade delay={0.06}>
                      <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                        The Terraform configuration defines the AWS web tier, with a workflow from validation and plan review through provisioning and teardown.
                      </p>
                    </SoftCrossfade>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3 w-full min-w-0">
                    {project.iacWorkflow.map((item, idx) => (
                      <StaggerRise key={idx} index={idx} className="w-full min-w-0">
                        <div
                          className="p-3.5 sm:p-5 rounded-xl bg-white border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary/40 transition-colors w-full min-w-0"
                        >
                        <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 min-w-0">
                          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 border border-primary/20">
                            {item.step}
                          </span>
                          <div className="min-w-0">
                            <span className="text-[11px] sm:text-xs font-mono text-primary font-bold block uppercase tracking-wider">
                              Phase {item.step} · {item.phase}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-foreground block">
                              {item.action}
                            </span>
                          </div>
                        </div>
                        <code className="text-[11px] sm:text-xs font-mono bg-slate-100 text-slate-800 px-2.5 sm:px-3 py-1.5 rounded-md border border-slate-200 shrink-0 self-start sm:self-auto max-w-full overflow-x-auto whitespace-nowrap">
                          {item.command}
                        </code>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* 05. Engineering Challenges & Solutions for non-Terraform */}
              {!isTerraform && project.engineeringChallenges && project.engineeringChallenges.length > 0 ? (
                <section id="challenges" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        05 · Troubleshooting & Resilience
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Engineering Challenges & Solutions
                    </EaseUpHeading>
                    <SoftCrossfade delay={0.06}>
                      <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
                        Real-world production hurdles encountered during pipeline construction, diagnosed at the container, orchestrator, and registry layers.
                      </p>
                    </SoftCrossfade>
                  </div>

                  <div className="space-y-4 sm:space-y-6 w-full min-w-0">
                    {project.engineeringChallenges.map((item, idx) => (
                      <StaggerRise key={idx} index={idx} className="w-full min-w-0">
                        <div
                          className="rounded-xl sm:rounded-2xl bg-white border border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden w-full min-w-0"
                        >
                        {/* Header bar */}
                        <div className="px-4 sm:px-6 py-3 sm:py-4 bg-slate-50/80 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 w-full min-w-0">
                          <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                              {item.id}
                            </span>
                            <h3 className="text-sm sm:text-base font-bold text-foreground">
                              {item.title}
                            </h3>
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-mono bg-blue-50 text-blue-700 border border-blue-200 self-start sm:self-auto shrink-0 max-w-full">
                            {item.category}
                          </span>
                        </div>

                        {/* Content Grid */}
                        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 w-full min-w-0">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 w-full min-w-0">
                            {/* Problem Card */}
                            <div className="p-3.5 sm:p-4 rounded-xl bg-rose-50/60 border border-rose-200/70 space-y-1.5 sm:space-y-2 min-w-0">
                              <div className="flex items-center gap-1.5 text-rose-700 font-semibold text-xs uppercase tracking-wider">
                                <AlertCircle size={14} className="shrink-0" />
                                <span>The Challenge</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {item.problem}
                              </p>
                            </div>

                            {/* Solution Card */}
                            <div className="p-3.5 sm:p-4 rounded-xl bg-blue-50/60 border border-blue-200/70 space-y-1.5 sm:space-y-2 min-w-0">
                              <div className="flex items-center gap-1.5 text-blue-700 font-semibold text-xs uppercase tracking-wider">
                                <CheckCircle2 size={14} className="shrink-0" />
                                <span>Architectural Solution</span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                                {item.solution}
                              </p>
                            </div>
                          </div>

                          {/* Code implementation fix */}
                          {item.codeSnippet && (
                            <div className="rounded-xl bg-[#080B14] border border-blue-900/30 overflow-hidden shadow-inner w-full min-w-0 max-w-full">
                              <div className="flex items-center justify-between px-3.5 sm:px-4 py-2 sm:py-2.5 bg-black/40 border-b border-white/10 text-[10px] sm:text-[11px] font-mono text-slate-400">
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileCode size={13} className="text-blue-400 shrink-0" />
                                  <span className="truncate">Implementation Fix</span>
                                </div>
                                <span className="uppercase text-[10px] text-slate-500 font-semibold shrink-0 ml-2">
                                  {item.codeSnippet.language}
                                </span>
                              </div>
                              <pre className="p-3.5 sm:p-4 overflow-x-auto text-[11px] sm:text-xs font-mono text-slate-200 leading-relaxed w-full max-w-full">
                                <code>{item.codeSnippet.code}</code>
                              </pre>
                            </div>
                          )}

                        </div>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              ) : !isTerraform && project.codeSnippets && (
                <section id="manifests" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        05 · Declarative Code
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      {isTerraform
                        ? 'Terraform Manifests & Configurations'
                        : 'Pipeline & Manifest Files'}
                    </EaseUpHeading>
                  </div>

                  <div className="space-y-4 sm:space-y-6 w-full min-w-0">
                    {project.codeSnippets.map((snippet, idx) => (
                      <StaggerRise key={idx} index={idx} className="w-full min-w-0">
                        <div
                          className="rounded-xl sm:rounded-2xl bg-[#080B14] border border-blue-900/40 overflow-hidden shadow-xl w-full min-w-0 max-w-full"
                        >
                        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3.5 bg-black/40 border-b border-white/10 text-xs font-mono text-slate-300">
                          <div className="flex items-center gap-2 min-w-0">
                            <FileCode size={15} className="text-blue-400 shrink-0" />
                            <span className="truncate">{snippet.title}</span>
                          </div>
                          <span className="uppercase text-[10px] sm:text-[11px] text-slate-500 shrink-0 ml-2">
                            {snippet.language}
                          </span>
                        </div>
                        <pre className="p-4 sm:p-6 overflow-x-auto text-[11px] sm:text-xs md:text-sm font-mono text-slate-200 leading-relaxed w-full max-w-full">
                          <code>{snippet.code}</code>
                        </pre>
                        </div>
                      </StaggerRise>
                    ))}
                  </div>
                </section>
              )}

              {/* 06. Verification & Diagram Placeholders */}
              {hasVerification && (
                <section id="verification" className="w-full min-w-0 scroll-mt-24 sm:scroll-mt-32 space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <SoftCrossfade>
                      <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-widest font-semibold block">
                        06 · Verification & Observability
                      </span>
                    </SoftCrossfade>
                    <EaseUpHeading as="h2" className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground break-words">
                      Architecture Proof & Telemetry
                    </EaseUpHeading>
                  </div>

                  {/* Screenshots or Diagram Placeholder */}
                  <StaggerRise index={1} className="rounded-xl sm:rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 sm:p-8 md:p-12 text-center space-y-3 sm:space-y-4 w-full min-w-0">
                    <div className="mx-auto w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Terminal size={20} className="sm:w-[22px] sm:h-[22px]" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-foreground">
                        Architecture Diagram & Console Proof
                      </h4>
                      <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mt-1 leading-relaxed">
                        {project.todoPlaceholders && project.todoPlaceholders.length > 0
                          ? project.todoPlaceholders[0]
                          : 'Verified pipeline outputs and telemetry snapshots available in repository.'}
                      </p>
                    </div>
                    {project.todoPlaceholders && (
                      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                        {project.todoPlaceholders.map((todo, ti) => (
                          <span
                            key={ti}
                            className="px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono bg-amber-100 text-amber-800 border border-amber-300 break-words max-w-full"
                          >
                            {todo}
                          </span>
                        ))}
                      </div>
                    )}
                  </StaggerRise>
                </section>
              )}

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
