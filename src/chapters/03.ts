import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '03',
  title: 'Lukittu ovi',
  year: 'Kirkonkylä · kaksi päivää myöhemmin',
  tales: [
    [
      'Rajamäen rykmentti',
      'Juhani, Timo ja Eero laulavat kiertävistä Mikosta ja Kaisasta ivallisemmin kuin äsken laulettiin heistä itsestään. Kaisa puolustaa työtään ja ennustaa poikien saunan ja pirtin palavan. Kivi lentää ohi. Lapset istuvat rattailla.',
    ],
    [
      'Kettu ja neljä tuulta',
      'Aapon tarinassa kettu huijaa karhun kuoppaan ja ratsastaa ilveksen selässä kuuseen. Pohjoistuuli kaataa puun: kettu putoaa karhun syliin. Timo huomauttaa, etteivät ketut puhu.',
    ],
    [
      'Kiven neljä tähteä',
      'Aapo kertoo herrasta, joka surmasi tytärpuolensa ja tämän rakastetun sekä itsensä. Salama piirsi hahmot kiveen. Kirkonkellot saavat kiven valittamaan. Kerran sen soitto iloitsisi surmaajan anteeksiannosta ja samalla ilmoittaisi viimeisen tuomion tulon. Siksi oikeat kellot säikäyttävät nukkujat.',
    ],
  ],
  scenes: [
    {
      id: 'koulu',
      title: 'Lukkarin penkki',
      place: 'farm',
      lead: 'Eero',
      opening:
        'Kaksi päivää lukkarin luona. Eero tapailee jo tavuja. Juhani ja Timo seisovat nurkassa, vatsa tyhjänä.',
      objective: 'Kokoa Eeron lukema sana tavuista.',
      action: {
        kind: 'letters',
        tasks: [
          {
            cue: 'Aapisen kannessa komeilee KUKKO.',
            pieces: ['KO', 'KU', 'KUK'],
            answer: ['KUK', 'KO'],
            reply: 'Eero pääsee sanan loppuun. Lukkarin ankaruus ei auta muita samaan tahtiin.',
          },
        ],
      },
      close:
        'Piika tuo eväspussit. Ovi teljetään taas ulkoa; Eero panee sen vielä sisäpuolelta hakaan.',
    },
    {
      id: 'ikkuna',
      title: 'Ikkunan kautta',
      place: 'farm',
      lead: 'Juhani',
      opening: 'Ovi on salvassa. Ikkuna erottaa pihan tuvasta, ja veljillä on eväspussi.',
      objective: 'Siirrä eväspussi ikkunalle. Työnnä sitä viereisestä ruudusta ja vahvista E:llä.',
      action: {
        kind: 'field',
        rows: ['.........', '..#...#..', '.@$...1..', '....#....', '.........'],
        clues: [
          {
            label: 'Ikkuna',
            found: 'Juhani lyö pussilla ikkunan rikki. Seitsemän veljestä kiipeää pihalle.',
          },
        ],
        rule: 'haul',
      },
      close:
        'Tuomas estää Juhania palaamasta kostamaan. Sonnimäellä pojat pilkkaavat Rajamäen väkeä laululla.',
    },
    {
      id: 'kellot',
      title: 'Kellot yössä',
      place: 'night',
      lead: 'Aapo',
      opening:
        'Tuomas pysäyttää Eeron vastakiven: Rajamäen lapset istuvat rattailla. Illalla Aapo kertoo kivestä, joka valittaa kirkonkellojen soidessa. Yöllä soi oikea kello ja taivas palaa.',
      objective: 'Etsi hälytykselle selitys ennen kuin koko leiri joutuu kauhun valtaan.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Punainen valo pysyy samassa kohdassa. Mitä Eero erottaa?',
            options: [
              ['Pappilan riihen', 'Salama sytytti riihen. Kellot hälyttävät sammuttajia.'],
              ['Maailman lopun', 'Simeoni kuulee tuomion. Mutta mistä savu nousee?'],
            ],
            accept: [0],
          },
        ],
      },
      close:
        'Juhani siunaa nyt niin lukkarin kuin Mikon ja Kaisankin. Kulomäen kuusen suojasta kuljetaan Tammiston Kyöstin yösijalle.',
    },
  ],
};
