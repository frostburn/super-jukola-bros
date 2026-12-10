import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '07',
  title: 'Kivi keskellä karjaa',
  year: 'Kevät ja elokuu · Impivaara',
  tales: [
    [
      'Taula-Matin pohjoinen',
      'Matti osoittaa peukalolla pohjoisen maat. Hän kertoo ahmasta, suksilla kannetuista koirista, Heiskasen taioista ja karhusta, joka kuulee pienen metallin naksahduksen. Kertomusta jaksottaa sama ryyppy. Veljekset tahtovat oman retken.',
    ],
    [
      'Hiiden kultapeura',
      'Aapon kertomuksessa Hiiden peura pyytää armoa hämäläiseltä jousimieheltä. Mies tappaa sen. Hiisi paiskaa linnansa kiven surmaajan päälle. Entinen surmakivi suojaa veljiä.',
    ],
    [
      'Vanki ja lähde',
      'Aapo kertoo vainotusta kristitystä, joka muurattiin luolaan. Valo, lähde ja hedelmäpuu pitivät hänet hengissä; ihmeen nähneet vainoojat vapauttivat muutkin. Simeoni kuulee uskon vertauksen. Nälkäinen Juhani kuvittelee sarvista virtaavan puuroa, makkaraa ja piimää.',
    ],
  ],
  scenes: [
    {
      id: 'uusi-pirtti',
      title: 'Neljä nurkkaa',
      place: 'forest',
      lead: 'Tuomas',
      opening:
        'Kevät palauttaa veljekset palopaikalle. Uusi pirtti tehdään suuremmaksi: neljä veljeä sovittaa nurkkia ja kolme nostaa hirsiä.',
      objective:
        'Valitse kaksi veljeä työvuoroon. Oma taito antaa kaksi voimaa, muu työ yhden. Edellinen pari lepää.',
      action: {
        kind: 'crew',
        people: [
          {
            name: 'Aapo',
            skill: 'Salvos',
          },
          {
            name: 'Lauri',
            skill: 'Nosto',
          },
          {
            name: 'Tuomas',
            skill: 'Salvos',
          },
          {
            name: 'Timo',
            skill: 'Nosto',
          },
          {
            name: 'Juhani',
            skill: 'Salvos',
          },
          {
            name: 'Eero',
            skill: 'Nosto',
          },
          {
            name: 'Simeoni',
            skill: 'Salvos',
          },
        ],
        shifts: [
          {
            task: 'Sovita ensimmäinen nurkka.',
            need: 3,
            skill: 'Salvos',
            result: 'Nurkan kolo istuu hirteen.',
          },
          {
            task: 'Nosta seuraava hirsikerta.',
            need: 3,
            skill: 'Nosto',
            result: 'Seinä nousee menetettyä korkeammalle.',
          },
          {
            task: 'Lukitse ylin salvos.',
            need: 3,
            skill: 'Salvos',
            result: 'Pirtti pysyy koossa.',
          },
        ],
      },
      close:
        'Taula-Matin tarinoiden innostamina veljet aikovat sorsajahtiin Kourusuolle. Sinne asti ei ehditä: Lauri tuo viinaa ja sanan karhun tappamasta Viertolan härästä.',
    },
    {
      id: 'hiidenkivi',
      title: 'Aita antaa periksi',
      place: 'rock',
      lead: 'Aapo',
      opening:
        'Timon pyssy pettää jahdissa. Karhu kaatuu Simeonin ja Laurin osumista. Härät ajavat koiria, seitsemän härkää kaatuu ja tilalle vyöryy kolmekymmentäkolme.',
      objective:
        'Vie veljet lammen ja pettävän aidan kautta Hiidenkivelle. Katso seuraavan vuoron vaara.',
      action: {
        kind: 'field',
        rows: ['@..~....1', '.#..~.##.', '..2...~..', '...#.....', '...~...3.'],
        clues: [
          {
            label: 'Lampi',
            found: 'Miehet ja koirat ylittävät veden. Härät eivät jää rannalle.',
          },
          {
            label: 'Aita',
            found: 'Miehet selviävät yli, mutta aita sortuu härkien alta.',
          },
          {
            label: 'Hiidenkivi',
            found: 'Aapo osoittaa kiveä. Kuusi konttia jää maahan; Lauri pitää omansa.',
          },
        ],
        rule: 'danger',
        hazard: 'Härkälauma',
      },
      close:
        'Kaksi kerrallaan valvoo nukkuvia. Koiria ei uhrata. Avunhuudot kantavat Viertolaan, mutta vouti luulee ääntä rajahaltijaksi.',
    },
  ],
};
