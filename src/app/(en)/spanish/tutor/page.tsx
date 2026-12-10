import { TutorPage } from '@/components/spanish/TutorPage';
import { getSpanishContent } from '@/content/spanish';
import { getTutorContent } from '@/content/spanish/tutor';
import { tutorMetadata } from '@/lib/spanish-page';

// polyngual.app/spanish/tutor: the Polyngual Tutor in English. The other languages are /spanish/<lang>/tutor.
const s = getSpanishContent('en');
const t = getTutorContent('en');

export const metadata = tutorMetadata('en', s.htmlLang, t);

export default function TutorEnglishPage() {
  return <TutorPage s={s} t={t} />;
}
