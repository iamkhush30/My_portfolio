import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomePageContent } from '@/features/home-page-content';
import { SectionPathScroll } from '@/features/section-path-scroll';
import { HOME_SECTIONS } from '@/shared/lib/home-sections';
import { siteConfig } from '@/shared/lib/site-config';

type SectionPageProps = {
  params: Promise<{ section: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return HOME_SECTIONS.map(({ id }) => ({ section: id }));
}

export async function generateMetadata({
  params,
}: SectionPageProps): Promise<Metadata> {
  const { section: sectionId } = await params;
  const section = HOME_SECTIONS.find((item) => item.id === sectionId);
  if (!section) return {};

  return {
    title: `${section.label} | Khush Makwana`,
    alternates: {
      canonical: siteConfig.url,
    },
  };
}

export default async function HomeSectionPage({ params }: SectionPageProps) {
  const { section: sectionId } = await params;
  const section = HOME_SECTIONS.find((item) => item.id === sectionId);
  if (!section) notFound();

  return (
    <>
      <HomePageContent />
      <SectionPathScroll sectionId={section.id} />
    </>
  );
}
