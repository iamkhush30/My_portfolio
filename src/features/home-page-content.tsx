import { Header } from '@/features/header';
import { Hero } from '@/features/hero';
import { ProjectGrid } from '@/features/project-grid';
import { PotentialSection } from '@/features/potential-section';
import { AboutEducation } from '@/features/about-education';
import { SkillsParallax } from '@/features/skills-parallax';
import { ContactCTA } from '@/features/contact-cta';
import { Footer } from '@/features/footer';
import { siteConfig } from '@/shared/lib/site-config';

export function HomePageContent() {
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Khush Makwana Portfolio',
    url: siteConfig.url,
    description:
      'Portfolio of Khush Makwana — Cloud & DevOps Engineer and UI/UX Designer.',
    author: {
      '@type': 'Person',
      name: siteConfig.name,
    },
  };

  return (
    <main className="relative min-h-screen bg-background overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <Header />

      <Hero />

      <div
        style={{ height: '100vh', pointerEvents: 'none' }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <AboutEducation />

        <section
          id="lab"
          className="relative z-20 bg-[#F5F5F7] section-light overflow-visible snap-start snap-always"
        >
          <SkillsParallax />
          <PotentialSection />
        </section>

        <ProjectGrid />
        <ContactCTA />
        <Footer />
      </div>
    </main>
  );
}
