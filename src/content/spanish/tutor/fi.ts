import type { TutorPageContent } from './types';

export const fi: TutorPageContent = {
  meta: {
    title: 'Polyngual Tutor: espanjan tuutori, joka muistaa sinut',
    description:
      'Puhu espanjaa ääneen videotuutorin kanssa, joka puhuu Espanjan espanjaa. Se esittää ihmisiä, joita tapaat, auttaa, kun jäät jumiin, ja tuo takaisin sen, missä erehdyit. 9,99 € kuukaudessa ilmaisen viikon jälkeen.',
  },
  nav: { how: 'Näin se toimii', memory: 'Muisti', price: 'Hinta' },
  hero: {
    eyebrow: 'Polyngual Tutor',
    title: 'Puhu espanjaa tuutorin kanssa, joka muistaa sinut.',
    sub: 'Espanjan espanjaa puhuva videotuutori, jonka kanssa voit puhua milloin vain. Se esittää ihmisiä, joita tapaat täällä, auttaa omalla kielelläsi, kun jäät jumiin, ja tuo takaisin sen, missä erehdyit, kunnes osaat sen.',
    note: (price) => `7 päivää ilmaiseksi puhetuutorin kanssa, ilman korttia. Sen jälkeen videotuutori ${price} kuukaudessa.`,
  },
  people: {
    eyebrow: 'Oikeita tilanteita',
    title: 'Harjoittele viikkosi keskusteluja.',
    body: 'Ei dialogeja lentokentistä, joita et koskaan tarvitse. Kahvila, tori, apteekki, kaupungintalo ja naapuri hississä – kaikki sillä espanjalla, jota kuulet kadulla.',
  },
  how: {
    eyebrow: 'Näin se toimii',
    title: 'Viisi minuuttia kasvokkain.',
    body: 'Jokainen keskustelu kestää viisi minuuttia: tarpeeksi pitkä, jotta ehdit päästä eteenpäin, ja tarpeeksi lyhyt mahtuakseen mihin tahansa päivään.',
    steps: [
      { title: 'Valitse tilanne tai kerro suunnitelmistasi', body: 'Valitse kahvila, lääkäri tai kaupungintalo, tai kerro, mitä tällä viikolla on tulossa. Tuutori esittää toista osapuolta.' },
      { title: 'Puhu – apua saat, kun tarvitset', body: 'Puhu ääneen videotuutorin kanssa. Eikö sana tule mieleen? Saat vihjeen omalla kielelläsi. Korjaukset tulevat yksi kerrallaan, joten puhe jatkuu.' },
      { title: 'Muista oppimasi', body: 'Jokaisen keskustelun jälkeen saat sanat harjoiteltaviksi, ja tuutori tuo ne takaisin seuraavalla kerralla, kunnes ne jäävät mieleen.' },
    ],
  },
  memory: {
    eyebrow: 'Muisti',
    title: 'Se muistaa sinut.',
    body: 'Tuutorisi muistaa sanat, joissa kompastuit, ja sen, mitä kerrot sille: lukemasi kirjan, torstain lääkärikäynnin. Seuraavalla kerralla se ottaa ne puheeksi, ja käynnin jälkeisenä päivänä se kysyy, miten meni.',
    points: [
      { title: 'Virheesi palaavat', body: 'Sanat, jotka sanoit väärin, palaavat myöhemmissä keskusteluissa, kunnes sanot ne oikein.' },
      { title: 'Sinun elämäsi, ei oppikirja', body: 'Kerro, mistä pidät ja mitä on tulossa. Siitä tulee seuraava keskustelusi.' },
      { title: 'Sinä päätät', body: 'Katso kaikki, mitä se muistaa, poista mitä tahansa tai laita sen muisti tauolle milloin vain.' },
    ],
    card: {
      title: 'Mitä tuutorisi muistaa',
      comingUp: 'Tulossa',
      book: 'Kirja',
      when: 'Torstai · se kysyy, miten meni',
      control: 'Vain sinä ja tuutorisi näette tämän. Poista mitä tahansa, milloin tahansa.',
    },
  },
  price: {
    eyebrow: 'Hinta',
    title: 'Yksi tilaus, yksi hinta.',
    intro: 'Aloita ilmaisella viikolla, jonka aikana saat kaiken käyttöösi puhetuutorin kanssa. Valitse sitten Tutor-tilaus, niin saat videotuutorin. Maksat kuukausittain ja voit perua milloin tahansa.',
    allPlans: 'Haluatko myös kurssin ja paikallisuutiset? Katso kaikki tilaukset',
  },
  faq: {
    realQ: 'Onko tuutori oikea ihminen?',
    realA: 'Ei. Se on tekoälyvideotuutori, joka puhuu Espanjan espanjaa. Siksi se on käytettävissäsi aina, kun sinulle sopii, päivällä ja yöllä.',
    freeQ: 'Voinko kokeilla videotuutoria ilmaiseksi?',
    freeA: 'Ilmaisella viikolla saat koko Polyngualin käyttöösi puhetuutorin kanssa, eikä korttia tarvita. Videotuutori kuuluu Tutor-tilaukseen, jonka valitset tilaussivultasi.',
    minutesQ: 'Mitä tapahtuu, kun minuuttini loppuvat?',
    minutesA: (minutes) => `Saat tilauksesi ${minutes} minuuttia uudelleen joka kuukausi.`,
    moreQ: 'Voinko saada myös kurssin ja paikallisuutiset?',
    moreA: 'Voit. Vaihda Essential-tilaukseen milloin tahansa tilaussivultasi: koko kurssi, puhetuutori jopa 15 minuuttia päivässä ja kaupunkisi uutiset joka aamu.',
  },
  final: { title: 'Sano se espanjaksi tällä viikolla.' },
};
