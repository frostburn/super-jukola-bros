import type { Chapter } from '../story';
export const chapter: Chapter = {
  id: '02',
  title: 'Punainen aapinen',
  year: 'Syyskuu · tie kirkonkylään',
  tales: [
    [
      'Kaksi unta',
      'Juhani näkee seitsemän munaa, jotka särkyvät. Simeoni kuulee varoituksen. Eeron unessa aapiskukko sen sijaan jakaa Juhanille makeisia. Variksenpoika Venlan helmassa on veljesten uutta pilaa.',
    ],
    [
      'Toukolan laulu',
      'Kissalan Aapeli soittaa klarinettia. Kylän pojat laulavat jokaisesta veljestä: Juhanin äänestä, Tuomaan voimasta, Aapon puheista, Simeonin huolista, Timon rasvasta, Laurin puista ja pikku Eerosta. Tekijästä ei ole varmuutta.',
    ],
    [
      'Oravan vuode',
      'Timo laulaa oravasta, joka korkealla sammalvuoteellaan kuulee metsän huminan. Maan pinnalla aapinen painaa kädessä.',
    ],
  ],
  scenes: [
    {
      id: 'venla',
      title: 'Männistön ovella',
      place: 'farm',
      lead: 'Aapo',
      opening:
        'Punaiset aapiset kainalossa veljekset poikkeavat kosimaan. Lauri jää vahtimaan eväitä. Eero vetää oven kiinni viiden muun perässä ja jää ulos. Pian ovi aukeaa uudestaan.',
      objective: 'Selvitä, miten matka voi jatkua Venlan kieltäydyttyä.',
      action: {
        kind: 'voices',
        rounds: [
          {
            prompt: 'Juhani olisi jo ostanut sormuksen. Venla palaa rukilleen. Mitä Aapo sanoo?',
            options: [
              [
                'Kuunnelkaa Venlaa',
                'Kaikki viisi saivat saman vastauksen. Kukaan ei saa vaimoa vastoin tämän tahtoa.',
              ],
              [
                'Kokeillaan uutta puhemiestä',
                'Venla on jo vastannut. Uusi puhemies toisi saman pyynnön takaisin.',
              ],
            ],
            accept: [0],
          },
        ],
      },
      close:
        'Juhanin kiukku kääntyy Eeron varisjuttuihin. Toiset ottavat pikkuveljen suojaansa maantiellä.',
    },
    {
      id: 'aapinen',
      title: 'Meteli maantiellä',
      place: 'road',
      lead: 'Tuomas',
      opening:
        'Toukolan pojat tulevat vastaan klarinetin ja pilkkalaulun kanssa. Juhanin aapinen temmataan kädestä. Tappelussa pienin veli joutuu ahdinkoon.',
      objective: 'Kierrä liikkuva rytäkkä, auta Eero irti ja hae aapinen.',
      action: {
        kind: 'field',
        rows: ['@...#...2', '..~..~.#.', '.#.1...~.', '....#....', '.#.......'],
        clues: [
          {
            label: 'Eero',
            found: 'Tuomas raivaa Eerolle tien muiden luo.',
          },
          {
            label: 'Punaiset kannet',
            found: 'Kirja on taas Juhanin kädessä. Voitto ei vienyt pois pilkan makua.',
          },
        ],
        rule: 'danger',
        hazard: 'Tappelurinki',
      },
      close:
        'Juhani pakottaa kirjan vieneen toukolaisen suutelemaan aapista. Tappio ja nöyryytys jäävät kytemään. Timo laulaa oravan rauhasta kun joukko käy lukkarin ovelle.',
    },
  ],
};
