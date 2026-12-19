import type { Metadata } from 'next';
import { HomePageContent } from '@/features/home-page-content';
import { siteConfig } from '@/shared/lib/site-config';

export const metadata: Metadata = {
  title: 'Khush Makwana | Cloud & DevOps Engineer, UI/UX Designer',
  description:
    'Explore the portfolio of Khush Makwana, featuring automated CI/CD pipelines, modular AWS cloud infrastructure, and human-centered UI/UX design systems.',
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: 'Khush Makwana | Cloud & DevOps Engineer, UI/UX Designer',
    description:
      'Explore the portfolio of Khush Makwana, featuring automated CI/CD pipelines, modular AWS cloud infrastructure, and human-centered UI/UX design systems.',
    url: siteConfig.url,
    siteName: 'Khush Makwana Portfolio',
    type: 'website',
    images: [
      {
        url: '/api/og?title=Khush%20Makwana&subtitle=Cloud%20%26%20DevOps%20Engineer%20%C2%B7%20UI%2FUX%20Designer&category=Portfolio',
        width: 1200,
        height: 630,
        alt: 'Khush Makwana | Cloud & DevOps Engineer, UI/UX Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khush Makwana | Cloud & DevOps Engineer, UI/UX Designer',
    description:
      'Explore the portfolio of Khush Makwana, featuring automated CI/CD pipelines, modular AWS cloud infrastructure, and human-centered UI/UX design systems.',
    images: [
      '/api/og?title=Khush%20Makwana&subtitle=Cloud%20%26%20DevOps%20Engineer%20%C2%B7%20UI%2FUX%20Designer&category=Portfolio',
    ],
  },
};

export default function Home() {
  return <HomePageContent />;
}