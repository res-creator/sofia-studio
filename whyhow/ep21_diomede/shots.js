// EP21 Little Diomede — real photos of the Diomede Islands (Wikimedia Commons: US Coast Guard, NARA, NASA, NOAA, USFWS, CC authors) + Pixabay.
// Anything not literally the place/line named is labelled ILLUSTRATIVE. No AI images.
const fs = require('fs'), path = require('path');
const MF = JSON.parse(fs.readFileSync(path.join(__dirname, 'footage/manifest.json')));
const FT = Object.fromEntries(MF.map(x => [x.key, x]));
const assets = {}; for (const x of MF) if (x.type === 'photo' && fs.existsSync(path.join(__dirname, 'footage/' + x.key + '.jpg'))) assets[x.key] = 'footage/' + x.key + '.jpg';
const credit = k => { const f = FT[k]; if (!f || !f.attribution) return ''; if (/pixabay/i.test(f.source)) return '';
  if (/nasa|esa|gov/i.test(f.source)) return 'Image: ' + f.attribution; return (f.type === 'video' ? 'Video: ' : 'Photo: ') + f.attribution; };
const C = n => require('../atlaskit/core').C[n];
let kbi = 0;
const KB = [{ z: [1.04, 1.18], x: [0.45, 0.55] }, { z: [1.18, 1.04], x: [0.55, 0.45] }, { z: [1.05, 1.2], y: [0.55, 0.45] }, { z: [1.2, 1.06], x: [0.5, 0.5], y: [0.45, 0.55] }];
const F = (key, o = {}) => { const f = FT[key]; if (!f) throw new Error('no footage ' + key);
  if (f.type === 'video') return { scene: 'video', p: { file: 'footage/' + key + '.mp4', credit: credit(key), cold: 0, ...o } };
  return { scene: 'photo', p: { img: key, credit: credit(key), kb: KB[kbi++ % KB.length], cold: 0, ...o } }; };
const S = (scene, p = {}) => ({ scene, p });
const low = (text, w, sub) => ({ type: 'lower', text, sub, w });
const head = (text, w, y = 200, size = 96, color) => ({ type: 'head', text, w, y, size, color });
const chipC = (text, w, y, size = 56) => ({ type: 'chip', text, x: 960, y, align: 'center', size, w });
const at = (o, a) => ({ ...o, at: a });
const note = (text) => ({ type: 'note', text, x: 60, y: 70, at: 0.3 });
const Yc = '#FFC857';
const IL = 'ILLUSTRATIVE';
// V: footage with a note label; I: illustrative footage
const FB = {};
const R = (k, label) => [k, label];
const V = (k0, label0, o = {}) => { const [k, label] = R(k0, label0); return F(k, { ...o, over: [...(o.over || []), note(label)] }); };
const I = (k, label, o = {}) => V(k, label + ' · ' + IL, o);
const A = (k, label, o = {}) => V(k, label, { sfx: 'click', ...o });
const Q = (cutW, top, l1, l2, chipT, source) => S('stats', { cutW, head: top, items: [], sfx: 'boom', over: [at(head(l1, null, l2 ? 470 : 520, 88, Yc), 0.05), ...(l2 ? [at(head(l2, null, 590, 88, Yc), 0.25)] : []), ...(chipT ? [{ ...chipC(chipT, null, l2 ? 740 : 700, 44), at: 0.6 }] : [])], source });
const G = { ld: { lon: -168.93, lat: 65.76 }, bd: { lon: -169.06, lat: 65.78 }, nome: { lon: -165.41, lat: 64.50 }, sib: { lon: -170.3, lat: 66.15 } };
const ISL = [{ lon: -168.93, lat: 65.76, rx: 0.016, ry: 0.02 }, { lon: -169.05, lat: 65.78, rx: 0.02, ry: 0.045 }]; // the Diomedes are too small for the 1:50m coastline
const GL = (o = {}) => ({ islets: ISL, relief: true, borders: true, lon: [[0, -167.6], [3, -167.9]], lat: [[0, 65.15], [3, 65.3]], R: [[0, 9000], [3, 11000]], ...o });
function build(T) {
  const out = []; const add = (t, sh, trans) => out.push({ t, scene: sh.scene, p: sh.p, trans });
  function beats(pid, list, o = {}) {
    const p = T.P[pid], ws = T.words(pid); const st = o.start != null ? o.start : p.start; const end = p.start + p.dur + (o.tail || 0);
    const cand = [st]; ws.forEach((w, i) => { if (i > 0 && /[.?!,:]$/.test(ws[i - 1].w)) cand.push(w.s - 0.1); });
    const n = list.length; const ts = [st];
    for (let k = 1; k < n; k++) { const target = st + (end - st) * k / n; let best = null;
      for (const c of cand) if (c > ts[k - 1] + 1.8 && (best == null || Math.abs(c - target) < Math.abs(best - target))) best = c;
      if (best == null || Math.abs(best - target) > 1.5) { let bw = null; for (const w of ws) if (w.s > ts[k - 1] + 1.8 && (bw == null || Math.abs(w.s - target) < Math.abs(bw - target))) bw = w.s; best = bw != null ? bw - 0.08 : target; }
      ts.push(best); }
    list.forEach((sh, k) => { if (k > 0 && sh && sh.p.cutW) { const t = T.at(pid, sh.p.cutW) - 0.35; if (t > ts[k - 1] + 1.5 && (k + 1 >= ts.length || t < ts[k + 1] - 1.5)) ts[k] = t; delete sh.p.cutW; } else if (sh) delete sh.p.cutW; });
    const durOf = k => (k + 1 < ts.length ? ts[k + 1] : end + 0.25) - ts[k];
    const cap = (v, k, keep) => Math.max(0.2, Math.min(v, durOf(k) - keep));
    const rel = (w, t0, nn) => Math.max(0.2, T.at(pid, w, nn || 1) - t0);
    list.forEach((sh, k) => { if (!sh) return; const t0 = ts[k];
      for (const ov of (sh.p.over || [])) { if (ov.w) { ov.at = rel(ov.w, t0, ov.n); delete ov.w; } if (ov.at != null && ov.type !== 'note') ov.at = cap(ov.at, k, 2.4); }
      for (const it of (sh.p.items || [])) { if (it.w) { it.at = rel(it.w, t0, it.n); delete it.w; } if (it.at != null) it.at = cap(it.at, k, 2.6); }
      for (const arr of ['bands', 'marks']) for (const it of (sh.p[arr] || [])) if (it.w) { it.at = rel(it.w, t0, it.n); delete it.w; }
      for (const kw of ['routes', 'pins', 'labels', 'zones', 'waves']) for (const it of (sh.p[kw] || [])) if (typeof it.w === 'string') { it.at = rel(it.w, t0, it.n); delete it.w; }
      add(t0, sh, 'cut'); });
  }
  const chapter = (pid, n, title) => add(T.s(pid) - 2.0, S('chapter', { n, title }), 'cut');

  // ===== COLD OPEN (fast, ≤20 s) =====
  // Critic pass (Nov 29 2026): each photo ≤2 uses, real VOA 2019 footage of Diomede, no tree stock (the island has no trees), cards ≤5 s.
  beats('A001', [
    V('cm_little_diomede_drone_2018', 'LITTLE DIOMEDE, ALASKA', { over: [head('USA', 'United', 200, 110)] }),
    V('cm_big_diomede_3', 'BIG DIOMEDE, RUSSIA', { cutW: 'That', over: [head('RUSSIA', 'Russia', 200, 110, Yc)] }),
  ], { start: 0 });
  beats('A002', [V('voa_islands_aerial', 'THE DIOMEDE ISLANDS FROM THE AIR (VOA, 2019)', { rate: 0.8, over: [head('THE DATE LINE RUNS BETWEEN', 'Date', 200, 64, Yc)] })]);
  beats('A003', [
    V('cm_uscg_village', 'DIOMEDE VILLAGE, LITTLE DIOMEDE', { over: [low('~80 PEOPLE', 'eighty')] }),
    S('stats', { cutW: 'So', head: '', items: [], sfx: 'boom', over: [at(head('SO HOW DOES ANYONE', null, 470, 104), 0.05), at(head('LIVE HERE?', null, 610, 120, Yc), 0.3)] }),
  ]);
  beats('A004', [
    S('globe', GL({ pins: [{ ...G.nome, label: 'NOME', at: 0.2 }, { ...G.ld, label: 'LITTLE DIOMEDE', at: 1.0 }, { ...G.bd, label: 'RUSSIA', at: 1.6, small: true }], routes: [{ pts: [[G.nome.lon, G.nome.lat], [-167.2, 65.2], [G.ld.lon, G.ld.lat]], at: 0.4, dur: 2.2 }] })),
    V('cm_little_diomede_2016', 'LITTLE DIOMEDE, AUGUST 2016', { cutW: 'The', over: [low('~135 MILES FROM NOME', 'hundred')] }),
  ]);
  beats('A005', [
    A('cm_chief_family_1900s', 'LITTLE DIOMEDE, EARLY 1900s', { over: [head('A MILITARY BASE?', 'first', 200, 72)] }),
    V('cm_little_diomede_2014_1', 'LITTLE DIOMEDE ISLAND', { cutW: 'small', over: [low('3,000+ YEARS', 'three')] }),
  ]);
  beats('A006', [
    V('cm_little_diomede_2014_2', 'LITTLE DIOMEDE ISLAND', { over: [head('EMPTY MOST OF THE YEAR?', 'Second', 200, 64)] }),
    V('voa_dancers', 'DIOMEDE VILLAGE (VOA, 2019)', { cutW: 'school', over: [low('SCHOOL · STORE · POST OFFICE · CHURCH', 'school')] }),
  ]);
  beats('A007', [
    V('nasa_aster_diomedes', 'THE DIOMEDE ISLANDS (NASA)', { kb: { z: [1.1, 1.2] }, over: [low('1 · YESTERDAY ISLAND', 'Yesterday')] }),
    A('cm_corwin_west_diomede_village', 'BIG DIOMEDE VILLAGE, 1881', { cutW: 'cross', over: [low('2 · THE ICE CURTAIN', 'Ice')] }),
    I('px_helicopter_ice_landing', 'A HELICOPTER ON THE ICE', { cutW: 'follow', over: [low('3 · THE MAIL HELICOPTER', 'helicopter')] }),
    V('voa_sea_ice_hunters', 'HUNTERS ON THE SEA ICE (VOA, 2019)', { cutW: 'see', rate: 0.8, over: [low("4 · WHAT'S FOR DINNER?", 'dinner')] }),
    V('noaa_bering_ice_free_2019', 'BERING SEA, APRIL 2019 (NOAA)', { cutW: 'find', over: [low('5 · WHEN THE SEA FORGETS TO FREEZE', 'sea')] }),
  ]);
  add(T.e('A007') + 0.15, S('title', { lines: ['THE ISLAND THAT', 'LIVES IN YESTERDAY'], hl: 1, img: 'cm_little_diomede_1987', credit: '', brand: true, sfx: 'riser' }), 'cut');

  // ===== CH1 =====
  chapter('A008', 1, 'Yesterday Island');
  beats('A008', [V('voa_coast_from_air', 'LITTLE DIOMEDE FROM A HELICOPTER (VOA, 2019)')]);
  beats('A009', [
    V('voa_cliffs_fog', 'CLIFFS OF LITTLE DIOMEDE (VOA, 2019)', { rate: 0.7, over: [low('< 3 SQUARE MILES OF GRANITE', 'three')] }),
    V('voa_village_aerial', 'DIOMEDE VILLAGE FROM THE AIR (VOA, 2019)', { cutW: 'Almost', rate: 0.6, over: [low('THE ONLY SLOPE', 'slope')] }),
  ]);
  beats('A010', [
    V('cm_uscg_village', 'HOUSES ON STILTS, DIOMEDE'),
    V('cm_little_diomede_2016', 'LITTLE DIOMEDE', { cutW: 'There', over: [head('ROADS: ZERO', 'roads', 200, 80, Yc)] }),
  ]);
  beats('A011', [A('cm_diomede_girl_1930', 'DIOMEDE, 1930 (EDWARD S. CURTIS)', { kb: { z: [1.0, 1.06], y: [0.4, 0.42] }, over: [low('INALIK = "THE OTHER ONE"', 'means')] })]);
  beats('A012', [V('cm_big_diomede_1', 'BIG DIOMEDE, RUSSIA', { over: [low("RUSSIA'S EASTERNMOST POINT", 'easternmost')] })]);
  beats('A013', [
    V('nasa_bering_strait', 'THE BERING STRAIT (NASA)', { over: [low('BORDER = DATE LINE', 'border')] }),
    S('stats', { cutW: 'So', head: 'THE SAME MOMENT', items: [], sfx: 'boom', over: [at(head('LITTLE DIOMEDE: MONDAY', null, 470, 84), 0.1), head('BIG DIOMEDE: TUESDAY', 'Tuesday', 600, 84, Yc)], source: 'Alaska time (UTC−9) vs Anadyr time, Chukotka (UTC+12)' }),
  ]);
  beats('A014', [
    V('cm_big_diomede_from_little', 'BIG DIOMEDE, SEEN FROM A WINDOW ON LITTLE DIOMEDE', { over: [head('21 HOURS AHEAD', 'twenty-one', 200, 84, Yc)] }),
    V('cm_big_diomede_2', 'BIG DIOMEDE', { cutW: 'Yesterday', over: [low('YESTERDAY ISLAND · TOMORROW ISLAND', 'Yesterday')] }),
  ]);
  beats('A015', [
    A('cm_diomedes_engraving', 'THE DIOMEDES, ENGRAVING BY H. W. ELLIOTT, 1880s', { over: [low('1728: VITUS BERING', 'seventeen')] }),
    A('cm_islands_ice_1900s', 'DIOMEDE ISLANDS IN THE ICE, c. 1905', { cutW: 'But' }),
  ]);

  // ===== CH2 =====
  chapter('A016', 2, 'The Ice Curtain');
  beats('A016', [
    A('cm_corwin_west_diomede_village', 'BIG DIOMEDE VILLAGE, 1881'),
    A('cm_chief_family_1900s', 'A LITTLE DIOMEDE FAMILY, EARLY 1900s', { cutW: 'Hunting' }),
  ]);
  beats('A017', [
    V('voa_big_diomede_fog', 'BIG DIOMEDE, RUSSIA (VOA, 2019)', { rate: 0.55, over: [low('1948: BORDER CLOSED', 'forty-eight')] }),
    S('globe', GL({ cutW: 'moved', pins: [{ ...G.bd, label: 'BIG DIOMEDE', at: 0.1 }, { ...G.sib, label: 'SIBERIAN MAINLAND', at: 1.2 }], routes: [{ pts: [[G.bd.lon, G.bd.lat], [G.sib.lon, G.sib.lat]], at: 0.3, dur: 1.6 }] })),
  ]);
  beats('A018', [
    A('cm_kugree_nara', 'OLD DWELLING, LITTLE DIOMEDE (US NATIONAL ARCHIVES)'),
    Q('fifty-two', 'OSCAR AHKINGA, LITTLE DIOMEDE', '52 DAYS', null, 'HELD, THEN SENT HOME', 'Sources: NPS, "Tales of the Friendship Flight era"; Wikipedia, "Diomede, Alaska"'),
  ]);
  beats('A019', [V('cm_big_diomede_3', 'BETWEEN THE DIOMEDES', { over: [head('THE ICE CURTAIN', 'Ice', 200, 96, Yc)] })]);
  beats('A020', [V('cm_little_diomede_1987', 'LITTLE DIOMEDE, 1987', { over: [low('LYNNE COX · AUGUST 1987', 'Lynne')] })]);
  beats('A021', [V('nasa_bering_strait', 'THE BERING STRAIT (NASA)', { over: [low('11 YEARS OF WAITING', 'eleven')] })]);
  beats('A022', [
    V('cm_nome_bering_sea', 'THE BERING SEA IN SUMMER, NOME', { over: [head('38°F WATER', 'thirty-eight', 200, 96, Yc)] }),
    V('cm_big_diomede_1', 'BIG DIOMEDE', { cutW: 'About', over: [low('~2 HOURS LATER: RUSSIA', 'hours')] }),
  ]);
  beats('A023', [
    V('voa_big_diomede_calm', 'BIG DIOMEDE (VOA, 2019)', { rate: 0.9, over: [low('DEC 1987: A TOAST IN WASHINGTON', 'Washington')] }),
    S('stats', { cutW: 'He', head: 'MIKHAIL GORBACHEV, WASHINGTON, DEC 1987', items: [], sfx: 'boom', over: [head('"HOW CLOSE TO EACH OTHER', 'close', 480, 84), head('OUR PEOPLES LIVE"', 'peoples', 600, 84, Yc)], source: 'Sources: NPS; Wikipedia ("Diomede, Alaska")' }),
  ]);
  beats('A024', [
    A('cm_mi8_1989', 'SOVIET HELICOPTER IN ALASKA, BERING BRIDGE EXPEDITION, 1989', { over: [low('OPEN A LITTLE, THEN CLOSED AGAIN', 'opened')] }),
    V('nasa_ice_clouds_bering', 'THE BERING STRAIT (NASA)', { cutW: 'group', over: [low('2017: A FAMILY VISIT', 'seventeen')] }),
  ]);

  // ===== CH3 =====
  chapter('A025', 3, 'The mail comes by helicopter');
  beats('A025', [I('px_fog_cliff_ocean', 'A ROCK IN THE SEA')]);
  beats('A026', [V('voa_helipad_crowd', 'THE HELICOPTER PAD, DIOMEDE (VOA, 2019)', { over: [low('MAIL BY HELICOPTER SINCE 1982', 'eighty-two')] })]);
  beats('A027', [
    I('px_helicopter_ice_landing', 'A HELICOPTER ON THE ICE'),
    Q('three', 'DIOMEDE MAIL CONTRACT', '$300,000+', 'A YEAR', 'MOST EXPENSIVE IN ALASKA', 'Source: USPS contract, as reported (Wikipedia, "Diomede, Alaska")'),
  ]);
  beats('A028', [V('cm_nome_aerial_2006', 'NOME, ALASKA, FROM THE AIR', { over: [low('THE ONLY US AIR-SERVICE TOWN SERVED BY HELICOPTER', 'only')] })]);
  beats('A029', [
    A('cm_islands_ice_1900s', 'THE DIOMEDES IN WINTER ICE', { over: [head('A RUNWAY ON THE SEA ICE', 'runway', 200, 64, Yc)] }),
    V('nasa_spring_ice_bering', 'SEA ICE IN THE BERING STRAIT (NASA)', { cutW: 'so' }),
  ]);
  beats('A030', [
    V('nasa_sea_ice_2020', 'SEA ICE, BERING SEA, 2020 (NASA)'),
    V('cm_nome_airport', 'BERING AIR AT NOME', { cutW: 'The', over: [low('LAST ICE LANDING: 2013', 'last')] }),
  ]);
  beats('A031', [I('px_barge_drone', 'A BARGE AT SEA', { over: [low('ONE BARGE A YEAR', 'once')] })]);
  beats('A032', [A('cm_village_big', 'THE SHORE AT DIOMEDE, 2001 (NSF)', { over: [head('EVERYBODY HELPS', 'everybody', 200, 80, Yc)] })]);
  beats('A033', [
    V('cm_little_diomede_drone_2018', 'DIOMEDE VILLAGE', { over: [low('ONE SMALL STORE', 'one')] }),
    Q('In', 'HEATING FUEL, DIOMEDE, 2017', '$6.50', 'A GALLON', null, 'Source: Alaska Dept. of Labor, Alaska Economic Trends (Dec 2018)'),
  ]);
  beats('A034', [I('px_snow_sea_storm2', 'A WINTER STORM AT SEA', { over: [low('2015: ~3 WEEKS WITHOUT FLIGHTS', 'three')] })]);

  // ===== CH4 =====
  chapter('A035', 4, "What's for dinner?");
  beats('A035', [V('voa_village_snow', 'DIOMEDE IN WINTER (VOA, 2019)', { rate: 0.55 })]);
  beats('A036', [
    V('voa_shore_tanks', 'THE WATER TANK, DIOMEDE (VOA, 2019)', { over: [low('SPRING WATER → BIG TANKS', 'spring')] }),
    V('voa_boardwalk_carry', 'ON THE BOARDWALK, DIOMEDE (VOA, 2019)', { cutW: 'Many', rate: 0.7 }),
  ]);
  beats('A037', [V('cm_airscape_1941_b', 'LITTLE DIOMEDE FROM THE AIR, 1941', { over: [low('DIESEL GENERATORS', 'diesel')] })]);
  beats('A038', [I('px_classroom', 'A CLASSROOM', { over: [low('~2 DOZEN STUDENTS · PRE-K TO 12', 'couple')] })]);
  beats('A039', [A('cm_airscape_1941_a', 'LITTLE DIOMEDE FROM THE AIR, 1941', { over: [head('DRY SINCE 1978', 'dry', 200, 80, Yc)] })]);
  beats('A040', [
    V('cm_walrus_ice_2', 'WALRUS ON BERING SEA ICE (NOAA)', { over: [low('WALRUS · SEALS · CRAB · FISH', 'walrus')] }),
    I('px_seal_coast', 'A SEAL', { cutW: 'crab' }),
  ]);
  beats('A041', [
    V('voa_sea_ice_hunters', 'HUNTERS ON THE SEA ICE (VOA, 2019)', { rate: 0.6, over: [low('SPRING WALRUS HUNT', 'spring')] }),
    V('cm_walrus_pup', 'WALRUS AND PUP, NORTH BERING SEA (USFWS)', { cutW: 'teachers' }),
  ]);
  beats('A042', [
    I('px_gannet_colony', 'A SEABIRD COLONY', { over: [head('~2 MILLION SEABIRDS', 'two', 200, 80, Yc)] }),
    V('voa_cliff_rocks', 'GREEN CLIFFS OF LITTLE DIOMEDE (VOA, 2019)', { cutW: 'Plants', rate: 0.7 }),
  ]);
  beats('A043', [
    A('cm_man_walrus_ivory', 'A DIOMEDE MAN WITH WALRUS IVORY, 1910s'),
    A('cm_ivory_figure_met', 'OLD BERING SEA IVORY FIGURE (THE MET)', { cutW: 'Diomede' }),
  ]);
  beats('A044', [V('cm_little_diomede_2014_2', 'LITTLE DIOMEDE', { over: [low('GRAVES UNDER STONES', 'stones')] })]);

  // ===== CH5 =====
  chapter('A045', 5, 'When the sea forgets to freeze');
  beats('A045', [V('nasa_spring_ice_bering', 'THE BERING STRAIT FROZEN (NASA)', { over: [low('DECEMBER → JUNE: FROZEN', 'December')] })]);
  beats('A046', [V('noaa_bering_ice_free_2019', 'BERING SEA, APRIL 2019 (NOAA)', { over: [head("THE STRAIT DIDN'T FREEZE", 'freeze', 200, 72, Yc)] })]);
  beats('A047', [
    I('px_dark_sea_storm', 'A WINTER STORM AT NIGHT', { over: [low('FEB 2018: 86 MPH GUSTS', 'eighty-six')] }),
    I('px_ice_floes_fog', 'BROKEN SEA ICE', { cutW: 'threw' }),
  ]);
  beats('A048', [I('px_arctic_sea_drone', 'OPEN ARCTIC WATER')]);
  beats('A049', [
    V('voa_village_aerial', 'DIOMEDE VILLAGE (VOA, 2019)', { rate: 0.6 }),
    S('bars', { cutW: 'In', title: 'DIOMEDE POPULATION', sub: 'US Census', max: 190, items: [{ label: '1990', v: 178, text: '178', color: C('iceL'), at: 0.4 }, { label: '2020', v: 83, text: '83', color: Yc, w: 'twenty' }], source: 'Source: US Census' }),
    V('cm_little_diomede_2014_1', 'DIOMEDE VILLAGE', { cutW: "There's" }),
  ]);

  // ===== ENDING =====
  beats('A050', [
    V('cm_big_diomede_from_little', 'TOMORROW ISLAND, SEEN FROM YESTERDAY ISLAND'),
    I('px_aurora_sky', 'NIGHT SKY', { cutW: 'across' }),
  ]);
  beats('A051', [V('voa_islands_aerial', 'THE DIOMEDE ISLANDS (VOA, 2019)', { rate: 0.6, over: [head('3,000 YEARS', 'three', 200, 84, Yc)] })]);
  beats('A052', [
    V('voa_big_diomede_snow', 'BIG DIOMEDE ACROSS THE ICE (VOA, 2019)', { rate: 0.7, over: [head('WOULD YOU LIVE HERE?', null, 200, 84, Yc)] }),
    V('voa_dancers', 'DIOMEDE VILLAGE (VOA, 2019)', { cutW: 'And' }),
  ]);
  add(T.tl.voiceEnd + 0.4, S('endscreen', {}), 'fade');
  return out;
}
module.exports = { assets, build, defaultTrans: 'cut', splitOver: 4.5, splitTo: 3, smooth: true };
