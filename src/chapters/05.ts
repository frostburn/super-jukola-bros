import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '05',
  title: 'Valkon kulkunen',
  year: 'Kevät · Jukolasta Impivaaraan',
  tales: [
    [
      'Jänis ja kruunupäinen käärme',
      'Pieni jänis lähtee äitinsä luota varoitus korvissaan. Myöhemmin Aapo kertoo ratsumiehestä, joka vie valkoisen käärmekuninkaan kruunun. Kulo pelastaa miehen, hevonen kuolee. Eeron korppi tietää menneet; Aapon mielestä niistäkin voi viisastua.',
    ],
    [
      'Kalpea impi',
      'Aapon tarinassa peikko viettelee neidon ruhtinaan hahmossa. Neito rukoilee kaukaista kirkkoa kohti. Neitoa etsinyt sulhanen kuolee. Sadan vuoden päätyttyä sulhanen palaa kirkastuneena, surmaa peikon ja vie neidon mukanaan.',
    ],
    [
      'Nakkaanko minä?',
      'Kuokkalan ukon nuotiolla ääni pyytää lupaa heittää. Ukko ärähtää myöntävästi: luuranko putoaa tuleen. Juhani muistaa myös Turussa näkemänsä koreat rakastavaiset. Nyt metsässä liikkuu jokin tummempi.',
    ],
  ],
  scenes: [
    {
      id: 'muutto',
      title: 'Kärryt suon yli',
      place: 'forest',
      lead: 'Tuomas',
      opening:
        'Valko vetää kuormaa, mukana kukko, Matti-kissa sekä koirat Killi ja Kiiski. Jukolan katto katoaa näkyvistä. Teerimäellä tarvitaan veljesten hartioita.',
      objective: 'Työnnä kuorma ensin mäen päälle, sitten Sompiosuon yli. Hae uusi työntökulma.',
      action: {
        kind: 'field',
        rows: ['.........', '..#......', '.@$..1...', '...#...2.', '.........'],
        clues: [
          {
            label: 'Teerimäki',
            found: 'Kuorma kevenee mäen harjalla. Valko höristää korviaan.',
          },
          {
            label: 'Sompiosuo',
            found: 'Pyörät nousevat viimeisestä painanteesta. Kaikki eläimet ovat perillä.',
          },
        ],
        rule: 'haul',
      },
      close:
        'Hiilimiilun maja suojaa ensimmäisen yön. Kullekin pirtin nurkalle valitaan vastuunkantaja.',
    },
    {
      id: 'silma',
      title: 'Yksi silmä yössä',
      place: 'night',
      lead: 'Timo',
      opening:
        'Veljet torjuvat Juhanin ehdottaman luolavankilan: varoitusten jälkeen rikkojalle riittää karkotus. Aapon peikkotarinan päätyttyä majan ulkopuolella lähestyy yksisilmäinen olento.',
      objective: 'Kuuntele veljiä ja tunnista tulija yön väistyessä.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Simeoni sanelee manauksen. Miten Juhani vastaa?',
            options: [
              [
                'Toista perässä',
                'Simeoni kuiskaa käskyn väistyä. Juhani kajauttaa sen perässä niin että seinät helisevät. Tulija ei piittaa kummastakaan.',
              ],
              [
                'Kuuntele ulos',
                'Metsä ei vastaa. Kulkunen ei soi. Juhani yhtyy Simeonin sanoihin.',
              ],
            ],
            accept: [0, 1],
          },
          {
            prompt:
              'Kekäleet lentävät, olento karkaa ahon laitaan. Sinne astellaan varovasti. Kenen mutainen kylki siinä näkyy?',
            options: [
              [
                'Valko ilman kulkusta',
                'Oma hevonen! Veljet palaavat nolostuneina nukkumaan. Aamu valkenee.',
              ],
              [
                'Aapon tarinan peikko',
                'Tarinan olennolla on toinen koti. Tämän kyljessä on valjaiden jäljet.',
              ],
            ],
            accept: [0],
          },
        ],
      },
      close: 'Metsään voi rakentaa talon. Omat pelot osaavat sinne tien jo ennen asukkaita.',
    },
  ],
};
