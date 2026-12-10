import type { TutorPageContent } from './types';

export const de: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: ein Spanisch-Tutor, der sich an dich erinnert',
    description:
      'Sprich laut Spanisch mit einem Video-Tutor aus Spanien. Er spielt die Menschen, die du triffst, hilft dir, wenn du nicht weiterweißt, und kommt auf deine Fehler zurück. 9,99 € im Monat nach einer kostenlosen Woche.',
  },
  nav: { how: 'So funktioniert’s', memory: 'Gedächtnis', price: 'Preis' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Sprich Spanisch mit einem Tutor, der sich an dich erinnert.',
    sub: 'Ein Video-Tutor für Spanisch aus Spanien, mit dem du sprechen kannst, wann immer du willst. Er spielt die Menschen, die du hier triffst, hilft dir in deiner Sprache, wenn du nicht weiterweißt, und kommt auf deine Fehler zurück, bis alles sitzt.',
    note: (price) => `7 Tage kostenlos mit dem Sprach-Tutor, ohne Karte. Danach der Video-Tutor für ${price} im Monat.`,
  },
  people: {
    eyebrow: 'Echte Situationen',
    title: 'Übe die Gespräche deiner Woche.',
    body: 'Keine Lehrbuchdialoge am Flughafen, die du nie brauchst. Das Café, der Markt, die Apotheke, das Rathaus und die Nachbarin im Aufzug – im Spanisch, das du auf der Straße hörst.',
  },
  how: {
    eyebrow: 'So funktioniert’s',
    title: 'Fünf Minuten, Auge in Auge.',
    body: 'Jedes Gespräch dauert fünf Minuten: lang genug, um weiterzukommen, und kurz genug, dass es in jeden Tag passt.',
    steps: [
      { title: 'Wähl eine Situation oder erzähl von deinen Plänen', body: 'Nimm das Café, den Arzt oder das Rathaus, oder sag, was diese Woche ansteht. Der Tutor spielt dein Gegenüber.' },
      { title: 'Sprich und hol dir Hilfe, wenn du sie brauchst', body: 'Sprich laut mit dem Video-Tutor. Fehlt dir ein Wort? Du bekommst einen Tipp in deiner Sprache. Korrekturen kommen eine nach der anderen, damit du weitersprichst.' },
      { title: 'Behalte, was du gelernt hast', body: 'Nach jedem Gespräch bekommst du die Wörter zum Üben, und der Tutor bringt sie beim nächsten Mal zurück, bis sie sitzen.' },
    ],
  },
  memory: {
    eyebrow: 'Gedächtnis',
    title: 'Er erinnert sich an dich.',
    body: 'Dein Tutor merkt sich die Wörter, bei denen du gehangen hast, und was du ihm erzählst: das Buch, das du liest, den Termin am Donnerstag. Beim nächsten Mal kommt er darauf zurück, und am Tag nach deinem Termin fragt er, wie es gelaufen ist.',
    points: [
      { title: 'Deine Fehler kommen wieder dran', body: 'Die Wörter, die du falsch hattest, kommen in späteren Gesprächen zurück, bis du sie richtig sagst.' },
      { title: 'Dein Leben, kein Lehrbuch', body: 'Erzähl ihm, was du magst und was ansteht. Daraus wird dein nächstes Gespräch.' },
      { title: 'Du behältst die Kontrolle', body: 'Sieh dir alles an, was er sich merkt, lösche einzelne Einträge oder pausiere jederzeit sein Gedächtnis.' },
    ],
    card: {
      title: 'Was dein Tutor sich merkt',
      comingUp: 'Steht bevor',
      book: 'Buch',
      when: 'Donnerstag · er fragt, wie es lief',
      control: 'Nur du und dein Tutor sehen das. Lösche jederzeit, was du willst.',
    },
  },
  price: {
    eyebrow: 'Preis',
    title: 'Ein Abo, ein Preis.',
    intro: 'Starte mit einer kostenlosen Woche mit allem – dabei übst du mit dem Sprach-Tutor. Danach wählst du das Tutor-Abo für den Video-Tutor. Monatlich zahlbar, jederzeit kündbar.',
    allPlans: 'Auch den Kurs und die Lokalnachrichten? Sieh dir alle Abos an',
  },
  faq: {
    realQ: 'Ist der Tutor ein echter Mensch?',
    realA: 'Nein. Es ist ein KI-Video-Tutor, der Spanisch aus Spanien spricht. Deshalb ist er immer da, wenn du Zeit hast, bei Tag und bei Nacht.',
    freeQ: 'Kann ich den Video-Tutor kostenlos ausprobieren?',
    freeA: 'In deiner kostenlosen Woche bekommst du alles von Polyngual mit dem Sprach-Tutor, ohne Karte. Den Video-Tutor gibt es mit dem Tutor-Abo, das du auf deiner Abo-Seite wählst.',
    minutesQ: 'Was passiert, wenn meine Minuten aufgebraucht sind?',
    minutesA: (minutes) => `Die ${minutes} Minuten deines Abos gibt es jeden Monat neu.`,
    moreQ: 'Kann ich auch den Kurs und die Lokalnachrichten haben?',
    moreA: 'Ja. Wechsle jederzeit auf deiner Abo-Seite zu Essential: der ganze Kurs, der Sprach-Tutor für bis zu 15 Minuten am Tag und jeden Morgen die Nachrichten aus deinem Ort.',
  },
  final: { title: 'Sag es diese Woche auf Spanisch.' },
};
