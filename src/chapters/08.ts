import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '08',
  title: 'Neljäntenä päivänä',
  year: 'Hiidenkivi · nälkä ja ukkonen',
  tales: [
    [
      'Laurin saarna',
      'Tavallisesti hiljainen Lauri nimittää veljet eläimiksi ja työkaluiksi. Hän esittää Kuninkalan nokipojan saarnaa ja tekee häristä seurakunnan. Timo ottaa vuohensa kohteliaisuutena; Simeoni kysyy, osaako saarnamies lukea.',
    ],
    [
      'Laiva myrskyssä',
      'Aapo vertaa kiveä laivaan. Veljet antavat Juhanille käskyvallan ja hyväksyvät Tuomaan ehdottaman hirveän rangaistuksen. Pian oma päätös on peruttava.',
    ],
    [
      'Nukkuvan osa',
      'Lauri herää hetkeksi ukkoseen, luulee joutuvansa syvyyteen ja nukahtaa uudelleen. Hänelle säästetään pala lihaa. Herättyään hän päättelee näkemästään mitä on tapahtunut.',
    ],
  ],
  scenes: [
    {
      id: 'reuna',
      title: 'Liian pieni kivi',
      place: 'rock',
      lead: 'Juhani',
      opening:
        'Neljäntenä päivänä härät vartioivat yhä. Laurin viinakontti on ainoa mukana. Tuomas ottaa sen pois. Humalainen Lauri tekee pilaa kaikista, vaikka Juhanista on tehty päällikkö.',
      objective: 'Pidä veljet kivellä silloinkin, kun oma laki pettää.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt:
              'Lauri horjahtaa tanssiessaan ja Timo on pudota. Juhani lausuu tuomion. Tuomas aikoo toteuttaa sen. Kenen käteen tartut?',
            options: [
              ['Laurin', 'Saat Laurin pysymään reunalla. Toiset käyvät Tuomaaseen kiinni.'],
              ['Tuomaan', 'Juhani itsekin huutaa seis. Viisi veljeä estää tuomion.'],
            ],
            accept: [0, 1],
          },
          {
            prompt:
              'Lauri nukkuu. Eero huomaa elävän lihan ympärillä, Timo muistaa kontissa olevat tarvikkeet. Mitä Aapo pyytää vielä tekemään?',
            options: [
              [
                'Huutamaan apua',
                'Kuusi ääntä ja koirien haukku kohoavat seitsemän kertaa. Kukaan ei vastaa.',
              ],
              [
                'Jakamaan saaliin',
                'Härät ovat Viertolan omaisuutta. Aapo haluaa vielä yrittää välttää velan.',
              ],
            ],
            accept: [0],
          },
        ],
      },
      close:
        'Ukkonen nousee. Kuusi veljeä surmaa kiven luona kaikki 33 härkää. Lauri jää nukkumaan. Aikaisempien seitsemän kanssa vahinko on neljäkymmentä härkää.',
    },
    {
      id: 'vartio',
      title: 'Yö kaatuneiden luona',
      place: 'night',
      lead: 'Eero',
      opening:
        'Eero vie yöllä sanan voudille. Viertolan isäntä saapuu. Veljesten on pidettävä huoli lihasta sillä aikaa kun omistaja ratkaisee, mitä tehdä.',
      objective: 'Jaa vahtivuorot pareiksi. Edellisen vuoron miehet tarvitsevat lepoa.',
      action: {
        kind: 'crew',
        people: [
          {
            name: 'Tuomas',
            skill: 'Valppaus',
          },
          {
            name: 'Aapo',
            skill: 'Huolto',
          },
          {
            name: 'Timo',
            skill: 'Valppaus',
          },
          {
            name: 'Lauri',
            skill: 'Huolto',
          },
          {
            name: 'Simeoni',
            skill: 'Valppaus',
          },
          {
            name: 'Juhani',
            skill: 'Huolto',
          },
        ],
        shifts: [
          {
            task: 'Vahti kivelle ja kuusikon puolelle.',
            need: 3,
            skill: 'Valppaus',
            result: 'Eläimet pysyvät poissa saaliilta.',
          },
          {
            task: 'Vie ruokaa ja vaihda vartijat.',
            need: 3,
            skill: 'Huolto',
            result: 'Seuraava pari saa aloittaa levänneenä.',
          },
        ],
      },
      close:
        'Isäntä uhkaa käräjillä. Aapo puolustaa veljiä: ahdingossa ei nähty muuta tietä. Kaksi veljeä jää vahtiin kerrallaan. Kahden vuorokauden kuluessa Viertola ei nouda lihojaan.',
    },
  ],
};
