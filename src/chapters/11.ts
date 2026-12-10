import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '11',
  title: 'Nuorin opettajaksi',
  year: 'Viertolan tie · talvea vasten',
  tales: [
    [
      'Kruunun harmaa',
      'Simeoni miettii Inkeriä, Timo Pietaria ja Eero purjelaivaa Englantiin. Aapo ehdottaa Heinolan pataljoonaa ja kuutta palvelusvuotta. Paperitkin unohtuvat kiireessä.',
    ],
    [
      'Kolme päivää',
      'Lauri katsoo nimismiehen kulkusuuntaa ja saattueen pienuutta. Eero jättää oven säppiin pistämättä. Kolmeen päivään ei tule vangitsijaa. Kyöstiltä saadaan lopulta tieto, johon kaikki uskovat.',
    ],
    [
      'Viimeinen ensimmäisenä',
      'Nuorin johtaa nyt kuoroa. Eero ei malta olla pilkkaamatta Juhania. Isommat rankaisevat opettajaa ruumiillisesti. Tyly oppitunti jatkuu; kärsivällisyys kasvaa hitaammin kuin kirjaimet.',
    ],
    [
      'Paavon häpeä',
      'Juhani muistaa Jaakkolan Paavon. Morsian näki Paavoa kuritettavan lukupöydän alla ja pyörtyi. Juhanille lukemisen vaikeudessa on yhä saman häpeän maku.',
    ],
  ],
  scenes: [
    {
      id: 'nimismies',
      title: 'Kruunun harmaa takki',
      place: 'road',
      lead: 'Aapo',
      opening:
        'Tammiston kahakan jälkeen veljet pelkäävät tappaneensa jonkun. He lähtevät värväytymään sotaväkeen. Tiellä tulee vastaan nimismies.',
      objective: 'Kuuntele todistajia ja päätä, milloin uskaltaa palata arkeen.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Juhani kysyy suoraan kuolleista. Mitä nimismies vastaa?',
            options: [
              [
                'Kuunnelkaa loppuun',
                'Ei kukaan kuollut. Nimismies on jo saanut toukolaiset luopumaan syytteestä.',
              ],
              [
                'Kääntykää pakoon',
                'Nimismies ei ole tullut väijymään. Hänellä on mukanaan vain jahtivouti.',
              ],
            ],
            accept: [0],
          },
          {
            prompt: 'Kotona sana yhä epäilyttää. Kenen havainto auttaisi?',
            options: [
              [
                'Eeron vahtisuunnitelma',
                'Ovi jää auki. Kolme vuorokautta piilossa vahvistaa ettei ketään tule.',
              ],
              [
                'Aapon tietolähteet',
                'Aapo lähtee kylälle. Kyösti, joka ei naura eikä valehtele, vahvistaa uutisen.',
              ],
            ],
            accept: [0, 1],
          },
        ],
      },
      close:
        'Kolmen päivän vartion ja Aapon kylämatkan jälkeen sotilastakki saa jäädä. Aapo kertoo, mitä rovasti sanoi Härkämäelle: oppisivatpa veljet lukemaan. Riista vähenee. Nyt veljet tahtovat sekä pellon että aapisen.',
    },
    {
      id: 'opettaja',
      title: 'Nuorin pöydän päässä',
      place: 'farm',
      lead: 'Eero',
      opening:
        'Jahtivouti opettaa Eeroa arkena, viikonloppuna hän käy kotona. Joululta hän osaa jo aapisen ja vähäkatekismuksen. Nyt oppilaina ovat isoveljet.',
      objective: 'Auta Juhania löytämään tavujen järjestys ja aloittamaan alusta.',
      action: {
        kind: 'letters',
        tasks: [
          {
            cue: 'Juhani näkee sanan AAPINEN. Sano tavut rauhassa.',
            pieces: ['NEN', 'AA', 'PI'],
            answer: ['AA', 'PI', 'NEN'],
            reply: 'Juhani pyytää vielä uuden alun.',
          },
          {
            cue: 'Kokoa sana VELI. Anna veljen lukea loppuun.',
            pieces: ['LI', 'VE', 'VI'],
            answer: ['VE', 'LI'],
            reply: 'Kerrankin vastaus kuuluu loppuun ilman välihuutoa.',
          },
        ],
      },
      close:
        'Opetus ei silti ala sovussa. Eeron pilkka ja veljien kova rangaistus rikkovat illan. Vasta myöhemmin pöydän ympärille tulee rauha.',
    },
  ],
};
