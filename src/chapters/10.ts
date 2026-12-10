import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '10',
  title: 'Väärä kirkkopäivä',
  year: 'Elonkorjuu · Hämeenlinnan matkan jälkeen',
  tales: [
    [
      'Kiehuva pannu',
      'Hyvä sato ja velan helpottuminen vaihtuvat viinankeittoon. Lauri muistaa kiven eikä ryhdy juomaan. Muut menettävät päiviltä nimensä.',
    ],
    [
      'Nahkatorni kuussa',
      'Simeoni kertoo nähneensä matkallaan itse paholaisen. Kuussa seisoo saapasnahasta tehty torni. Veljekset kuulevat hänen varoituksensa hädässä olevan miehen kertomuksena.',
    ],
    [
      'Laurin kiekko',
      'Raittiina pysynyt Lauri kertoo nyt myös oman aiemman unensa. Hän oli myyrä puussa, ja rovasti ja veljet löivät aapista kiekkona. Myrsky hajotti koko pelin.',
    ],
    [
      'Sika lätäkössä',
      'Aapon kertomuksessa sika kadehtii kirkkoon kulkevia ihmisiä. Se kiskoo humalaisen kauluksesta ylös vedestä ja säikähtää itsekin pelastamansa miehen surkeaa tilaa. Veljet kuulevat jutussa oman varoituksensa.',
    ],
  ],
  scenes: [
    {
      id: 'sato',
      title: 'Neljäkymmentä taljaa',
      place: 'field',
      lead: 'Aapo',
      opening:
        'Kaski antaa ruista. Sillä saadaan maksuun noin puolet härkävelasta. Viertolan kanssa on sovittava lopusta ennen kuin viljan tuomasta vapaudesta voi iloita.',
      objective: 'Kokoa sovinto sadosta, käyttöoikeudesta ja tarvikkeista.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt:
              'Viertolan isäntä tarvitsee myös kauraa ja rakennuspuuta. Minkä voit luovuttaa?',
            options: [
              [
                'Yhden kaurasadon ja hirsiä',
                'Isäntä saa käyttää kaskea kerran kauralle, saa riihipuut ja neljäkymmentä häräntaljaa.',
              ],
              ['Koko Impivaaran', 'Kodista ei tarvitse luopua. Kaski voi antaa vielä kauraa.'],
            ],
            accept: [0],
          },
        ],
      },
      close:
        'Velka selviää, mutta viinapannu käy. Vain Lauri pysyy erossa juomasta. Simeonin ja Eeron kaupunginmatka vie rahat, ja Simeoni katoaa.',
    },
    {
      id: 'simeoni',
      title: 'Ääni kuusen alta',
      place: 'forest',
      lead: 'Juhani',
      opening:
        'Simeoni on poissa. Veljet haravoivat metsää, kukin omalla suunnallaan. Juhani pysähtyy kuuntelemaan yksinäistä ääntä.',
      objective: 'Etsi kuusi ja nouse sen jälkeen torvensoittoon sopivalle paikalle.',
      action: {
        kind: 'field',
        rows: ['....#...2', '.@.#..#..', '...1.....', '.....#...', '..#......'],
        clues: [
          {
            label: 'Kuusi',
            found: 'Simeoni vastaa kuusen alta. Juhani saa veljensä nousemaan.',
          },
          {
            label: 'Torvi',
            found: 'Koivutorven ääni kantaa kolmannella puhalluksella. Veljet löytävät toisensa.',
          },
        ],
      },
      close:
        'Simeoni kertoo kuusta ja saapasnahkatornista. Juhani ja Timo rikkovat viinapannun. Veljet lähtevät kirkkoon varmoina siitä, että on sunnuntai.',
    },
    {
      id: 'tammisto',
      title: 'Kirjat kivelle',
      place: 'road',
      lead: 'Simeoni',
      opening:
        'Kirkkomatkalla veljet pysähtyvät Tammiston huutokauppaan. Onkin maanantai. Toukolaiset pilkkaavat heidän kahdeksatta viikonpäiväänsä, ja veljet hyökkäävät ensin. Pihalla kolme miestä ympäröi Aapon.',
      objective: 'Laske kirjat kivelle ja etsi Aapo ennen kuin väki sulkee tien.',
      action: {
        kind: 'field',
        rows: ['@...1..#.', '..~.#....', '.#..~.2..', '...~...#.', '.........'],
        clues: [
          {
            label: 'Kirjakivi',
            found: 'Kirjat jäävät kiven päälle. Kädet vapautuvat.',
          },
          {
            label: 'Aapo',
            found: 'Simeoni auttaa veljeään. Tammiston Kyösti kääntää tappelun kulun.',
          },
        ],
        rule: 'danger',
        hazard: 'Väkijoukko',
      },
      close:
        'Kylän tie hiljenee. Voiton sijaan Impivaarassa odottaa pelko siitä, mitä käräjillä kuullaan.',
    },
  ],
};
