import type { TutorPageContent } from './types';

// The app is in English for Dutch learners for now (../nl.ts, appLanguageNote), so nothing here promises help in
// Dutch.
export const nl: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: een Spaanse tutor die jou onthoudt',
    description:
      'Spreek hardop Spaans met een videotutor uit Spanje. Hij speelt de mensen die je tegenkomt, helpt als je vastloopt en haalt terug wat je fout deed. € 9,99 per maand na een gratis week.',
  },
  nav: { how: 'Zo werkt het', memory: 'Geheugen', price: 'Prijs' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Spreek Spaans met een tutor die jou onthoudt.',
    sub: 'Een videotutor die Spaans uit Spanje spreekt en met wie je praat wanneer je wilt. Hij speelt de mensen die je hier tegenkomt, helpt je als je vastloopt en haalt terug wat je fout deed, tot het blijft hangen.',
    note: (price) => `7 dagen gratis met de spraaktutor, zonder kaart. Daarna de videotutor voor ${price} per maand.`,
  },
  people: {
    eyebrow: 'Echte situaties',
    title: 'Oefen de gesprekken die je deze week voert.',
    body: 'Geen dialogen over vliegvelden die je nooit nodig hebt. Het café, de markt, de apotheek, het gemeentehuis en de buurvrouw in de lift, in het Spaans dat je op straat hoort.',
  },
  how: {
    eyebrow: 'Zo werkt het',
    title: 'Vijf minuten, oog in oog.',
    body: 'Elk gesprek duurt vijf minuten: lang genoeg om ergens te komen, kort genoeg om in elke agenda te passen.',
    steps: [
      { title: 'Kies een situatie, of vertel je plannen', body: 'Kies het café, de dokter of het gemeentehuis, of zeg wat er deze week op je wacht. De tutor speelt je gesprekspartner.' },
      { title: 'Praat, en krijg hulp als je die nodig hebt', body: 'Spreek hardop met de videotutor. Kom je niet op een woord? Je krijgt een hint, en verbeteringen komen één voor één, zodat je blijft praten.' },
      { title: 'Houd vast wat je hebt geleerd', body: 'Na elk gesprek krijg je de woorden om te oefenen, en de tutor haalt ze de volgende keer terug tot ze blijven hangen.' },
    ],
  },
  memory: {
    eyebrow: 'Geheugen',
    title: 'Hij vergeet je niet.',
    body: 'Je tutor onthoudt de woorden waarover je struikelde en wat je hem vertelt: het boek dat je leest, de afspraak op donderdag. De volgende keer komt hij erop terug, en de dag na je afspraak vraagt hij hoe het ging.',
    points: [
      { title: 'Je fouten komen terug', body: 'De woorden die je fout zei, komen terug in latere gesprekken tot je ze goed zegt.' },
      { title: 'Jouw leven, geen lesboek', body: 'Vertel wat je leuk vindt en wat eraan komt. Daar maakt hij je volgende gesprek van.' },
      { title: 'Jij houdt de regie', body: 'Bekijk alles wat hij onthoudt, wis wat je wilt of zet zijn geheugen op elk moment op pauze.' },
    ],
    card: {
      title: 'Wat je tutor onthoudt',
      comingUp: 'Binnenkort',
      book: 'Boek',
      when: 'Donderdag · hij vraagt hoe het ging',
      control: 'Alleen jij en je tutor zien dit. Wis wat je wilt, wanneer je wilt.',
    },
  },
  price: {
    eyebrow: 'Prijs',
    title: 'Eén abonnement, één prijs.',
    intro: 'Begin met een gratis week met alles, inclusief de spraaktutor. Kies daarna het Tutor-abonnement voor de videotutor. Per maand en altijd opzegbaar.',
    allPlans: 'Wil je ook de cursus en het lokale nieuws? Bekijk alle abonnementen',
  },
  faq: {
    realQ: 'Is de tutor een echt mens?',
    realA: 'Nee. Het is een AI-videotutor die Spaans uit Spanje spreekt. Daardoor is hij er wanneer jij tijd hebt, dag en nacht.',
    freeQ: 'Kan ik de videotutor gratis proberen?',
    freeA: 'In je gratis week gebruik je heel Polyngual met de spraaktutor, zonder kaart. De videotutor hoort bij het Tutor-abonnement, dat je op je abonnementspagina kiest.',
    minutesQ: 'Wat gebeurt er als mijn minuten op zijn?',
    minutesA: (minutes) => `De ${minutes} minuten van je abonnement worden elke maand vernieuwd.`,
    moreQ: 'Kan ik ook de cursus en het lokale nieuws krijgen?',
    moreA: 'Ja. Je kunt op je abonnementspagina altijd overstappen naar Essential: de hele cursus, de spraaktutor tot 15 minuten per dag en elke ochtend het nieuws uit je dorp.',
  },
  final: { title: 'Zeg het deze week in het Spaans.' },
};
