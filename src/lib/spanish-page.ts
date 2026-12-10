import type { Metadata } from 'next';
import type { SpanishPageContent } from '@/content/spanish/types';
import type { TutorPageContent } from '@/content/spanish/tutor/types';
import { spanishAlternates, spanishPath, tutorAlternates, tutorPath, type SpanishLang } from './spanish';

export function spanishMetadata(t: SpanishPageContent): Metadata {
  const url = spanishPath(t.lang);
  const image = { url: `/og-spanish-${t.lang}.png`, width: 1200, height: 630, alt: t.hero.title };
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: url, languages: spanishAlternates() },
    // Each language shares its own card (scripts/spanish-share-images.mjs): the hero title on the page's paper and flag.
    openGraph: { title: t.meta.title, description: t.meta.description, url, siteName: 'Polyngual', type: 'website', locale: t.htmlLang, images: [image] },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description, images: [image.url] },
  };
}

/** The tutor's page. It shares the Spanish page's card for now (same paper and flag, the Spanish page's title). */
export function tutorMetadata(lang: SpanishLang, htmlLang: string, t: TutorPageContent): Metadata {
  const url = tutorPath(lang);
  // Its own card (scripts/spanish-tutor-share-images.mjs): the hero title beside the example chat with Lucía.
  const image = { url: `/og-spanish-tutor-${lang}.png`, width: 1200, height: 630, alt: t.hero.title };
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: url, languages: tutorAlternates() },
    openGraph: { title: t.meta.title, description: t.meta.description, url, siteName: 'Polyngual', type: 'website', locale: htmlLang, images: [image] },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description, images: [image.url] },
  };
}
