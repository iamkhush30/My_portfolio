import React from 'react';
import { PROJECTS } from '@/data/projects';
import LayeredPanelReveal, { type VaultProjectSummary } from './cinematic-scroll/page';

export const ProjectGrid = () => {
  const summaries: VaultProjectSummary[] = PROJECTS.map(
    ({ id, slug, title, category, tagline, summary, image, hasLivePreview, isDraftSlot }) => ({
      id,
      slug,
      title,
      category,
      tagline,
      summary,
      image,
      hasLivePreview,
      isDraftSlot,
    })
  );

  return (
    <section id="vault" className="relative z-20 w-full bg-[#F5F5F7] overflow-hidden">
      <LayeredPanelReveal projects={summaries} />
    </section>
  );
};
