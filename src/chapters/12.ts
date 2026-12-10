import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '12',
  title: 'Kultainen kesä',
  year: 'Sompiosuo · työn vuodet',
  tales: [
    [
      'Halla ja nälkä',
      'Ensimmäinen ruis paleltuu, vaikka riihi odottaa. Osaksi ojitetulta suolta halla käy vielä toistamiseen. Nälkätalvena Eero ehdottaa viimeistä pyyntiretkeä ja tarvittaessa leivän ja herneiden lainaamista. Kuokkalan karhut ja keväinen kala kantavat kesään.',
    ],
    [
      'Lukupöydän ääressä',
      'Lauri selvittää aapisen ensin. Juhani osaa lukea näkyvää tekstiä, mutta uskontunnustus on vaikea oppia ulkoa. Halko lentää, mies palaa pöytään. Lopulta jokainen osaa.',
    ],
    [
      'Seitsemän kirjaa',
      'Rauhallinen rovasti kiittää Lauria Toukolan parhaaksi lukijaksi. Ehtoolliselta kukin tuo nahkakantisen Uuden testamentin. Kyösti on hoitanut karjan. He lukevat hiljaa, omasta tahdostaan.',
    ],
    [
      'Aapon kiitos',
      'Aapo puhuu avioliitosta ja muistelee isoisän tarinaa kahdesta talosta. Toisessa lapset saivat leivälle kaksin verroin voita; ukko päätteli tästä, miksi toinen talo köyhtyi. Juhani kiittää Aapoa kaikesta ohjauksesta. Kehuttu tahtoo mieluummin viedä merrat järveen. Simeoni ja Timo jäävät lypsylle.',
    ],
  ],
  scenes: [
    {
      id: 'ojat',
      title: 'Vesi pois suolta',
      place: 'field',
      lead: 'Aapo',
      opening:
        'Tuomas kylvää kolme tynnyriä ruista. Halla vie sadon. Ensimmäiset ojat kuivattavat vain osan suosta, ja toinenkin sato menetetään. Nyt haarojen on yllettävä koko Sompiosuolle.',
      objective: 'Yhdistä haarat pääojaan ja johda vesi ulos.',
      action: {
        kind: 'ditches',
        tiles: [2, 2, 8, 5, 15, 5, 2, 8, 8],
        plots: [1, 7],
        result:
          'Vesi pääsee molemmista haaroista pääojaan ja lasku-uomaan. Sompiosuo muuttuu niityksi.',
      },
      close:
        'Nälkäisen talven yli auttaa viimeinen metsäretki. Seuraa kalakevät ja kultainen kesä: viljaa riittää, samoin heinää karjalle.',
    },
    {
      id: 'anteeksi',
      title: 'Saatava ilman hintaa',
      place: 'farm',
      lead: 'Juhani',
      opening:
        'Veljet ovat käyneet ehtoollisella ja palanneet kukin oma kirja kädessään. Pirtissä on kolme ikkunaa ja navetassa kymmenen nautaa. Nahkapeitturi saa myllärin paikan ja haluaisi luovuttaa Jukolan. Vuokrat ovat maksamatta.',
      objective: 'Punnitse velkaa ja järjestä tulevat työt.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt:
              'Vuokralaisen vaimo sairastaa, lapset tarvitsevat elatuksen. Mitä tietoa Juhani kaipaa päätökseensä?',
            options: [
              ['Perheen toimeentulon', 'Juhani antaa koko vuokravelan anteeksi.'],
              ['Myllyn tuoton', 'Mylly on perheen uusi elanto. Juhani luopuu saatavastaan.'],
            ],
            accept: [0, 1],
          },
          {
            prompt: 'Kaksi taloa tarvitsee työväkeä. Miten kootaan suuri talkoo?',
            options: [
              [
                'Jokainen pysyy rajallaan',
                'Pienet työt onnistuvat erillään, mutta kireä heinäaika tarvitsee kaikki.',
              ],
              [
                'Kolme ja neljä, kiireessä seitsemän',
                'Aapo ehdottaa kolmea Impivaaraan, neljää Jukolaan ja raskaimpiin töihin kaikkia.',
              ],
            ],
            accept: [1],
          },
        ],
      },
      close:
        'Keskustelun jälkeen lähdetään laskemaan mertoja. Syyskuussa katsotaan vanhaa kotia omin silmin.',
    },
  ],
};
