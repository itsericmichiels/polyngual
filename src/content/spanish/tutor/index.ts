import type { SpanishLang } from '@/lib/spanish';
import type { TutorPageContent } from './types';
import { en } from './en';
import { de } from './de';
import { da } from './da';
import { sv } from './sv';
import { no } from './no';
import { nl } from './nl';
import { fi } from './fi';

const CONTENT: Record<SpanishLang, TutorPageContent> = { en, de, da, sv, no, nl, fi };

export const getTutorContent = (lang: SpanishLang) => CONTENT[lang];
