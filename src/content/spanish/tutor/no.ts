import type { TutorPageContent } from './types';

// The app is in English for Norwegian learners for now (../no.ts, appLanguageNote), so nothing here promises help in
// Norwegian.
export const no: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: en spansktutor som husker deg',
    description:
      'Snakk spansk høyt med en videotutor fra Spania. Den spiller menneskene du møter, hjelper når du står fast, og henter fram det du sa feil. 9,99 € i måneden etter en gratis uke.',
  },
  nav: { how: 'Slik fungerer det', memory: 'Hukommelse', price: 'Pris' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Snakk spansk med en tutor som husker deg.',
    sub: 'En videotutor du kan snakke med når du vil, på spansk fra Spania. Den spiller menneskene du møter her, hjelper deg når du står fast, og henter fram det du sa feil til det sitter.',
    note: (price) => `7 dager gratis med stemmetutoren, uten kort. Deretter videotutoren for ${price} i måneden.`,
  },
  people: {
    eyebrow: 'Ekte situasjoner',
    title: 'Øv på samtalene i uka di.',
    body: 'Ingen dialoger om flyplasser du aldri får bruk for. Kafeen, markedet, apoteket, rådhuset og naboen i heisen, på den spansken du hører på gata.',
  },
  how: {
    eyebrow: 'Slik fungerer det',
    title: 'Fem minutter, ansikt til ansikt.',
    body: 'Hver samtale varer fem minutter: lenge nok til å få noe ut av den, kort nok til å passe inn i en hvilken som helst dag.',
    steps: [
      { title: 'Velg en situasjon, eller fortell om planene dine', body: 'Velg kafeen, legen eller rådhuset, eller si hva som skjer denne uka. Tutoren spiller den andre personen.' },
      { title: 'Snakk, og få hjelp når du trenger det', body: 'Snakk høyt med videotutoren. Finner du ikke ordet? Du får et hint, og rettelsene kommer én om gangen, så du fortsetter å snakke.' },
      { title: 'Behold det du har lært', body: 'Etter hver samtale får du ordene du skal øve på, og tutoren henter dem fram igjen neste gang til de sitter.' },
    ],
  },
  memory: {
    eyebrow: 'Hukommelse',
    title: 'Den husker deg.',
    body: 'Tutoren husker ordene du snublet i, og det du forteller den: boka du leser, legetimen på torsdag. Neste gang tar den dem opp, og dagen etter avtalen spør den hvordan det gikk.',
    points: [
      { title: 'Feilene dine kommer tilbake', body: 'Ordene du sa feil, dukker opp i senere samtaler til du sier dem riktig.' },
      { title: 'Livet ditt, ikke en lærebok', body: 'Fortell den hva du liker og hva du har på gang. Den gjør det om til neste samtale.' },
      { title: 'Du bestemmer', body: 'Se alt den husker, slett hva som helst, eller sett hukommelsen på pause når du vil.' },
    ],
    card: {
      title: 'Det tutoren din husker',
      comingUp: 'Kommende',
      book: 'Bok',
      when: 'Torsdag · den spør hvordan det gikk',
      control: 'Bare du og tutoren ser dette. Slett hva som helst, når som helst.',
    },
  },
  price: {
    eyebrow: 'Pris',
    title: 'Ett abonnement, én pris.',
    intro: 'Start med en gratis uke med alt, inkludert stemmetutoren. Velg deretter Tutor-abonnementet for å få videotutoren. Du betaler månedlig og kan si opp når som helst.',
    allPlans: 'Vil du ha kurset og de lokale nyhetene også? Se alle abonnementer',
  },
  faq: {
    realQ: 'Er tutoren et ekte menneske?',
    realA: 'Nei. Det er en AI-videotutor som snakker spansk fra Spania. Derfor er den der når du er, dag og natt.',
    freeQ: 'Kan jeg prøve videotutoren gratis?',
    freeA: 'I den gratis uken får du alt i Polyngual med stemmetutoren, uten kort. Videotutoren følger med Tutor-abonnementet, som du velger på abonnementssiden din.',
    minutesQ: 'Hva skjer når minuttene mine er brukt opp?',
    minutesA: (minutes) => `De ${minutes} minuttene i abonnementet ditt fornyes hver måned.`,
    moreQ: 'Kan jeg få kurset og de lokale nyhetene også?',
    moreA: 'Ja. Bytt til Essential når som helst på abonnementssiden din: hele kurset, stemmetutoren i opptil 15 minutter om dagen og nyhetene fra stedet ditt hver morgen.',
  },
  final: { title: 'Si det på spansk denne uka.' },
};
