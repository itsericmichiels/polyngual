import { notFound } from 'next/navigation';
import { TutorPage } from '@/components/spanish/TutorPage';
import { getSpanishContent } from '@/content/spanish';
import { getTutorContent } from '@/content/spanish/tutor';
import { isSpanishLang, SPANISH_LANGS } from '@/lib/spanish';
import { tutorMetadata } from '@/lib/spanish-page';

// polyngual.app/spanish/<lang>/tutor: the Polyngual Tutor in German, Danish, Swedish, Norwegian, Dutch or Finnish.
export const dynamicParams = false;

export function generateStaticParams() {
  return SPANISH_LANGS.filter((lang) => lang !== 'en').map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return isSpanishLang(lang) && lang !== 'en' ? tutorMetadata(lang, getSpanishContent(lang).htmlLang, getTutorContent(lang)) : {};
}

export default async function TutorLangPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isSpanishLang(lang) || lang === 'en') notFound();
  return <TutorPage s={getSpanishContent(lang)} t={getTutorContent(lang)} />;
}
