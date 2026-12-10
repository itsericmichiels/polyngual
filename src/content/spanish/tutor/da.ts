import type { TutorPageContent } from './types';

export const da: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: en spansktutor, der husker dig',
    description:
      'Tal spansk højt med en videotutor fra Spanien. Den spiller de mennesker, du møder, hjælper, når du går i stå, og henter det, du tog fejl af, frem igen. 9,99 € om måneden efter en gratis uge.',
  },
  nav: { how: 'Sådan virker det', memory: 'Hukommelse', price: 'Pris' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Tal spansk med en tutor, der husker dig.',
    sub: 'En videotutor på spansk fra Spanien, som du kan tale med, når du vil. Den spiller de mennesker, du møder her, hjælper dig på dit eget sprog, når du går i stå, og henter det, du tog fejl af, frem igen, til det sidder.',
    note: (price) => `7 dage gratis med stemmetutoren, uden kort. Derefter videotutoren for ${price} om måneden.`,
  },
  people: {
    eyebrow: 'Rigtige situationer',
    title: 'Øv ugens samtaler.',
    body: 'Ingen dialoger om lufthavne, du aldrig får brug for. Caféen, markedet, apoteket, rådhuset og naboen i elevatoren, på det spansk, du hører på gaden.',
  },
  how: {
    eyebrow: 'Sådan virker det',
    title: 'Fem minutter, ansigt til ansigt.',
    body: 'Hver samtale varer fem minutter: længe nok til at nå noget, kort nok til at passe ind i enhver dag.',
    steps: [
      { title: 'Vælg en situation, eller fortæl om dine planer', body: 'Vælg caféen, lægen eller rådhuset, eller sig, hvad der skal ske i denne uge. Tutoren spiller den anden person.' },
      { title: 'Tal, og få hjælp, når du har brug for det', body: 'Tal højt med videotutoren. Mangler du et ord? Du får et tip på dit sprog. Rettelserne kommer én ad gangen, så du bliver ved med at tale.' },
      { title: 'Behold det, du har lært', body: 'Efter hver samtale får du ord at øve, og tutoren henter dem frem igen næste gang, til de sidder.' },
    ],
  },
  memory: {
    eyebrow: 'Hukommelse',
    title: 'Den husker dig.',
    body: 'Din tutor husker de ord, du snublede over, og det, du fortæller den: bogen, du læser, besøget på torsdag. Næste gang tager den dem op, og dagen efter din aftale spørger den, hvordan det gik.',
    points: [
      { title: 'Dine fejl kommer igen', body: 'De ord, du sagde forkert, vender tilbage i senere samtaler, til du siger dem rigtigt.' },
      { title: 'Dit liv, ikke en lærebog', body: 'Fortæl den, hvad du kan lide, og hvad der snart sker. Det bliver til din næste samtale.' },
      { title: 'Du bestemmer', body: 'Se alt, hvad den husker, slet hvad som helst, eller sæt hukommelsen på pause, når du vil.' },
    ],
    card: {
      title: 'Det, din tutor husker',
      comingUp: 'Snart',
      book: 'Bog',
      when: 'Torsdag · den spørger, hvordan det gik',
      control: 'Kun du og din tutor kan se det. Slet hvad som helst, når som helst.',
    },
  },
  price: {
    eyebrow: 'Pris',
    title: 'Ét abonnement, én pris.',
    intro: 'Start med en gratis uge, hvor du får det hele med stemmetutoren. Vælg derefter Tutor-abonnementet for at få videotutoren. Du betaler månedligt og kan opsige når som helst.',
    allPlans: 'Vil du også have kurset og de lokale nyheder? Se alle abonnementer',
  },
  faq: {
    realQ: 'Er tutoren et rigtigt menneske?',
    realA: 'Nej. Det er en AI-videotutor, der taler spansk fra Spanien. Derfor er den der, når du er, dag og nat.',
    freeQ: 'Kan jeg prøve videotutoren gratis?',
    freeA: 'I din gratis uge får du alt i Polyngual med stemmetutoren, uden kort. Videotutoren følger med Tutor-abonnementet, som du vælger på din abonnementsside.',
    minutesQ: 'Hvad sker der, når mine minutter er brugt op?',
    minutesA: (minutes) => `De ${minutes} minutter i dit abonnement fornyes hver måned.`,
    moreQ: 'Kan jeg også få kurset og de lokale nyheder?',
    moreA: 'Ja. Skift til Essential når som helst på din abonnementsside: hele kurset, stemmetutoren i op til 15 minutter om dagen og nyhederne fra din by hver morgen.',
  },
  final: { title: 'Sig det på spansk i denne uge.' },
};
