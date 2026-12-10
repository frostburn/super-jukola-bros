import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '09',
  title: 'Velka ja kaski',
  year: 'Impivaara · syksystä seuraavaan kesään',
  tales: [
    [
      'Kiekko ja rykmentti',
      'Kun lihoja ei noudeta kahteen päivään, veljet kantavat ne kotiin. Pidot jatkuvat kurraottelulla ja Eeron laululla Rajamäen rykmentistä. Lauri lähtee etsimään veistopuuta.',
    ],
    [
      'Myyrä ja aapinen',
      'Lauri etsii metsästä veistopuuta ja nukahtaa. Unessa hän on myyrä ja katsoo puusta, kun rovasti ja veljet lyövät punaisella aapisella kiekkoa häräntaljoilla. Myrsky vie pelaajat mennessään. Myöhemmin Lauri kertoo tämän unen veljilleen.',
    ],
    [
      'Kasakat ja laulu',
      'Mäkelällä on oikea haaste, mutta viisikymmentä kasakkaa on hänen keksintöään. Eeron laulu pikipalleroita kauppaavasta Mikosta antaa Juhanille ajatuksen tervasta. Aapo ehdottaa viljaa, jota Viertola tarvitsee.',
    ],
    [
      'Ilveksen jäljillä',
      'Talvinen ilvesjahti katkaisee työn vuodenaikojen välissä. Kaski on keväällä yhä siellä, mihin se syksyllä jäi.',
    ],
  ],
  scenes: [
    {
      id: 'kurra',
      title: 'Kiekko karkuteillä',
      place: 'field',
      lead: 'Eero',
      opening:
        'Häränliha kiehuu padassa. Kuusi veljeä jakautuu kahteen joukkueeseen. Lauri menee metsään veistopuun hakuun. Häviäjien on syötävä kymmenen naulaa lihaa. Eero laulaa Rajamäen rykmentistä.',
      objective: 'Lyö kurra veljesten sauvojen välistä. Kohdista lyönti aukkoon kahdesti.',
      action: {
        kind: 'kurra',
      },
      close:
        'Eeron, Aapon ja Tuomaan puoli vie voiton. Hävinneet syövät häränlihaa, Juhani viimeisenä. Eeron laulussa kaupiteltu piki jää hänen mieleensä.',
    },
    {
      id: 'virtola',
      title: 'Velan mitta',
      place: 'farm',
      lead: 'Aapo',
      opening:
        'Mäkelällä on oikea haaste. Aapo erottaa kaksi asiaa: liha piti ottaa talteen, mutta se ei poista vastuuta häristä. Eeron eilinen laulu Mikon pikikaupasta tuo Juhanille ajatuksen tervasta.',
      objective: 'Neuvottele vahingosta ja muuta yhteinen velka työksi.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt:
              'Isännälle tarvitaan hyödyke, jota Impivaaran metsämaa voi antaa. Mitä tarjoat?',
            options: [
              [
                'Tervahautaa',
                'Juhani pitää suunnitelmasta. Aapo kysyy, kenelle terva varmasti kelpaa.',
              ],
              ['Kaskiviljaa', 'Juhani ja Aapo käyvät Viertolassa. Isäntä suostuu viljaan.'],
            ],
            accept: [1],
          },
        ],
      },
      close:
        'Sovinto tarvitsee sadon. Syyskuussa veljekset kaatavat viisi päivää metsää. Talvi ja ilveksen jäljet kuluvat ennen polttoa.',
    },
    {
      id: 'kaski',
      title: 'Tuli karkaa',
      place: 'field',
      lead: 'Tuomas',
      opening:
        'Kesäinen tuuli kääntyy. Kasken tuli ryntää kohti pystyyn jäänyttä metsää. Vesi löytyy, mutta millä sen kantaa? Märät housut kelpaavat sammuttimeksi.',
      objective: 'Muodosta työparit. Vuorottele veden ja tulirintaman välillä.',
      action: {
        kind: 'crew',
        people: [
          {
            name: 'Tuomas',
            skill: 'Sammutus',
          },
          {
            name: 'Timo',
            skill: 'Vesi',
          },
          {
            name: 'Lauri',
            skill: 'Sammutus',
          },
          {
            name: 'Aapo',
            skill: 'Vesi',
          },
          {
            name: 'Juhani',
            skill: 'Sammutus',
          },
          {
            name: 'Eero',
            skill: 'Vesi',
          },
        ],
        shifts: [
          {
            task: 'Kastele housut veden äärellä.',
            need: 3,
            skill: 'Vesi',
            result: 'Märkä kangas käy painavaksi.',
          },
          {
            task: 'Tukahduta tuli metsän rajasta.',
            need: 3,
            skill: 'Sammutus',
            result: 'Liekki taipuu, mutta kuiva sammal kytee.',
          },
          {
            task: 'Tuo viimeinen vesi kyteviin kohtiin.',
            need: 3,
            skill: 'Vesi',
            result: 'Metsikkö säästyy.',
          },
        ],
      },
      close:
        'Mustaan multaan kylvetään, kaski aidataan. Ensimmäiset vihreät oraat näkyvät. Viertolaan ei vielä viedä maksua.',
    },
  ],
};
