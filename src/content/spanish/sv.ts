import type { SpanishPageContent } from './types';

export const sv: SpanishPageContent = {
  lang: 'sv',
  htmlLang: 'sv',
  meta: {
    title: 'Polyngual Spanska | Prata spanska i ditt liv i Spanien',
    description:
      'Spanska från Spanien för dig som bor i Spanien, från Costa del Sol till Madrid, Barcelona, Sevilla och Valencia: en kurs kring marknaden, läkaren och kommunen, en AI-rösttutor och lokala nyheter varje morgon. 7 dagar gratis.',
  },
  nav: { cta: 'Börja gratis', languages: 'Språk', news: 'Nyheter', tutor: 'Tutor', plans: 'Priser' },
  hero: {
    eyebrow: 'Spanska från Spanien, för alla som bor här',
    title: 'Du bor i Spanien. Lev det nu på spanska.',
    sub: 'Lokala nyheter varje morgon, på din nivå. En tutor du kan prata med när som helst, som kommer ihåg vad du gjorde fel. Och en kurs byggd kring ditt liv här.',
    cta: 'Starta din gratisvecka',
    note: '7 dagar gratis. Inget kort behövs.',
  },
  year: {
    eyebrow: 'Varför nu',
    title: 'Gör 2027 till året då du äntligen pratar spanska.',
    body: 'Solen, orten och grannarna har du redan. Det som saknas är språket. Börja i vinter, så beställer, frågar och småpratar du med självförtroende till våren.',
    points: [
      {
        title: 'Ett nyårslöfte som håller',
        body: 'Nyårslöften spricker när det inte finns något system. Polyngual ger dig 10 till 20 minuter om dagen, en svit som förlåter en missad dag och en plan som vet var du snubblar.',
      },
      {
        title: '90 dagar till vardagsspanska',
        body: 'Börja i januari, så klarar du marknaden, läkaren och grannarna i april. Klarar du inte vårt test efter 90 dagar, är de följande 90 dagarna gratis.',
      },
      {
        title: 'Allt är lättare på spanska',
        body: 'Kommunen, hantverkaren, apoteket, folket bredvid. Livet i Spanien öppnar sig när du kan prata med det.',
      },
    ],
  },
  features: {
    eyebrow: 'Det här får du',
    title: 'Allt du behöver för att prata. Inget du inte behöver.',
    intro: 'Inga läroboksavsnitt om flygplatser du aldrig använder. Varje lektion handlar om livet du redan har här.',
    items: [
      { title: 'En kurs för livet här', body: '12 moduler om det du faktiskt gör i Spanien: lägenheten, marknaden, apoteket, läkaren, helgplaner och pappren på kommunen.' },
      { title: 'Berättelser som läses högt', body: 'Korta berättelser på din nivå, lästa av en röst från Spanien, så att ditt öra vänjer sig vid hur man faktiskt pratar här.' },
      { title: 'Ord som fastnar', body: 'Ordförråd med ljud på spanska från Spanien, som kommer tillbaka precis där du snubblar tills det sitter.' },
      { title: 'Se dina framsteg', body: 'En tydlig karta över vad du kan och vad du saknar, uppdaterad efter varje övning.' },
    ],
  },
  news: {
    eyebrow: 'Varje morgon',
    title: 'Nyheterna från din ort, på din nivå.',
    body: 'Varje morgon gör Polyngual om det som händer där du bor till kort spanska som du kan läsa, med dina egna ord markerade. Du läser om din egen gata, inte om främlingar i en lärobok.',
    label: 'Exempel',
    today: 'I dag',
    towns: 'Orter',
    learningLabel: 'Du lär dig',
    reviewLabel: 'Repetera',
    tapLabel: 'Tryck på ett ord',
    tapMeaning: 'kommunhus',
    listen: 'Lyssna',
    readBy: 'Uppläst av en röst från Spanien',
    questions: '3 frågor',
    talk: 'Prata om det',
    points: [
      { title: 'Nytt varje morgon', body: 'Från kommunerna i Barcelona, Valencia, Sevilla, Málaga, Marbella med flera, med våra egna ord och en länk till originalet. Saknas din ort? Berätta när du registrerar dig.' },
      { title: 'Skrivet på din nivå', body: 'Korta meningar på spanska från Spanien, med orden från din kurs.' },
      { title: 'Uppläst', body: 'En röst från Spanien läser varje nyhet, och varje ord lyser upp när det sägs. Sakta ner när du behöver.' },
      { title: 'Dina ord, markerade', body: 'Orden du lär dig i gult, de du ska repetera i rosa. Tryck på ett understruket ord för att se det på ditt språk och höra det.' },
      { title: 'Prata sedan om det', body: 'Tre snabba frågor och sedan ett samtal om nyheten med din tutor, som spelar en granne från orten.' },
    ],
  },
  tutor: {
    eyebrow: 'Din tutor',
    title: 'En tutor som kommer ihåg vad du gjorde fel.',
    body: 'Prata spanska högt när du vill, i din egen takt. Din tutor bygger varje samtal kring orden du snubblade på senast, och tar fram dem igen tills de sitter.',
    points: [
      { title: 'Den spelar människorna du möter', body: 'Lucía, din granne, Paco, servitören, Dra. Ruiz på vårdcentralen eller en granne som vill prata om dagens nyheter.' },
      { title: 'Öva på din riktiga vecka', body: 'Säg ”på torsdag ska jag till läkaren för mitt knä” så spelar den läkaren, och det riktiga besöket känns lätt.' },
      { title: 'Hjälp på ditt eget språk', body: 'Hittar du inte ordet? Du får en ledtråd på ditt språk. Rättelserna kommer en i taget, så att du fortsätter prata.' },
      { title: 'I alla abonnemang', body: 'Upp till 15 minuter om dagen med Essential och Par. Vill du bara prata? Tutor-abonnemanget är tutorn för sig.' },
    ],
    card: { role: 'din granne', you: 'Du', hint: 'Ledtråd', stall: 'stånd', memory: 'Tillbaka från förra gången' },
    onlyLink: 'Vill du bara ha tutorn? Se Tutor-abonnemanget',
  },
  steps: {
    title: 'Så fungerar det',
    items: [
      { title: 'Berätta om din situation', body: 'Du bor här, är här en del av året eller flyttar snart. Din plan börjar där.' },
      { title: 'Säg din första mening', body: 'Läs en mening högt och få ditt första betyg på mindre än en minut.' },
      { title: 'Öva lite varje dag', body: 'Tio minuter räcker. Polyngual tar fram det du gjorde fel igen, tills du kan det.' },
    ],
  },
  pricing: {
    eyebrow: 'Abonnemang',
    title: 'Välj hur snabbt du vill komma framåt.',
    intro: 'Börja med en gratisvecka med allt och välj sedan. Betala månadsvis eller spara med ett längre abonnemang. Vill du bara prata? Ta tutorn för sig.',
    recommended: 'Rekommenderas',
    perMonth: 'i månaden',
    durations: { 1: 'Månadsvis', 3: '3 månader', 6: '6 månader' },
    billed: (total, months) => `${total} var ${months}:e månad`,
    save: (percent) => `spara ${percent} %`,
    tiers: {
      tutor: {
        name: 'Tutor',
        tagline: 'Bara AI-videotutorn, för att öva på att prata.',
        perks: ['Videotutorn på spanska från Spanien', 'Riktiga situationer: kaféet, marknaden, läkaren, kommunhuset', 'En rättelse i taget och ord att öva på efter varje samtal', 'Utan kurs och lokala nyheter: byt till Essential när du vill'],
      },
      essential: {
        name: 'Essential',
        tagline: 'Hela kursen, rösttutorn och de lokala nyheterna.',
        perks: ['Hela spanskakursen', 'Rösttutor: upp till 15 minuter om dagen', 'Nyheterna från din ort varje morgon', 'Berättelser, ordförråd och din framstegskarta'],
      },
      couple: {
        name: 'Par',
        tagline: 'Essential för två, med en betalning.',
        perks: ['Två personer, var och en med egen kurs och egna framsteg', 'Var och en med egen rösttutor: upp till 15 minuter om dagen'],
      },
    },
    tutorAllowance: (minutes, conversationMinutes) => `${minutes} minuter i månaden med videotutorn, i samtal på ${conversationMinutes} minuter`,
    tutorPacks: (packs) => `Fler minuter när du vill: ${packs.map((pack) => `${pack.minutes} för ${pack.price}`).join(', ')}. Engångsbetalning, och de går inte ut.`,
    cta: 'Starta din gratisvecka',
    trialNote: 'Du väljer abonnemang i appen efter din gratisvecka.',
    vat: 'Priser i euro, inklusive moms. Säg upp när du vill.',
  },
  offer: {
    pill: (percent) => `Nyårspris: ${percent} % rabatt så länge du stannar, till 31 januari`,
    badge: 'Nyårspris',
    title: (percent) => `${percent} % rabatt, så länge du stannar.`,
    body: (essential, couple, places) =>
      `Essential för ${essential} i månaden och Par för ${couple}, inte bara första månaden utan så länge ditt abonnemang är aktivt. Välj abonnemang senast 31 januari (gärna under din gratisvecka) och skriv in koden när du betalar. Bara för de första ${places} personerna.`,
    codeLabel: 'Kod',
    card: (price, code) => `${price} i månaden med ${code}`,
    terms: (places) =>
      `Nyårspris: på Essential och Par, för nya medlemmar. Slutar 31 januari 2027 kl. 23.59, eller tidigare när ${places} personer har använt den. Rabatten gäller så länge ditt abonnemang är aktivt.`,
  },
  guarantee: {
    title: 'Vår 90-dagarsgaranti',
    body: 'Om 90 dagar klarar du dig på spanska på marknaden, hos läkaren och med grannarna. Öva 10 minuter på minst 60 av dina första 90 betalda dagar och gör sedan vårt test: klarar du det inte är dina nästa 90 dagar gratis.',
    plans: 'Gäller Essential och Par.',
  },
  faq: {
    title: 'Frågor',
    items: [
      { q: 'Jag är nybörjare. Passar det mig?', a: 'Ja. Kursen börjar från dina allra första ord. Kan du redan grunderna placerar ett kort test dig längre fram.' },
      { q: 'Är det spanska från Spanien eller Latinamerika?', a: 'Från Spanien: vosotros, Spaniens vardagsord och röster från Spanien. Dessutom tränar du örat för den andalusiska accenten i söder.' },
      { q: 'Finns det en riktig lärare?', a: 'Nej, rösttutorn är AI. Därför finns den där när du har tid, dag som natt.' },
      { q: 'Hur fungerar gratisveckan?', a: 'Du får 7 dagar med allt, utan kort. Välj ett abonnemang bara om du vill fortsätta.' },
      { q: 'Kan jag säga upp?', a: 'Ja, när som helst på din abonnemangssida. Du behåller tillgången till slutet av perioden du betalat för, och du kan ångra dig inom 14 dagar efter din första betalning och få allt tillbaka.' },
      { q: 'Kan min partner och jag lära oss tillsammans?', a: 'Ja. Parabonnemanget ger två personer med en betalning, var och en med egen kurs och egna framsteg.' },
      { q: 'Behöver jag installera något?', a: 'Nej. Polyngual fungerar i webbläsaren på mobilen, surfplattan eller datorn.' },
      { q: 'Kan jag ha bara tutorn?', a: 'Ja. Tutor-abonnemanget är videotutorn för sig, utan kursen och de lokala nyheterna. Du får minuter varje månad och kan köpa fler när du vill. Börja med din gratisvecka och välj det sedan på din abonnemangssida. Du kan byta till Essential när du vill.' },
    ],
  },
  final: {
    title: 'Dina grannar väntar på att få prata med dig.',
    sub: 'Börja i dag, gratis i 7 dagar.',
    cta: 'Starta din gratisvecka',
  },
  footer: { privacy: 'Integritet', terms: 'Villkor', rights: 'Polyngual. Alla rättigheter förbehållna.' },
};
