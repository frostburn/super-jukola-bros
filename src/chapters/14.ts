import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '14',
  title: 'Jouluaamun valo',
  year: 'Myöhemmät vuodet · seitsemän veljeä, kuusi kotipiiriä',
  tales: [
    [
      'Jukolan jako',
      'Juhani ja Aapo saavat Jukolan puolikkaat; Tuomas ja Lauri jakavat Impivaaran. Kekkuri ja Vuohenkalma annetaan Timon ja Eeron perheille eliniäksi ilman vuokraa. Simeoni jää omasta tahdostaan Juhanin luo.',
    ],
    [
      'Kahvi ja heinäsade',
      'Juhani moittii kahvia ja tuo kaupungista Venlalle kahvia ja sokeria. Hän puolustaa vaimoaan ulkopuolisilta ja siunaa salaa toisen tyttärensä. Heinäsateessa hän kiroaa ääneen. Anna rukoilee hänen puolestaan, ja Juhani hakee rovastilta nuhteet ja lohdutuksen.',
    ],
    [
      'Simeonin olkivuode',
      'Toisena jouluna Simeoni hoitaa Juhanin kahta vanhinta tytärtä. Hän säästää valoa ja ruokaa, mutta lähellä pientä Venlaa itaruus heltyy. Leipälapion veistäjä neuvoo käyttämään sianlihaa säästeliäästi ja muistaa Kallen, joka keitti omat hautajaisjuomansa.',
    ],
    [
      'Kaksi jälkienlukijaa',
      'Lauri löytää veistetyt ketunjalat ja saa niistä tuen loukattuaan jalkansa. Kolistimen ukko näkee vain jäljet. Häntä askarruttaa loppuun asti mies, jolla näyttää olleen yksijalkainen koira.',
    ],
    [
      'Ullan kirkkomatka',
      'Ennen ehtoollista Ulla pyytää anteeksi palvelijoilta ja paimenpojalta asti. Timo laskee leikillään vaimolleen yhä korkeamman hinnan, Kaape kätkee hymynsä.',
    ],
    [
      'Annan laulu',
      'Kesäsunnuntaina Anna kyselee lapselta, kuinka tämä löysi kotitien. Huoli kääntyy lauluksi Tuonelan lehdosta: sinne piirtyy kehto ja rauhallinen karja. Jouluna samasta äänestä kuuluu aivan toinen laulu.',
    ],
    [
      'Aapon lääkärikirja',
      'Aapo tutkii vanhaa lääkärikirjaa. Tervakoskelta asti saapuu räsykauppiaan vaimo, jota toistuva painajainen vaivaa. Neuvoa haetaan Aapo-Jukolasta myös lain ulkopuolella.',
    ],
  ],
  scenes: [
    {
      id: 'jukolat',
      title: 'Kaksi ovea Jukolassa',
      place: 'farm',
      lead: 'Aapo',
      opening:
        'Juhanin ja Venlan pöydässä elää myös naimaton Simeoni. Naapurissa Aapo ja Konkkalan Hinrika hoitavat toista Jukolaa. Lautamiehen työssä Aapo kuuntelee riidan molemmat puolet, kotona neuvoo piikaakin lakaisemaan.',
      objective: 'Auta veljeä hädässä ja anna kummankin talon vastata omalla tavallaan.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt:
              'Simeonin raittiusvala murtuu. Epätoivoinen mies löytyy ajoissa, ja Juhani pelastaa hänet. Kenet hän hakee rinnalleen?',
            options: [
              [
                'Aapon istumaan vierelle',
                'Aapo tahtoo käyttää sanan voimaa. Kolme veljeä istuu yhdessä; toivo palaa.',
              ],
              [
                'Palvelusväen tuomitsemaan',
                'Häpeä painaa jo tarpeeksi. Nyt tarvitaan seuraa ja apua.',
              ],
            ],
            accept: [0],
          },
          {
            prompt: 'Toisena päivänä naapurit riitelevät rajasta. Kuinka lautamies aloittaa?',
            options: [
              [
                'Kuule kumpaakin',
                'Hinrika tuntee miehensä: pitkä puhe seuraa vasta kuuntelemisen jälkeen.',
              ],
              ['Päätä kovaäänisemmän hyväksi', 'Pelkkä äänen kantavuus ei ratkaise rajaa.'],
            ],
            accept: [0],
          },
        ],
      },
      close:
        'Simeoni lukee Juhanilta saamaansa Raamattua. Juhani oppii elämään kiivaankin luontonsa kanssa. Aapo-Jukolan ovi pysyy avoinna neuvoa tarvitsevalle.',
    },
    {
      id: 'yli-impivaara',
      title: 'Yli-Impivaaran pöytä',
      place: 'farm',
      lead: 'Tuomas',
      opening:
        'Tuomas ja Härkämäen ainoa tytär kasvattavat poikiensa rinnalla kahta turvatonta tyttöä. Ovella on jälleen kulkija.',
      objective: 'Järjestä tulijalle paikka talossa.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Vieras kertoo onnettomuudestaan. Mitä haet ensin?',
            options: [
              ['Lisäkulhon', 'Tuomas siirtää penkkiä ja kattaa yhden paikan lisää.'],
              ['Kuivan nutun', 'Kulkija pääsee lämmittelemään. Tuomas tarjoaa myös aterian.'],
            ],
            accept: [0, 1],
          },
        ],
      },
      close:
        'Avun syytä ei kuulustella. Tuomaan elämä kulkee kuin tyyni virta. Laurin talo on idempänä.',
    },
    {
      id: 'laurila',
      title: 'Ketun jalat',
      place: 'forest',
      lead: 'Lauri',
      opening:
        'Laurilan isäntä on nainut toisen Kuokkalan kaksosista. Metsästä hän kantaa puutöihin sopivia muotoja. Kerran hän ajaa samalla leveäniskaista Hälliä edellään kotiin. Nyt miehen jälki vaihtuu kesken polun ketunjäljeksi.',
      objective: 'Seuraa jäljen vaihtumista ja etsi loukatulle jalalle tuki.',
      action: {
        kind: 'field',
        rows: ['..1..#...', '@..#...2.', '..#......', '....#....', '.........'],
        clues: [
          {
            label: 'Jäljen vaihto',
            found: 'Samasta kohdasta lähtee ketun jälki. Noituudeksiko tämä pitäisi nimetä?',
          },
          {
            label: 'Puutuki',
            found: 'Veistetyt ketunjalat! Lauri ratkaisee arvoituksen ja ottaa toisen kepikseen.',
          },
        ],
      },
      close:
        'Kolistimen ukko seuraa myöhemmin Laurin jälkeä. Miehen mukana on kulkenut muka yksijalkainen koira. Tätä arvoitusta ukko ei ratkaise.',
    },
    {
      id: 'kekkuri',
      title: 'Lyhty heinävintillä',
      place: 'night',
      lead: 'Ulla',
      opening:
        'Timolle kuuluu Kekkuri. Hänen vaimonsa Ulla on Laurin vaimon kaksoissisar. Kekrin juomingista palaava Timo tuo sovinnoksi sylin puita, pikku Jooseppi avaa oven. Riidan jälkeen Timo häipyy.',
      objective: 'Kulje Taavan kanssa lyhdyn valossa tallille ja etsi Timo.',
      action: {
        kind: 'field',
        rows: ['..#..2...', '...#...#.', '.@..1....', '.#....#..', '.........'],
        clues: [
          {
            label: 'Talli',
            found:
              'Hevoset on ruokittu. Ulla pelkää saunaa, jossa Iisakki äskettäin kuoli. Siksi hän herätti Taavan seurakseen.',
          },
          {
            label: 'Heinävintti',
            found: 'Oljet rahisevat. Timo nukkuu vintillä. Ulla kutsuu miehensä kotiin.',
          },
        ],
      },
      close: 'Timo ja Ulla puhuvat riidasta. Toisen kerran kirkkoon ajetaan yhdessä auringossa.',
    },
    {
      id: 'vuohenkalma',
      title: 'Laulu sunnuntaina',
      place: 'field',
      lead: 'Eero',
      opening:
        'Vuohenkalman Eero on jahtivouti. Hän kirjoittaa paikkakunnan uutisia Turkuun ja auttaa perustamaan koulun. Kotona Seunalan Anna istuu lapsi sylissään ja laulaa Tuonen lehdosta.',
      objective: 'Anna laululle aikaa ja palaa sitten lapsen luo.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Eero pysähtyy kynnykselle. Mitä ääntä hän kuuntelee?',
            options: [
              [
                'Annan kehtolaulua',
                'Äidin pelko lapsensa tulevaisuudesta kuuluu lempeän sävelen läpi.',
              ],
              [
                'Pihan hiljaisuutta',
                'Työt saavat levätä sunnuntaina. Hiljaisuudessa kantaa Annan ääni.',
              ],
            ],
            accept: [0, 1],
          },
          {
            prompt: 'Anna laskee lapsen Eeron polville. Miten Eero jää hänen luokseen?',
            options: [
              ['Kiedo käsi Annan ympärille', 'Anna itkee. Eero vetää vaimonsa lähelleen.'],
              ['Hae sanomalehti', 'Lehti ehtii odottaa. Anna kaipaa puolisonsa lähelle.'],
            ],
            accept: [0],
          },
        ],
      },
      close:
        'Pienessä kodissa julkiset toimet ja yksityinen huoli mahtuvat samalle penkille. Talvella perheet kokoontuvat vielä yhteen.',
    },
    {
      id: 'jouluoljet',
      title: 'Vielä kerran jouluoljille',
      place: 'feast',
      lead: 'Simeoni',
      opening:
        'Kaikki seitsemän perheineen kokoontuvat vanhaan Jukolaan. Lapset kierivät oljilla. Veljet muistelevat Impivaaraa. Tällä kertaa kukaan ei jää jouluyöksi ulos.',
      objective:
        'Jaa viimeisen illan työt. Valitse vuorot niin, että jokaiselle jää aikaa myös pöydässä.',
      action: {
        kind: 'crew',
        people: [
          {
            name: 'Venla',
            skill: 'Pöytä',
          },
          {
            name: 'Ulla',
            skill: 'Pöytä',
          },
          {
            name: 'Simeoni',
            skill: 'Virsi',
          },
          {
            name: 'Anna',
            skill: 'Virsi',
          },
          {
            name: 'Tuomas',
            skill: 'Tuli',
          },
          {
            name: 'Timo',
            skill: 'Tuli',
          },
        ],
        shifts: [
          {
            task: 'Venlan puuro kaipaa hämmentäjää, pöytä kattausta.',
            need: 3,
            skill: 'Pöytä',
            result: 'Ulla hämmentää Venlan puuroa.',
          },
          {
            task: 'Vahdi tulta ja anna lasten leikkiä oljilla.',
            need: 3,
            skill: 'Tuli',
            result: 'Hehku jää pieneksi, huone lämpimäksi.',
          },
          {
            task: 'Avaa virsikirja ja kutsu muut mukaan.',
            need: 3,
            skill: 'Virsi',
            result: 'Simeoni aloittaa. Naiset yhtyvät virteen; kirkkaimpana kuuluu Annan ääni.',
          },
        ],
      },
      close:
        'Perheet syövät ja asettuvat yölevolle. Aamulla tie vie kynttilöiden valaisemaan joulukirkkoon ja takaisin Jukolaan.',
    },
  ],
};
