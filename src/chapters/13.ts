import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '13',
  title: 'Rauhan kahvit',
  year: 'Syyskuu · tie takaisin Jukolaan',
  tales: [
    [
      'Teerimäen kaksi taloa',
      'Yhdeksään vuoteen veljet eivät ole nähneet Jukolaa. Teerimäeltä näkyvät molemmat kodit ja heidän onnenkivensä. Ainoat alkuperäiset eläinkumppanit ovat harmaantuneet Killi ja Kiiski.',
    ],
    [
      'Tie täynnä arvoituksia',
      'Juhani laulaa ilostaan. Juhani haastaa lukkarin kompakysymyksillä; Eero ja Timo sekaantuvat sanailuun. Viiden leivän ja kalan luvut menevät tahallaan ristiin; Sepeteuksen poikien isän nimi on jo kysymyksessä. Viksarin ja Korkin jutut nostavat sanailun kierroksia.',
    ],
    [
      'Kahvin ennustus',
      'Kaisa muistaa tuliennustuksensa. Hän lukee nyt kahvista ja tulee perheineen muiden jäljessä. Mikon viulu on kääritty Kaisan vanhaan punaiseen huiviin.',
    ],
    [
      'Lukkarin puhe',
      'Lukkari muistelee uhkakuvia Siperiasta ja rosvojoukoista, saapasnahkatornia ja sateenkaarta. Kättely on jäykkää mutta vilpitöntä. Aapo pyytää Hinrikan tanssiin.',
    ],
  ],
  scenes: [
    {
      id: 'kutsut',
      title: 'Jokainen vastaantulija',
      place: 'road',
      lead: 'Tuomas',
      opening:
        'Kyösti vahtii Impivaaraa. Juhani päättää kutsua jokaisen vastaantulijan Jukolan juhlaan. Ensimmäisenä vastassa on lukkari, sitten Rajamäen perhe, lopulta Kolistimen ukko.',
      objective: 'Sovita kutsu siihen, miten vieras muistaa teidät.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Lukkari myöntää olleensa ankara. Mitä apua hän voi nyt tarjota?',
            options: [
              ['Pyydä sovittelijaksi', 'Lukkari lupaa puhua Toukolan miehille.'],
              ['Pyydä uutta kuulustelua', 'Luku on jo opittu. Nyt tarvitaan toinen taito.'],
            ],
            accept: [0],
          },
          {
            prompt: 'Mikko ja Kaisa muistavat Sonnimäen laulun. Miten heitä lähestytään?',
            options: [
              [
                'Tarjoa viululle paikka',
                'Aapo tunnustaa poikien osuuden pilkkaan. Mikko lupaa marssin.',
              ],
              [
                'Tee tilaa rattaille',
                'Koirat pidätetään. Kaisan sanat kuullaan, Mikko löytää viululleen käyttöä.',
              ],
            ],
            accept: [0, 1],
          },
          {
            prompt:
              'Kolistimen ukko ei halua juhlaan. Juhani on jo kauluksessa kiinni. Mitä Tuomas tekee?',
            options: [
              [
                'Pitää kutsusta väkisin kiinni',
                'Pakotettu vieras ei ole sovinnon merkki. Ukko tahtoo linnuilleen.',
              ],
              [
                'Päästää ukon kulkemaan',
                'Tuomas irrottaa otteen. Kutsu sai vastauksen, vaikka vieras jatkaa yksin.',
              ],
            ],
            accept: [1],
          },
        ],
      },
      close:
        'Venla ja hänen äitinsä tulevat marjamatkalta. Kahville saadaan keittäjät. Kotipihalla Juhani tervehtii lantakasaakin.',
    },
    {
      id: 'kahvit',
      title: 'Kahvi seisoo pöydässä',
      place: 'feast',
      lead: 'Aapo',
      opening:
        'Mikko soittaa. Venla suostuu pitämään kätensä Juhanin kädessä, äiti antaa siunauksensa. Ulkona Toukolan pojat vielä epäröivät.',
      objective: 'Kutsu vanhat vastustajat oikeasti mukaan juhlaan.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Kissalan Aapeli ja Kuninkalan Eero seisovat ovella. Kenen kanssa avaat tien?',
            options: [
              ['Lukkarin', 'Lukkari puhuu molempien puolesta. Vanhat vastustajat antavat kättä.'],
              ['Mikon', 'Mikko antaa viulun hetkeksi vaieta. Aapo ja lukkari käyvät portille.'],
            ],
            accept: [0, 1],
          },
          {
            prompt: 'Kättelyn jälkeen huone seisoo vaiti. Mistä juhla käynnistyy?',
            options: [
              ['Uusi sovinnonpuhe', 'Lukkari on jo puhunut. Kahvi jäähtyy ja lattia on tyhjä.'],
              [
                'Hinrika tanssiin',
                'Aapo pyytää Hinrikan parikseen. Mikon soitto täyttää jälleen huoneen.',
              ],
            ],
            accept: [1],
          },
        ],
      },
      close: 'Tällä kertaa samaan pöytään jäävät nekin, jotka ennen käänsivät toisilleen selkänsä.',
    },
  ],
};
