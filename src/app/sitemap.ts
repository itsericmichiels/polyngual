import type { MetadataRoute } from 'next';
import { LOCALES } from '@/content';
import { PUBLISHED_EXAMS, examAlternates, examPath } from '@/lib/exams';
import { siteUrl } from '@/lib/site';
import { SPANISH_LANGS, spanishAlternates, spanishPath, tutorAlternates, tutorPath } from '@/lib/spanish';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const absolute = (paths: Record<string, string>) => Object.fromEntries(Object.entries(paths).map(([lang, path]) => [lang, `${base}${path}`]));
  return [
    ...LOCALES.map((locale) => ({
      url: `${base}/${locale}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, `${base}/${l}`])) },
    })),
    { url: `${base}/privacidad`, alternates: { languages: { es: `${base}/privacidad`, en: `${base}/en/privacy` } } },
    { url: `${base}/en/privacy`, alternates: { languages: { es: `${base}/privacidad`, en: `${base}/en/privacy` } } },
    { url: `${base}/terminos`, alternates: { languages: { es: `${base}/terminos`, en: `${base}/en/terms` } } },
    { url: `${base}/en/terms`, alternates: { languages: { es: `${base}/terminos`, en: `${base}/en/terms` } } },
    // Exam landing pages: standalone (not in the main navigation) but listed here and in footers.
    ...PUBLISHED_EXAMS.flatMap((exam) =>
      (['en', 'es'] as const).map((locale) => ({
        url: `${base}${examPath(exam, locale)}`,
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: { languages: absolute(examAlternates(exam)) },
      })),
    ),
    // Polyngual Spanish (Eric, 2026-11-15): one page per visitor language.
    ...SPANISH_LANGS.map((lang) => ({
      url: `${base}${spanishPath(lang)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
      alternates: { languages: absolute(spanishAlternates()) },
    })),
    // The tutor's own page (Eric, 2026-12-10), in the same languages.
    ...SPANISH_LANGS.map((lang) => ({
      url: `${base}${tutorPath(lang)}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: absolute(tutorAlternates()) },
    })),
  ];
}
