import { field, voices, reply, type Chapter } from '../story';
export const chapter: Chapter = {
  id: '01',
  title: 'Savua suon laidalla',
  year: 'Jukola · lapsuus ja nuoruus',
  tales: [
    [
      'Juhanin laulu',
      'Ojan takanakin on ennen eletty. Juhani laulaa leirissä niin huolettomasti, että juuri hänen äänensä paljastaa veljesten piilopaikan.',
    ],
    [
      'Kiekko ja karttu',
      'Poikien kiekko lentää tiellä, joskus päin omaa otsaa. Talvella hiki kuivuu uunin päällä. Äidin kuoltua talo ei enää elä heidän leikeistään.',
    ],
  ],
  scenes: [
    field(
      'savu',
      'Kuusi karkulaista',
      'forest',
      'Äiti',
      'Männistön muorin munat ovat kadonneet ja kuusi poikaa niiden mukana. Pienin, Eero, jäi kotiin. Toisena etsintäpäivänä äiti nousee jahtivoudin väen kanssa mäelle.',
      'Etsi kolme jälkeä järjestyksessä. Kulje metsässä ja tutki jälkeä sen kohdalla.',
      ['@..#...2.', '.#.1.#...', '...#..#..', '.#....#..', '...#...3.'],
      [
        ['Savu', 'Mäeltä näkyy sininen savupatsas. Tuuli tuo laulun metsän takaa.'],
        ['Laulu', 'Juhani! Äiti tuntee äänen. Sen jälkeen kuuluu Tuomaan kivien kumahdus.'],
        [
          'Leiri',
          'Lauri muovaa savikarjaa, Simeoni paistaa teertä. Aapo ja Timo vahtivat nauriita. Kaikki kuusi ovat elossa.',
        ],
      ],
      'Äiti toruu poikia kotiin asti. Kun leipä ja silakka katoavat nälkäisiin suihin, hän pyyhkii poskensa salaa.',
      { rule: 'track' },
    ),
    voices(
      'tupa',
      'Kuka pitää taloa?',
      'farm',
      'Aapo',
      'Vuodet kuluvat. Isä kuoli karhujahdissa, äitikin on poissa. Seitsemällä veljellä on talo, vero ja rovastin lukukäsky. Lauri vuokraisi Jukolan kymmeneksi vuodeksi ja lähtisi Impivaaraan. Aapo haluaisi vielä pysyä kotona.',
      'Anna tuvassa puheenvuoro sille, jonka suunnitelma vastaa huoleen.',
      [
        reply(
          'Pelto jää kesannolle. Kuka tahtoo järjestää työn kotona?',
          [
            ['Lauri', 'Lauri katsoo metsään. Kymmenen vuoden päästä voisi palata.'],
            ['Aapo', 'Aapo jakaisi viljelysmaat ja työt. Vanhat torpparit saisivat jäädä.'],
          ],
          1,
        ),
        reply(
          'Kuusikin kosijaa tahtoisi Venlan. Kenen on lopulta saatava valita?',
          [
            [
              'Vanhimman veljen',
              'Juhani tarttuu jo halkoon. Tuomas ei suostu syntymäjärjestykseen.',
            ],
            ['Venlan itsensä', 'Aapo saa halot alas. Venla saa vastata omin sanoin.'],
          ],
          1,
        ),
      ],
      'Lauri ja Tuomas estävät Eeron selkäsaunan. Ensimmäiseksi veljekset päättävät hankkia aapiset Hämeenlinnasta. Metsä saa odottaa.',
    ),
  ],
};
