import './styles.css';
import { helpers, catchBrother } from './ledge';
import { drained, irrigated, turnTile } from './ditches';
import { strength } from './cooperation';
import { campaign } from './campaign';
import { begin, walk, signal, type Walk } from './field';
import { board, ensemble, landscape, performance as illustrate } from './print';
import { bookmark, recover, read, write } from './save';
import { motif } from './score';
import { hush, ring } from './sound';
const root = document.querySelector<HTMLElement>('#app')!;
const esc = (v: string) =>
  v
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const romans = [
  'I',
  'II',
  'III',
  'IV',
  'V',
  'VI',
  'VII',
  'VIII',
  'IX',
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
];
let ci = 0,
  si = 0,
  stage: 'title' | 'play' | 'ending' = 'title',
  phase: 'act' | 'close' = 'act',
  round = 0,
  picked: number[] = [],
  resting: number[] = [],
  message = '',
  fieldState: Walk | undefined;
let saved = recover(read('save')),
  persist = true,
  overlay = '',
  restoreFocus = '';
let assist = read('assist') === 'on',
  muted = read('mute') === 'on',
  volume = Number(read('volume') ?? 0.45);
if (!Number.isFinite(volume) || volume < 0 || volume > 1) volume = 0.45;
function level(key: string, fallback: number) {
  const n = Number(read(key) ?? fallback);
  return Number.isFinite(n) && n >= 0 && n <= 1 ? n : fallback;
}
let music = level('music', 0.65),
  effects = level('effects', 0.85),
  artFrame = 0;
function musicCue() {
  if (!muted) motif(scene().place, volume * music, scene().id === 'vuohenkalma');
}

const ch = () => campaign[ci]!,
  scene = () => ch().scenes[si]!;
function button(id: string, label: string, cls = '') {
  return (
    '<button type="button" class="' + cls + '" data-do="' + id + '">' + esc(label) + '</button>'
  );
}
const cv = (sel: string) => root.querySelector<HTMLCanvasElement>(sel)!;
let aim = 0,
  aimFrame = 0,
  lastAimTime = 0;
function manualAim() {
  return assist || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function moveAim(now: number) {
  const needle = root.querySelector<HTMLElement>('.needle');
  if (!needle) {
    lastAimTime = 0;
    return;
  }
  if (!overlay && !manualAim() && lastAimTime)
    aim = (aim + Math.min(now - lastAimTime, 40) * 0.00046) % 2;
  needle.style.left = String((1 - Math.abs(aim - 1)) * 100) + '%';
  lastAimTime = now;
  aimFrame = requestAnimationFrame(moveAim);
}
function startAim() {
  cancelAnimationFrame(aimFrame);
  lastAimTime = 0;
  if (root.querySelector('.needle')) aimFrame = requestAnimationFrame(moveAim);
}
function tune(done = false) {
  if (!muted) ring(done ? [293.66, 349.23, 440, 587.33] : [329.63], volume * effects);
}
function mark(ended = false) {
  saved = bookmark(ci, si, ended, phase === 'close' ? message : null);
  persist = write('save', JSON.stringify(saved));
}
function enter() {
  stage = 'play';
  phase = 'act';
  round = 0;
  aim = 0;
  picked = [];
  resting = [];
  message = '';
  fieldState =
    scene().action.kind === 'field'
      ? begin(scene().action as Parameters<typeof begin>[0])
      : undefined;
  const activity = scene().action;
  if (activity.kind === 'ditches') picked = [...activity.tiles];
  if (activity.kind === 'ledge') picked = [0, 0];
  mark();
  hush();
  musicCue();
  render(true);
}
function next() {
  if (si + 1 < ch().scenes.length) {
    si++;
    enter();
  } else if (ci + 1 < campaign.length) {
    ci++;
    si = 0;
    enter();
  } else {
    stage = 'ending';
    mark(true);
    if (!muted) motif('feast', volume * music);
    render(true);
  }
}
function finish(note: string) {
  phase = 'close';
  message = note;
  mark();
  tune(true);
  render(true);
}
function drawing() {
  const canvas = root.querySelector<HTMLCanvasElement>('.panorama');
  if (canvas)
    landscape(
      canvas,
      stage === 'title' ? 'farm' : stage === 'ending' ? 'feast' : scene().place,
      stage === 'title' ? 1 : ci * 16 + si + 1,
      stage === 'title' ? 'cover' : stage === 'ending' ? 'ending' : scene().id,
      phase === 'close',
    );
  if (root.querySelector('#cast')) ensemble(cv('#cast'), scene().lead);
  if (root.querySelector('#land') && fieldState && scene().action.kind === 'field')
    board(
      cv('#land'),
      scene().action as Parameters<typeof board>[1],
      fieldState,
      scene().lead,
      assist,
      scene().id,
    );
}
function animateArt() {
  cancelAnimationFrame(artFrame);
  const el = root.querySelector<HTMLCanvasElement>('.performance');
  if (
    !el ||
    !['valko', 'pakkanen', 'kaski', 'joulu', 'kahvit', 'vuohenkalma', 'jouluoljet'].includes(
      scene().id,
    )
  )
    return;
  let clock = 0,
    last = 0;
  function paint(now: number) {
    if (!overlay) {
      clock += last ? Math.min(now - last, 100) / 1000 : 0;
      illustrate(el!, scene().id, clock);
    }
    last = now;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      artFrame = requestAnimationFrame(paint);
  }
  paint(0);
}
function exercise() {
  const s = scene(),
    a = s.action;
  if (phase === 'close')
    return (
      '<div class="consequence"><p>' +
      esc(message) +
      '</p><p>' +
      esc(s.close) +
      '</p>' +
      button(
        'next',
        si + 1 < ch().scenes.length
          ? 'Jatka matkaa →'
          : ci + 1 < campaign.length
            ? 'Seuraava luku →'
            : ch().id === '14'
              ? 'Päätä kertomus →'
              : 'Päätä luku →',
        'primary',
      ) +
      '</div>'
    );
  if (a.kind === 'field' && fieldState) {
    const state = fieldState;
    const label = a.clues[state.step]?.label ?? '';
    return (
      '<div class="maphead"><b>' +
      esc(label) +
      '</b><span>' +
      String(state.step + 1) +
      ' / ' +
      String(a.clues.length) +
      '</span></div><canvas id="land" role="img" aria-label="' +
      esc(
        'Maastokartta. ' +
          scene().lead +
          ' ruudussa ' +
          String((state.at % 9) + 1) +
          ', ' +
          String(Math.floor(state.at / 9) + 1),
      ) +
      '"></canvas><div class="mapfoot">' +
      (a.rule === 'relay'
        ? 'Juoksijan kylmyys ' +
          String(Math.min(state.cold, 5)) +
          ' / 5 · Vaihda ratsastajia välillä.'
        : a.rule === 'haul'
          ? 'Ruskea kuorma · työnnä askel kerrallaan.'
          : a.rule === 'danger'
            ? 'Huutomerkki näyttää vaaran seuraavalla vuorolla.'
            : a.rule === 'track'
              ? esc(signal(a, state, assist))
              : 'Numero merkitsee seuraavaa kohdetta.') +
      '</div><div class="keys">' +
      (state.lost
        ? button('retry', 'Yritä uudelleen', 'primary')
        : ['left', 'up', 'down', 'right']
            .map((k, i) => button(k, ['←', '↑', '↓', '→'][i]!))
            .join('') +
          button('use', a.rule === 'relay' ? 'Vaihda / tutki (E)' : 'Tutki (E)', 'primary') +
          button('retry', 'Alusta')) +
      '</div>'
    );
  }
  if (a.kind === 'ledge') {
    const lost = round < 0;
    return (
      '<div class="ledge"><b>Lauri</b><span>' +
      '●'.repeat(picked[0] ?? 0) +
      ' · ' +
      '●'.repeat(picked[1] ?? 0) +
      '</span><b>Tuomas</b></div><p>' +
      (lost
        ? 'Ote lipesi. Kaikki ovat vielä kivellä.'
        : esc(helpers[round] ?? '') +
          ' ehtii nyt tueksi. Pidä molemmat otteet enintään yhden askeleen päässä toisistaan. Lauri tarvitsee kaksi tukijaa, Tuomas kolme.') +
      '</p><div class="keys">' +
      (lost
        ? button('ledgeReset', 'Yritä uudelleen', 'primary')
        : button('hold0', 'Tue Lauria (' + String(picked[0]) + '/2)') +
          button('hold1', 'Pidätä Tuomasta (' + String(picked[1]) + '/3)')) +
      '</div>'
    );
  }
  if (a.kind === 'kurra') {
    const left = round === 0 ? 22 : 58;
    return (
      '<p class="question">' +
      (round === 0
        ? 'Juhani ja Simeoni peittävät oikean laidan.'
        : 'Kiekko löytyi. Timo on vaihtanut vasempaan laitaan.') +
      '</p><div class="kurra" aria-label="Lyöntisuunta"><span class="gap" style="left:' +
      String(left) +
      '%">aukko</span><span class="needle"></span></div><p>' +
      (manualAim()
        ? 'Siirrä kohdistinta askel kerrallaan ja lyö aukon kohdalla.'
        : 'Odota, että kohdistin kulkee aukon kohdalle. Lyö silloin. Tarina-apu vaihtaa käsin tähtäykseen.') +
      '</p><div class="keys">' +
      (manualAim() ? button('aim', 'Siirrä tähtäystä') : '') +
      button('strike', 'Lyö kurraa', 'primary') +
      '</div>'
    );
  }
  if (a.kind === 'ditches') {
    const wet = irrigated(picked),
      glyph = ['·', '╵', '╶', '└', '╷', '│', '┌', '├', '╴', '┘', '─', '┴', '┐', '┤', '┬', '┼'];
    return (
      '<p>Vesi tulee vasemmalta keskiriville. Käännä ojanpalat niin, että molemmat merkityt haarat (◆) yhdistyvät pääojaan ja oikeaan lasku-uomaan.</p><div class="ditches">' +
      picked
        .map(
          (mask, i) =>
            '<button data-do="ditch' +
            String(i) +
            '" aria-label="Käännä ojaa ' +
            String(i + 1) +
            '" class="' +
            (wet.has(i) ? 'wet' : '') +
            '">' +
            glyph[mask] +
            (a.plots.includes(i) ? '<small>◆</small>' : '') +
            '</button>',
        )
        .join('') +
      '</div>' +
      button('drain', 'Laske vesi', 'primary') +
      (assist
        ? '<p>Yhdistä keskusristeys ensin vasempaan ja oikeaan reunaan, sitten ylä- ja alahaara.</p>'
        : '')
    );
  }
  if (a.kind === 'crew') {
    const shift = a.shifts[round]!;
    return (
      '<p class="question">' +
      esc(shift.task) +
      '</p><p>' +
      esc(shift.skill) +
      ' · Voimaa ' +
      String(strength(a, round, picked, resting)) +
      ' / ' +
      String(shift.need) +
      '</p><div class="crew">' +
      a.people
        .map((p, i) => {
          const label =
            esc(p.name) + '<small>' + esc(resting.includes(i) ? 'Lepovuoro' : p.skill) + '</small>';
          return (
            '<button data-do="crew' +
            String(i) +
            '" ' +
            (resting.includes(i)
              ? 'disabled'
              : 'aria-pressed="' + String(picked.includes(i)) + '"') +
            '>' +
            label +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      button('work', 'Tee yhdessä', 'primary') +
      button('resetCrew', 'Jaa vuorot uudestaan')
    );
  }
  if (a.kind === 'voices') {
    const q = a.rounds[round]!;
    return (
      '<p class="question">' +
      esc(q.prompt) +
      '</p><div class="choices">' +
      q.options.map(([l], i) => button('opt' + String(i), l)).join('') +
      '</div>'
    );
  }
  if (a.kind === 'letters') {
    const t = a.tasks[round]!;
    return (
      '<p class="question">' +
      esc(t.cue) +
      '</p><p class="word">' +
      (picked.length ? picked.map((i) => esc(t.pieces[i]!)).join(' · ') : '—') +
      '</p><div class="keys">' +
      t.pieces
        .map((p, i) =>
          picked.includes(i)
            ? '<button disabled>' + esc(p) + '</button>'
            : button('tile' + String(i), p),
        )
        .join('') +
      button('undo', 'Pyyhi') +
      '</div>'
    );
  }
  return '';
}
function panel() {
  const s = scene();
  return (
    '<div class="book"><article class="scene"><div class="eyebrow">' +
    esc(ch().title) +
    ' · ' +
    String(si + 1) +
    ' / ' +
    String(ch().scenes.length) +
    '<br>' +
    esc(ch().year) +
    ' · ' +
    romans[ci] +
    '</div><h1 tabindex="-1">' +
    esc(s.title) +
    '</h1><p class="opening">' +
    esc(s.opening) +
    '</p><div class="picture"><canvas class="panorama" aria-hidden="true"></canvas><canvas class="performance" aria-hidden="true"></canvas></div><div class="caption"><span>' +
    esc(s.lead) +
    '</span><canvas id="cast" aria-label="Seitsemän veljestä"></canvas></div></article><section class="task"><div class="eyebrow">' +
    (phase === 'act' ? 'Tehtävä' : 'Seuraus') +
    '</div><h2>' +
    esc(phase === 'act' ? s.objective : 'Matka jatkuu') +
    '</h2><div id="exercise">' +
    exercise() +
    '</div><p role="status" id="feedback">' +
    esc(phase === 'act' ? message : '') +
    '</p></section></div>'
  );
}
function render(focus = false) {
  const title = stage === 'title';
  const header =
    '<header><span class="brand">Jukola<span class="branddot">.</span></span><span class="byline">Aleksis Kiven <i>Seitsemän veljestä</i></span><nav>' +
    (stage === 'play' ? button('book', 'Luvun muistikirja') : '') +
    button('settings', title ? 'Asetukset' : 'Tauko ja asetukset') +
    '</nav></header>';
  const start =
    '<section class="cover"><div class="eyebrow">Aleksis Kiven romaanin pohjalta</div><h1 tabindex="-1">Super Jukola Bros.</h1><p>Seitsemän veljestä. Yksi rapistuva talo. Metsä, johon mahtuu kokonainen elämä.</p><div class="keys">' +
    (saved
      ? button('resume', saved.ended ? 'Palaa päätökseen' : 'Jatka tallennuksesta', 'primary')
      : '') +
    button('start', saved ? 'Aloita alusta' : 'Aloita kertomus', saved ? '' : 'primary') +
    '</div><canvas class="panorama" aria-label="Jukolan talo metsäisten mäkien keskellä"></canvas></section>';
  const last =
    '<section class="cover"><div class="eyebrow">' +
    'Neljästoista luku · päätös' +
    '</div><h1 tabindex="-1">' +
    'Jälleen yhdessä' +
    '</h1><p>' +
    'Jouluaamun kirkkomatkan jälkeen veljekset palaavat yhteiseen pöytään. Illan viimeinen hiillos hiipuu Jukolassa.' +
    '</p><canvas class="panorama"></canvas>' +
    button('home', 'Takaisin alkusivulle', 'primary') +
    '</section>';
  root.innerHTML =
    header +
    '<main>' +
    (title ? start : stage === 'play' ? panel() : last) +
    '</main><footer><span>' +
    (stage === 'play'
      ? 'Luku ' + romans[ci] + ' · ' + esc(ch().title)
      : 'Seitsemän veljestä · Kirjallinen seikkailu') +
    '</span><span>' +
    (stage === 'play'
      ? persist
        ? 'Kohtaus tallennettu'
        : 'Tallennus ei onnistu tässä selaimessa'
      : 'Kivi 1870 · Suomenkielinen sovitus') +
    '</span></footer><dialog></dialog>';
  drawing();
  animateArt();
  startAim();
  if (focus)
    root
      .querySelector<HTMLElement>(stage === 'play' && phase === 'close' ? '[data-do=next]' : 'h1')
      ?.focus();
  if (overlay) dialog();
}
function updateAction(previous: string) {
  const ex = document.querySelector<HTMLElement>('#exercise')!;
  ex.innerHTML = exercise();
  startAim();
  const feedback = document.querySelector<HTMLElement>('#feedback')!;
  feedback.textContent = message;
  if (fieldState && root.querySelector('#land'))
    board(
      cv('#land'),
      scene().action as Parameters<typeof board>[1],
      fieldState,
      scene().lead,
      assist,
      scene().id,
    );
  const active =
    ex.querySelector<HTMLButtonElement>('[data-do="' + previous + '"]') ??
    ex.querySelector<HTMLButtonElement>('button:not([disabled])');
  active?.focus({ preventScroll: true });
}
function dialog() {
  const d = root.querySelector('dialog')!;
  let body: string;
  if (overlay === 'book')
    body =
      '<h2>Luvun muistikirja</h2>' +
      ch()
        .tales.map(([t, p]) => '<h3>' + esc(t) + '</h3><p>' + esc(p) + '</p>')
        .join('');
  else if (overlay === 'confirm')
    body =
      '<h2>Aloitetaanko alusta?</h2><p>Uusi kertomus korvaa vanhan tallennuksen.</p>' +
      button('new', 'Aloita uusi kertomus');
  else
    body =
      '<h2>' +
      (stage === 'play' ? 'Tauko' : 'Asetukset') +
      '</h2><p>Nuolinäppäimet liikuttavat. E tutkii. Valitse vastaus sarkaimella ja Enterillä. Esc avaa tauon.</p><label><input id="assist" type="checkbox" ' +
      (assist ? 'checked' : '') +
      '> Tarina-apu – jäljet näkyvät ja vaara väistää</label><label><input id="mute" type="checkbox" ' +
      (muted ? 'checked' : '') +
      '> Mykistä</label><label>Äänenvoimakkuus <input id="volume" type="range" min="0" max="1" step=".05" value="' +
      String(volume) +
      '"></label><label>Musiikki <input id="music" type="range" min="0" max="1" step=".05" value="' +
      String(music) +
      '"></label><label>Tehosteet <input id="effects" type="range" min="0" max="1" step=".05" value="' +
      String(effects) +
      '"></label><p>Kohtauksen alku ja saavutettu seuraus tallentuvat automaattisesti. Metsässä saat yrittää uudelleen.</p>' +
      (stage === 'play' ? button('home', 'Palaa alkusivulle') : '') +
      '<p class="credit">Teksti pohjautuu Aleksis Kiven romaaniin. Sovituksen kuvat, vuorosanat ja sävelet on tehty tätä peliä varten. <a href="https://www.gutenberg.org/ebooks/11940" target="_blank" rel="noreferrer">Alkuperäisteos ↗</a></p>';
  d.innerHTML = body + button('back', overlay === 'confirm' ? 'Peruuta' : 'Sulje', 'primary');
  if (!d.open) d.showModal();
  d.oncancel = (e) => {
    e.preventDefault();
    back();
  };
}
function openDialog(kind: string) {
  restoreFocus = (document.activeElement as HTMLElement | null)?.dataset.do ?? '';
  overlay = kind;
  hush();
  dialog();
}
function back() {
  overlay = '';
  root.querySelector('dialog')?.close();
  if (stage === 'play' && phase === 'act') updateAction(restoreFocus);

  root.querySelector<HTMLElement>('[data-do="' + restoreFocus + '"]')?.focus();
}
function act(id: string) {
  if (id === 'back') {
    back();
    return;
  }
  if (id === 'settings' || id === 'book') {
    openDialog(id);
    return;
  }
  if (id === 'home') {
    overlay = '';
    stage = 'title';
    render(true);
    return;
  }
  if (id === 'start' && saved) {
    openDialog('confirm');
    return;
  }
  if (id === 'start' || id === 'new') {
    ci = 0;
    si = 0;
    overlay = '';
    enter();
    tune();
    return;
  }
  if (id === 'resume' && saved) {
    ci = campaign.findIndex((c) => c.id === saved!.chapter);
    si = ch().scenes.findIndex((s) => s.id === saved!.scene);
    if (saved.ended) {
      stage = 'ending';
      render(true);
    } else if (saved.outcome !== null) {
      stage = 'play';
      phase = 'close';
      message = saved.outcome;
      fieldState = undefined;
      render(true);
    } else enter();
    return;
  }
  if (stage !== 'play' || overlay) return;
  if (id === 'next' && phase === 'close') {
    next();
    return;
  }
  if (phase !== 'act') return;
  const a = scene().action;
  if (a.kind === 'field' && fieldState) {
    fieldState = id === 'retry' ? begin(a) : walk(a, fieldState, id, assist);
    message = fieldState.note;
    if (fieldState.done) {
      finish(message);
      return;
    }
    if (a.rule === 'track' && !muted && (id === 'use' || fieldState.note) && fieldState.step > 0)
      ring(fieldState.step === 1 ? [293.66, 349.23, 329.63] : [146.83, 146.83], volume * effects);
    else if (id === 'use') tune();
  }
  if (a.kind === 'ledge') {
    if (id === 'ledgeReset') {
      round = 0;
      picked = [0, 0];
      message = 'Etsikää tukeva asento.';
    }
    if (id.startsWith('hold') && round >= 0) {
      const side = Number(id.slice(4));
      if (picked[side]! >= (side === 0 ? 2 : 3)) message = 'Tällä puolella on jo tarpeeksi väkeä.';
      else {
        const result = catchBrother(picked, side);
        picked = result.next;
        if (result.slipped && !assist) {
          round = -1;
          message = 'Kaikki paino siirtyi samalle reunalle.';
        } else {
          message =
            helpers[round]! + (side === 0 ? ' saa Laurista otteen.' : ' pitää Tuomasta aloillaan.');
          round++;
          tune();
          if (round === helpers.length) {
            finish('Viisi veljeä saa molemmat turvaan. Juhani peruu hirveän käskynsä.');
            return;
          }
        }
      }
    }
  }
  if (a.kind === 'kurra') {
    if (id === 'aim') aim = ((Math.round(aim * 10) + 1) % 11) / 10;
    if (id === 'strike') {
      const point = (1 - Math.abs(aim - 1)) * 100,
        left = round === 0 ? 22 : 58;
      if (point < left || point > left + 26)
        message = 'Sauva katkaisee lennon. Kiekko palaa sinulle; odota aukkoa.';
      else {
        round++;
        message =
          'Ensimmäinen lyönti läpi! Kiekko katoaa hetkeksi heinään. Eero löytää sen ja jatkaa Mikon laulua.';
        tune();
        if (round === 2) {
          finish('Kurra karkaa puolustajien taakse ahon toiseen reunaan.');
          return;
        }
      }
    }
  }
  if (a.kind === 'ditches') {
    if (id.startsWith('ditch')) {
      const i = Number(id.slice(5));
      picked[i] = turnTile(picked[i]!);
      message = 'Yhteydessä olevia ruutuja: ' + String(irrigated(picked).size);
    }
    if (id === 'drain') {
      if (drained(picked, a.plots)) {
        finish(a.result);
        return;
      }
      message = 'Vesi pysähtyy. Tarkista molemmat haarat sekä lasku-uoma oikealla.';
    }
  }
  if (a.kind === 'crew') {
    if (id === 'resetCrew') {
      picked = [];
      resting = [];
      round = 0;
      message = 'Kaikki ovat taas valmiina työhön.';
    }
    if (id.startsWith('crew')) {
      const i = Number(id.slice(4));
      if (picked.includes(i)) picked = picked.filter((n) => n !== i);
      else if (picked.length < 2) picked.push(i);
      else message = 'Valitse ensin toinen valituista pois.';
    }
    if (id === 'work') {
      const shift = a.shifts[round]!;
      if (strength(a, round, picked, resting) < shift.need)
        message = 'Voima ei vielä riitä. Valitse työhön sopiva pari.';
      else {
        message = picked.map((i) => a.people[i]!.name).join(' ja ') + ': ' + shift.result;
        resting = picked;
        picked = [];
        round++;
        tune();
        if (round === a.shifts.length) {
          finish(message);
          return;
        }
      }
    }
  }
  if (a.kind === 'voices' && id.startsWith('opt')) {
    const i = Number(id.slice(3)),
      q = a.rounds[round]!;
    message = q.options[i]![1];
    if (q.accept.includes(i)) {
      round++;
      if (round === a.rounds.length) {
        finish(message);
        return;
      }
      tune();
    }
  }
  if (a.kind === 'letters') {
    const task = a.tasks[round]!;
    if (id === 'undo') {
      picked = [];
      message = 'Aloita rivi uudestaan.';
    }
    if (id.startsWith('tile')) {
      const i = Number(id.slice(4));
      if (task.pieces[i] !== task.answer[picked.length]) {
        message = 'Kuuntele alku uudelleen: ' + task.answer.slice(0, picked.length + 1).join(' · ');
        picked = [];
      } else {
        picked.push(i);
        message = '';
        tune();
        if (picked.length === task.answer.length) {
          message = task.reply;
          round++;
          picked = [];
          if (round === a.tasks.length) {
            finish(message);
            return;
          }
        }
      }
    }
  }
  updateAction(id);
}
root.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-do]');
  if (el) act(el.dataset.do!);
});
root.addEventListener('change', (e) => {
  const el = e.target as HTMLInputElement;
  if (el.id === 'assist') {
    assist = el.checked;
    write('assist', assist ? 'on' : 'off');
  }
  if (el.id === 'mute') {
    muted = el.checked;
    write('mute', muted ? 'on' : 'off');
    if (muted) hush();
    else tune();
  }
  if (el.id === 'music') {
    music = Number(el.value);
    write('music', el.value);
    hush();
    musicCue();
  }
  if (el.id === 'effects') {
    effects = Number(el.value);
    write('effects', el.value);
    tune();
  }
  if (el.id === 'volume') {
    volume = Number(el.value);
    write('volume', String(volume));
    tune();
  }
});
document.addEventListener('keydown', (e) => {
  if (overlay) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    openDialog('settings');
    return;
  }
  if (stage !== 'play' || phase !== 'act' || scene().action.kind !== 'field') return;
  const k: Record<string, string> = {
    ArrowLeft: 'left',
    ArrowRight: 'right',
    ArrowUp: 'up',
    ArrowDown: 'down',
    a: 'left',
    d: 'right',
    w: 'up',
    s: 'down',
    e: 'use',
    ' ': 'use',
  };
  const id = k[e.key];
  if (id && (e.key !== ' ' || !(e.target instanceof HTMLButtonElement))) {
    e.preventDefault();
    act(id);
  }
});
window.addEventListener('blur', () => {
  if (stage === 'play' && !overlay) openDialog('settings');
});
render();
