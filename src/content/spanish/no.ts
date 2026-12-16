import type { SpanishPageContent } from './types';

export const no: SpanishPageContent = {
  lang: 'no',
  htmlLang: 'nb',
  // The app shows word meanings and hints in English until it has Norwegian.
  meaningsLang: 'en',
  meta: {
    title: 'Polyngual Spansk | Snakk spansk i livet ditt i Spania',
    description:
      'Spansk fra Spania for deg som bor i Spania, fra Costa del Sol til Madrid, Barcelona, Sevilla og Valencia: et kurs om markedet, legen og rådhuset, en AI-stemmetutor og lokale nyheter hver morgen. 7 dager gratis.',
  },
  nav: { cta: 'Start gratis', languages: 'Språk', news: 'Nyheter', tutor: 'Tutor', plans: 'Priser' },
  hero: {
    eyebrow: 'Spansk fra Spania, for alle som bor her',
    title: 'Du bor i Spania. Lev det nå på spansk.',
    sub: 'Lokale nyheter hver morgen, på ditt nivå. En tutor du kan snakke med når som helst, som husker hva du tok feil av. Og et kurs bygget rundt livet ditt her.',
    cta: 'Start den gratis uken',
    note: '7 dager gratis. Ingen kort.',
  },
  year: {
    eyebrow: 'Hvorfor nå',
    title: 'Gjør 2027 til året du endelig snakker spansk.',
    body: 'Sola, stedet og naboene har du allerede. Det som mangler, er språket. Start i vinter, så bestiller, spør og prater du med selvtillit til våren.',
    points: [
      {
        title: 'Et nyttårsforsett som holder',
        body: 'Forsett ryker når det ikke finnes noe system. Polyngual gir deg 10 til 20 minutter om dagen, en rekke som tilgir en glemt dag, og en plan som vet hvor du snubler.',
      },
      {
        title: '90 dager til hverdagsspansk',
        body: 'Start i januar, så klarer du markedet, legen og naboene i april. Består du ikke testen vår etter 90 dager, er de neste 90 dagene gratis.',
      },
      {
        title: 'Alt er lettere på spansk',
        body: 'Rådhuset, håndverkeren, apoteket, folkene ved siden av. Livet i Spania åpner seg når du kan snakke med det.',
      },
    ],
  },
  features: {
    eyebrow: 'Dette får du',
    title: 'Alt du trenger for å snakke. Ingenting du ikke trenger.',
    intro: 'Ingen lærebokkapitler om flyplasser du aldri bruker. Hver leksjon handler om livet du allerede har her.',
    items: [
      { title: 'Et kurs for livet her', body: '12 moduler om det du faktisk gjør i Spania: leiligheten, markedet, apoteket, legen, helgeplaner og papirene på rådhuset.' },
      { title: 'Historier lest høyt', body: 'Korte historier på ditt nivå, lest av en stemme fra Spania, så øret ditt venner seg til hvordan folk faktisk snakker her.' },
      { title: 'Ord som sitter', body: 'Ordforråd med lyd på spansk fra Spania, som kommer tilbake akkurat der du snubler til det sitter.' },
      { title: 'Se fremgangen din', body: 'Et tydelig kart over hva du kan og hva du mangler, oppdatert etter hver øvelse.' },
    ],
  },
  news: {
    eyebrow: 'Hver morgen',
    title: 'Nyhetene fra stedet ditt, på ditt nivå.',
    body: 'Hver morgen gjør Polyngual det som skjer der du bor, om til kort spansk du kan lese, med dine egne ord markert. Du leser om din egen gate, ikke om fremmede i en lærebok.',
    label: 'Eksempel',
    today: 'I dag',
    towns: 'Steder',
    learningLabel: 'Du lærer',
    reviewLabel: 'Repeter',
    tapLabel: 'Trykk på et ord',
    tapMeaning: 'town hall',
    listen: 'Lytt',
    readBy: 'Lest av en stemme fra Spania',
    questions: '3 spørsmål',
    talk: 'Snakk om det',
    points: [
      { title: 'Nytt hver morgen', body: 'Fra rådhusene i Barcelona, Valencia, Sevilla, Málaga, Marbella og flere, med våre egne ord og en lenke til originalen. Mangler stedet ditt? Si fra når du registrerer deg.' },
      { title: 'Skrevet på ditt nivå', body: 'Korte setninger på spansk fra Spania, med ordene fra kurset ditt.' },
      { title: 'Lest høyt', body: 'En stemme fra Spania leser hver nyhet, og hvert ord lyser opp mens det blir sagt. Sett ned farten når du trenger det.' },
      { title: 'Dine ord, markert', body: 'Ordene du lærer i gult, de du skal repetere i rosa. Trykk på et understreket ord for å se hva det betyr og høre det.' },
      { title: 'Snakk om det etterpå', body: 'Tre raske spørsmål, så en prat om nyheten med tutoren din, som spiller en nabo fra stedet.' },
    ],
  },
  tutor: {
    eyebrow: 'Tutoren din',
    title: 'En tutor som husker hva du tok feil av.',
    body: 'Snakk spansk høyt når du vil, i ditt eget tempo. Tutoren bygger hver samtale rundt ordene du snublet i sist, og henter dem fram igjen til de sitter.',
    points: [
      { title: 'Den spiller menneskene du møter', body: 'Lucía, naboen din, Paco, servitøren, Dra. Ruiz på helsesenteret eller en nabo som vil prate om dagens nyheter.' },
      { title: 'Øv på den virkelige uka di', body: 'Si «på torsdag skal jeg til legen med kneet» så spiller den legen, og det virkelige besøket føles lett.' },
      { title: 'Hjelp når du står fast', body: 'Finner du ikke ordet? Du får et hint, og rettelsene kommer én om gangen, så du fortsetter å snakke.' },
      { title: 'På alle abonnementer', body: 'Opptil 15 minutter om dagen med Essential og Par. Vil du bare snakke? Tutor-abonnementet er tutoren alene.' },
    ],
    card: { role: 'naboen din', you: 'Du', hint: 'Hint', stall: 'stall', memory: 'Hentet fram fra sist' },
    onlyLink: 'Vil du bare ha tutoren? Se Tutor-abonnementet',
  },
  steps: {
    title: 'Slik fungerer det',
    items: [
      { title: 'Fortell oss om situasjonen din', body: 'Du bor her, er her deler av året eller flytter snart. Planen din starter der.' },
      { title: 'Si den første setningen din', body: 'Les en setning høyt og få din første vurdering på under ett minutt.' },
      { title: 'Øv litt hver dag', body: 'Ti minutter holder. Polyngual henter fram igjen det du tok feil av, til du kan det.' },
    ],
  },
  pricing: {
    eyebrow: 'Abonnementer',
    title: 'Velg hvor fort du vil komme deg fram.',
    intro: 'Start med en gratis uke med alt, og velg så. Betal månedlig, eller spar med et lengre abonnement. Vil du bare snakke? Ta tutoren alene.',
    recommended: 'Anbefalt',
    perMonth: 'i måneden',
    durations: { 1: 'Månedlig', 3: '3 måneder', 6: '6 måneder' },
    billed: (total, months) => `${total} hver ${months}. måned`,
    save: (percent) => `spar ${percent} %`,
    tiers: {
      tutor: {
        name: 'Tutor',
        tagline: 'Bare AI-videotutoren, for å øve på å snakke.',
        perks: ['Videotutoren på spansk fra Spania', 'Ekte situasjoner: kafeen, markedet, legen, rådhuset', 'Én rettelse om gangen og ord å øve på etter hver samtale', 'Uten kurs og lokale nyheter: bytt til Essential når som helst'],
      },
      essential: {
        name: 'Essential',
        tagline: 'Hele kurset, stemmetutoren og de lokale nyhetene.',
        perks: ['Hele spanskkurset', 'Stemmetutor: opptil 15 minutter om dagen', 'Nyhetene fra stedet ditt hver morgen', 'Historier, ordforråd og fremgangskartet ditt'],
      },
      couple: {
        name: 'Par',
        tagline: 'Essential for to, med én betaling.',
        perks: ['To personer, hver med eget kurs og egen fremgang', 'Hver med sin egen stemmetutor: opptil 15 minutter om dagen'],
      },
    },
    tutorAllowance: (minutes, conversationMinutes) => `${minutes} minutter i måneden med videotutoren, i samtaler på ${conversationMinutes} minutter`,
    tutorPacks: (packs) => `Flere minutter når du vil: ${packs.map((pack) => `${pack.minutes} for ${pack.price}`).join(', ')}. Engangsbetaling, og de utløper ikke.`,
    cta: 'Start den gratis uken',
    trialNote: 'Du velger abonnement i appen etter den gratis uken.',
    vat: 'Priser i euro, inkludert mva. Kan sies opp når som helst.',
  },
  offer: {
    pill: (percent) => `Nyttårspris: ${percent} % rabatt så lenge du blir, til 31. januar`,
    badge: 'Nyttårspris',
    title: (percent) => `${percent} % rabatt, så lenge du blir.`,
    body: (essential, couple, places) =>
      `Essential for ${essential} i måneden og Par for ${couple}, ikke bare den første måneden, men så lenge abonnementet ditt er aktivt. Velg abonnement innen 31. januar (gjerne i den gratis uken), og skriv inn koden når du betaler. Bare for de første ${places} personene.`,
    codeLabel: 'Kode',
    card: (price, code) => `${price} i måneden med ${code}`,
    terms: (places) =>
      `Nyttårspris: på Essential og Par, for nye medlemmer. Slutter 31. januar 2027 kl. 23.59, eller før når ${places} personer har brukt den. Rabatten gjelder så lenge abonnementet ditt er aktivt.`,
  },
  guarantee: {
    title: 'Vår 90-dagersgaranti',
    body: 'Om 90 dager klarer du deg på spansk på markedet, hos legen og med naboene. Øv 10 minutter på minst 60 av de første 90 betalte dagene dine, og ta så testen vår: består du den ikke, er de neste 90 dagene gratis.',
    plans: 'Gjelder Essential og Par.',
  },
  appLanguageNote: 'Appen finnes i dag på engelsk, tysk, dansk, svensk og finsk. Norsk kommer.',
  faq: {
    title: 'Spørsmål',
    items: [
      { q: 'Jeg er helt nybegynner. Passer dette for meg?', a: 'Ja. Kurset starter fra de aller første ordene dine. Kan du allerede det grunnleggende, plasserer en kort test deg lenger fram.' },
      { q: 'Er det spansk fra Spania eller fra Latin-Amerika?', a: 'Fra Spania: vosotros, Spanias hverdagsord og stemmer fra Spania. I tillegg trener du øret på den andalusiske aksenten i sør.' },
      { q: 'Finnes det en ekte lærer?', a: 'Nei, stemmetutoren er AI. Derfor er den der når du er, dag og natt.' },
      { q: 'Hvordan fungerer den gratis uken?', a: 'Du får 7 dager med alt, uten kort. Velg et abonnement bare hvis du vil fortsette.' },
      { q: 'Kan jeg si opp?', a: 'Ja, når som helst på abonnementssiden din. Du beholder tilgangen til slutten av perioden du har betalt for, og du kan angre innen 14 dager etter første betaling og få alt tilbake.' },
      { q: 'Kan partneren min og jeg lære sammen?', a: 'Ja. Parabonnementet gir to personer med én betaling, hver med eget kurs og egen fremgang.' },
      { q: 'Må jeg installere noe?', a: 'Nei. Polyngual fungerer i nettleseren på mobilen, nettbrettet eller datamaskinen.' },
      { q: 'Kan jeg ha bare tutoren?', a: 'Ja. Tutor-abonnementet er videotutoren alene, uten kurset og de lokale nyhetene. Du får minutter hver måned og kan kjøpe flere når du vil. Start med den gratis uken din, og velg det så på abonnementssiden din. Du kan bytte til Essential når som helst.' },
    ],
  },
  final: {
    title: 'Naboene dine venter på å snakke med deg.',
    sub: 'Start i dag, gratis i 7 dager.',
    cta: 'Start den gratis uken',
  },
  footer: { privacy: 'Personvern', terms: 'Vilkår', rights: 'Polyngual. Alle rettigheter forbeholdt.' },
};
