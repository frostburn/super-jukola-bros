import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '04',
  title: 'Kymmenen vuoden sopimus',
  year: 'Jukola · syksystä kevättalveen',
  tales: [
    [
      'Kaksi paloa',
      'Kotimatkalla parikymmentä toukolaista väijyi Jukolan väkeä. Mustelmia hoidetaan vanhassa saunassa. Juhanin pyynnöstä Timo heittää yhä löylyä. Sauna palaa yöllä veljesten näkemättä.',
    ],
    [
      'Kuoppa ja hiilimiilu',
      'Juhani kuvittelee itsensä vainotuksi ja punnitsee vapautta suojan hintaa vasten. Tuleva metsäasunto vaatii jo talvella työtä. Rokulia ei voi pitää kevääseen.',
    ],
  ],
  scenes: [
    {
      id: 'makela',
      title: 'Lautamies ovella',
      place: 'farm',
      lead: 'Aapo',
      opening:
        'Haavoja nuollaan Toukolan väijytyksen jälkeen. Vanha sauna on palanut. Lautamies Mäkelä tuo rovastin sanan: lukekaa tai jalkapuu odottaa.',
      objective: 'Hanki veljille aikaa ja sovi talon hoidosta.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Mäkelä odottaa vastausta lukkarilta karkaamiseen. Mitä voi luvata nyt?',
            options: [
              [
                'Uusi opettaja',
                'Juhani lupaa kysyä apua Männistöstä. Mäkelä vie sanan rovastille ja kehottaa pyytämään anteeksi.',
              ],
              [
                'Metsään tänään',
                'Päämäärä ei vastaa rovastin kysymykseen. Tarvitaan myös lukusuunnitelma.',
              ],
            ],
            accept: [0],
          },
          {
            prompt:
              'Mäkelän lähdettyä Juhani myöntää pelanneensa aikaa. Aapo epäilee metsään lähtöä mutta taipuu. Millä ehdoilla nahkapeitturi kunnostaisi Jukolan?',
            options: [
              ['Vuokra heti täytenä', 'Sauna puuttuu ja talo on päässyt rappiolle.'],
              [
                'Kolme vapaavuotta',
                'Sen jälkeen maksetaan seitsemän ruistynnyriä vuodessa. Vuokra kestää kaikkiaan kymmenen vuotta.',
              ],
            ],
            accept: [1],
          },
        ],
      },
      close:
        'Vuokralainen rakentaa saunan. Pohjoiset maat ja laillinen pyynti jäävät veljille. Kaikki seitsemän hyväksyvät ehdot.',
    },
    {
      id: 'hirsi',
      title: 'Kivi nurkan alle',
      place: 'winter',
      lead: 'Lauri',
      opening:
        'Talvi kuluu enimmäkseen hiilimiilun majassa. Ennen muuttoa tarvitaan puuta ja perustuskiviä. Lauri katsoo jo tulevan pirtin nurkkaa.',
      objective:
        'Työnnä perustuskivi pirtin tulevalle nurkalle. Kierrä sen taakse vaihtaaksesi suuntaa.',
      action: {
        kind: 'field',
        rows: ['.........', '....#....', '.@$......', '...#..1..', '.........'],
        clues: [
          {
            label: 'Perustus',
            found: 'Kivi vierii nurkan kohdalle. Hirret saavat vielä kuivua.',
          },
        ],
        rule: 'haul',
      },
      close: 'Keväthangille jää kivijalka odottamaan. Jukolan talon arki siirtyy vuokralaiselle.',
    },
  ],
};
