import type { TutorPageContent } from './types';

export const sv: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: en spansktutor som minns dig',
    description:
      'Prata spanska högt med en videotutor från Spanien. Den spelar människorna du möter, hjälper dig när du kör fast och återkommer till det du sa fel. 9,99 € i månaden efter en gratisvecka.',
  },
  nav: { how: 'Så fungerar det', memory: 'Minne', price: 'Pris' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Prata spanska med en tutor som minns dig.',
    sub: 'En videotutor som talar spanska från Spanien och som du kan prata med när du vill. Den spelar människorna du möter här, hjälper dig på ditt eget språk när du kör fast och återkommer till det du sa fel tills det sitter.',
    note: (price) => `7 dagar gratis med rösttutorn, utan kort. Sedan videotutorn för ${price} i månaden.`,
  },
  people: {
    eyebrow: 'Riktiga situationer',
    title: 'Öva på veckans samtal.',
    body: 'Inga dialoger om flygplatser du aldrig behöver. Kaféet, marknaden, apoteket, kommunhuset och grannen i hissen, på den spanska du hör på gatan.',
  },
  how: {
    eyebrow: 'Så fungerar det',
    title: 'Fem minuter, ansikte mot ansikte.',
    body: 'Varje samtal varar i fem minuter: långt nog för att komma någon vart, kort nog för att få plats i vilken dag som helst.',
    steps: [
      { title: 'Välj en situation eller berätta om dina planer', body: 'Välj kaféet, läkaren eller kommunhuset, eller säg vad som händer den här veckan. Tutorn spelar den andra personen.' },
      { title: 'Prata och få hjälp när du behöver det', body: 'Prata högt med videotutorn. Hittar du inte ordet? Du får en ledtråd på ditt språk. Rättelserna kommer en i taget, så att du fortsätter prata.' },
      { title: 'Behåll det du lärt dig', body: 'Efter varje samtal får du orden att öva på, och tutorn tar fram dem nästa gång tills de sitter.' },
    ],
  },
  memory: {
    eyebrow: 'Minne',
    title: 'Den minns dig.',
    body: 'Din tutor minns orden du snubblade på och det du berättar: boken du läser, besöket på torsdag. Nästa gång tar den upp dem, och dagen efter ditt besök frågar den hur det gick.',
    points: [
      { title: 'Dina misstag kommer tillbaka', body: 'Orden du sa fel dyker upp i senare samtal tills du säger dem rätt.' },
      { title: 'Ditt liv, inte en lärobok', body: 'Berätta vad du gillar och vad som är på gång. Det blir ditt nästa samtal.' },
      { title: 'Du bestämmer', body: 'Se allt den minns, radera vad du vill eller pausa minnet när som helst.' },
    ],
    card: {
      title: 'Det din tutor minns',
      comingUp: 'Snart',
      book: 'Bok',
      when: 'Torsdag · den frågar hur det gick',
      control: 'Bara du och din tutor ser det här. Radera vad som helst, när som helst.',
    },
  },
  price: {
    eyebrow: 'Pris',
    title: 'Ett abonnemang, ett pris.',
    intro: 'Börja med en gratisvecka med allt, inklusive rösttutorn. Välj sedan Tutor-abonnemanget för videotutorn. Du betalar månadsvis och kan säga upp när du vill.',
    allPlans: 'Vill du ha kursen och de lokala nyheterna också? Se alla abonnemang',
  },
  faq: {
    realQ: 'Är tutorn en riktig person?',
    realA: 'Nej. Det är en AI-videotutor som talar spanska från Spanien. Därför finns den där när du har tid, dag som natt.',
    freeQ: 'Kan jag prova videotutorn gratis?',
    freeA: 'I din gratisvecka ingår allt i Polyngual, inklusive rösttutorn, och du behöver inget kort. Videotutorn får du med Tutor-abonnemanget, som du väljer på din abonnemangssida.',
    minutesQ: 'Vad händer när mina minuter är slut?',
    minutesA: (minutes) => `Abonnemangets ${minutes} minuter förnyas varje månad.`,
    moreQ: 'Kan jag få kursen och de lokala nyheterna också?',
    moreA: 'Ja. Byt till Essential när som helst på din abonnemangssida: hela kursen, rösttutorn i upp till 15 minuter om dagen och nyheterna från din ort varje morgon.',
  },
  final: { title: 'Säg det på spanska den här veckan.' },
};
