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
              'Tuomas voitti sekä painin että väkikapulan. Timo voittaa Juhanin housujen valahtaessa, mutta häviää uusinnan. Keneltä tanssin sävel?',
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
      id: 'valko',
      title: 'Pilttuun salpa',
      place: 'night',
      lead: 'Lauri',
      opening:
        'Päre putosi lattian olkiin. Liekit nuolevat jo parvea. Ovelta käy veto. Lauri kuulee Valkon kuopivan pilttuuta. Muut ovat jo tulossa ulos.',
      objective:
        'Hae Valko pilttuusta ja kulje sen kanssa ulos. Vältä seuraavaksi leimahtavaa ruutua.',
      action: {
        kind: 'field',
        rows: ['..1..#...', '..~...#..', '@..#~..2.', '..#..~...', '.........'],
        clues: [
          {
            label: 'Pilttuu',
            found: 'Salpa aukeaa. Valko seuraa Lauria palavasta oljesta poispäin.',
          },
          {
            label: 'Ovi',
            found: 'Viimeisetkin elävät pääsevät pihalle. Pirttiä ei voi pelastaa.',
          },
        ],
        rule: 'danger',
        hazard: 'Liekki',
      },
      close:
        'Kissa ja kukko jäävät hiilloksen suojiin. Koirat ovat omilla teillään. Aapon neuvo on lähteä heti Jukolaan.',
    },
    {
      id: 'pakkanen',
      title: 'Seitsemän paitasillaan',
      place: 'winter',
      lead: 'Lauri',
      opening:
        'Kontit ovat varastossa, mutta pakkasta ei voi jäädä odottamaan. Seitsemän veljestä seisoo hangella paidassa ja paljain jaloin. Eero ja Simeoni pääsevät ensin ratsaille.',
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
              'Veljet ryntäävät teljetyn oven läpi. Vuokralaiset luulevat tulijoita ensin rosvoiksi, sitten tarjoavat lämpöä.',
          },
        ],
        rule: 'relay',
      },
      close:
        'Lämmin olut, ruoka ja oljet odottavat. Koirat palaavat jälkiä myöten. Tuomas kertoo Juhanin hengityksen koskeneen sydämeen. Keväällä rakennetaan yhdessä.',
    },
  ],
};
