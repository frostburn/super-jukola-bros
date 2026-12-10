import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '06',
  title: 'Jouluyön pakomatka',
  year: 'Jouluaatto · ensimmäinen pirtti',
  tales: [
    [
      'Susi portailla',
      'Timo laskeutuu sudenkuoppaan ja jättää tikapuut sinne. Susi kiipeää ylös. Veljet ajavat Timon pois, mutta Juhani kutsuu hänet kotiin ennen iltaa.',
    ],
    [
      'Jussin tanssi',
      'Eero laulaa markkinoista, mustasta härästä, hiekkaan kirjoittavasta Iitasta ja rautaa kantavasta pojasta. Juhani tanssii, kukkokin vastaa. Vain Karja-Matin häissä Juhani on ennen tanssinut.',
    ],
    [
      'Talviyön kulkijat',
      'Kolme rekiseuruetta näkee paitasillaan juoksevat hahmot. Peikkoja! Niin tie näyttää toiselta puolelta. Kissa ja kukko jäivät hiilloksen luo, koirat olivat ilveksen jäljillä.',
    ],
  ],
  scenes: [
    {
      id: 'joulu',
      title: 'Oljet lattialla',
      place: 'feast',
      lead: 'Juhani',
      opening:
        'Pirtti on valmis. Valkolla on pilttuu ja veljillä yhteinen parvi. Jouluksi tuodaan oljet, seitsemän reikäleipää ja äidin ohjeella tehtyä olutta.',
      objective: 'Ohjaa joululeikkiä niin, että kuje kuuluu ja voimien ero näkyy.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Juhani haastaa Tuomaan. Miten koetellaan veljesten voimaa?',
            options: [
              ['Painilla', 'Tuomas seisoo kuin tammi. Juhani joutuu permannolle.'],
              ['Väkikapulalla', 'Tuomas kiskaisee kapulan. Juhani tahtoo heti uuden koitoksen.'],
            ],
            accept: [0, 1],
          },
          {
            prompt:
              'Timo pääsee voitolle kun Juhanin housut valahtavat. Uusintaottelun jälkeen Juhani tarjoaa olutta. Keneltä tanssin sävel?',
            options: [
              ['Eerolta', 'Jussi tanssii Eeron laulun tahdissa. Jouluoljet kahisevat.'],
              ['Laurilta', 'Lauri pitää jo painista tarpeekseen. Eero avaa suunsa.'],
            ],
            accept: [0, 1],
          },
        ],
      },
      close:
        'Parvella Juhani käskee kaataa olutta kiukaalle. Eero tottelee Tuomaan kiellosta huolimatta. Kahakassa palava päre putoaa olkiin.',
    },
    {
      id: 'pakkanen',
      title: 'Seitsemän paitasillaan',
      place: 'winter',
      lead: 'Lauri',
      opening:
        'Viimeisenä Lauri taluttaa Valkon ulos palavasta pirtistä. Varastossa ovat kontit, mutta pakkasta ei voi jäädä odottamaan. Eero ja Simeoni pääsevät ensin ratsaille.',
      objective:
        'Vie joukko Jukolaan. Vaihda ratsastajia E:llä ennen kuudetta askelta. Tutki etapit.',
      action: {
        kind: 'field',
        rows: ['@...#...3', '.#1...#..', '...#.2...', '.....#...', '..#......'],
        clues: [
          {
            label: 'Sompiosuo',
            found: 'Ensimmäinen vaihto. Juoksijat vaihtuvat ratsastajiksi.',
          },
          {
            label: 'Kiljava',
            found: 'Sudet lähestyvät. Tuomas jää Laurin kanssa suojaamaan muita, ja lauma erkanee.',
          },
          {
            label: 'Jukola',
            found:
              'Pohjanpellon takaa näkyy talo. Nahkapeitturin perhe avaa oven säikähdyksen jälkeen.',
          },
        ],
        rule: 'relay',
      },
      close:
        'Lämmin olut, ruoka ja oljet odottavat. Koirat palaavat jälkiä myöten. Tuomas kertoo Juhanin hengityksen koskeneen sydämeen. Keväällä rakennetaan yhdessä.',
    },
  ],
};
