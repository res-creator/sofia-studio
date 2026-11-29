// EP22 Rjukan — real Rjukan photos (Wikimedia Commons, Flickr CC, Pixabay), generic winter B-roll from Pixabay (labelled ILLUSTRATIVE). No AI images.
// No free-licence photo of the sun mirrors themselves exists, so the mirrors are shown with our own diagram (scene sunvalley).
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

const K = { winterValley: 'fl_winter_valley', fromGaustaW: 'cm_rjukan_from_gausta_winter', pxSunPeaks: 'px_sun_over_peaks', square: 'cm_square', squareStreet: 'cm_square_from_street',
  pano1: 'cm_panorama_2', pano2: 'cm_panorama_1', fallsAuto: 'cm_rjukanfossen_autochrome', pxLightning: 'px_lightning_storm', mana: 'cm_mana_river_town', gaustaWinter: 'cm_gausta_winter_2014',
  vemorkAuto: 'cm_vemork_autochrome_1910', cableBW: 'cm_cablecar_valley_bw', cableWide: 'cm_cablecar_wide_bw', cableWoman: 'cm_cablecar_woman_1954', hwCellar: 'cm_heavy_water_cellar', pxSunbeam: 'px_winter_walk_sunbeam',
  eyde: 'cm_sam_eyde_1910', eydeStatue: 'cm_sam_eyde_statue', fos1890: 'cm_rjukanfos_1890', fos1880: 'cm_rjukanfos_1880s', pxWaterfall: 'px_twin_waterfall_norway', birkeland: 'cm_birkeland', birkLab: 'cm_birkeland_lab',
  arc: 'cm_arc_flame', arcFurnace: 'cm_arc_furnace_rjukan', pxWheat: 'px_wheat_golden', rjukanLine: 'cm_rjukan_line', ferry1942: 'cm_ferry_ammonia_1942', ferry: 'cm_ferry_ammonia',
  falls1912: 'cm_rjukan_fos_power_1912', plants1916: 'cm_rjukan_plants_1916', street1913: 'cm_ingolfslandbakken_1913', singsing: 'cm_singsing_1918', valleyAuto1: 'cm_valley_autochrome_1', valleyAuto2: 'cm_valley_autochrome_2',
  laundry: 'cm_dornberger_laundry_1922', arbeider: 'cm_arbeidergata', birkGate: 'cm_birkelands_gate', tronstad: 'cm_tronstads_gate', panoView: 'cm_station_from_gvepseborg', gausta1880: 'cm_gaustafjeld_1880s',
  gvepseborg: 'cm_gvepseborg_station', pxCable: 'px_cable_car_mountains', flKrossView: 'fl_krossobanen_view', cabin: 'cm_krossobanen_cabin',
  vemork1940: 'cm_vemork_bw_1940s', vemorkPipes: 'cm_vemork_pipes_1968', pxHeavyWater: 'pxp_heavy_water', pxSnowyClimb: 'px_snowy_climb', ronneberg: 'cm_ronneberg_statue', flWinterValley: 'fl_winter_valley',
  flVemorkW: 'fl_vemork_winter', hwMemorial: 'cm_heavy_water_memorial', flVemorkSnow: 'fl_vemork_snow', pxVemork: 'pxp_vemork', turb1: 'cm_vemork_turbines_1', vemorkTurb2: 'cm_vemork_turbines_2', turb3: 'cm_vemork_turbines_3',
  pxWinterWalk: 'px_winter_people_walk', tveito: 'cm_tveitoparken', library: 'cm_rjukan_library', pxSnowSun: 'px_snow_sun_drone', pxFogSun: 'px_fog_sun_winter', pxWinterPeople: 'px_winter_people_walk',
  admin: 'cm_admini_rjukan', iceClimb: 'cm_ice_climb_juvsoyla', flIce2: 'fl_ice_climber_2', pxSki: 'px_ski_resort_aerial', pxGausta: 'pxp_gaustatoppen', summit: 'cm_gausta_summit_2012', flGaustaView: 'fl_gausta_snow_view',
  fallsOld: 'cm_falls_and_plant_old', flValley: 'fl_valley_gausta' };
const G = { rju: { lon: 8.59, lat: 59.88 }, osl: { lon: 10.75, lat: 59.91 } };
const GL = (o = {}) => ({ relief: true, borders: true, lon: 8.6, lat: 59.9, R: 2600, ...o });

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

  // ===== COLD OPEN =====
  beats('A001', [
    V(K.winterValley, 'RJUKAN VALLEY IN WINTER', { over: [low('LATE SEPTEMBER', 'September')] }),
    V(K.fromGaustaW, 'RJUKAN FROM GAUSTATOPPEN, MARCH 2019', { cutW: 'It' }),
    V(K.pxSunPeaks, 'SUN OVER THE MOUNTAINS · ' + IL, { cutW: 'March', over: [low('BACK IN MARCH', 'March')] }),
  ], { start: 0 });
  beats('A002', [S('sunvalley', { mode: 'mirror', at: 0.2 }), V(K.square, 'RJUKAN TOWN SQUARE', { cutW: 'pointed' })]);
  beats('A003', [V(K.pano1, 'RJUKAN, NORWAY', { over: [head('WHY BUILD IT HERE?', 'Why', 200, 80)] })]);
  beats('A004', [V(K.pano2, 'RJUKAN'), V(K.fallsAuto, 'RJUKANFOSSEN, 1910', { cutW: 'The', over: [low('A WATERFALL', 'waterfall')] }), A(K.arc, 'AN ELECTRIC ARC FLAME', { cutW: 'homemade', over: [low('HOMEMADE LIGHTNING', 'lightning')] }), V(K.squareStreet, 'RJUKAN TODAY', { cutW: 'very' })]);
  beats('A005', [
    S('globe', GL({ lon: [[0, 12], [3, 8.6]], lat: [[0, 61], [3, 59.88]], R: [[0, 900], [3, 5200]], pins: [{ ...G.rju, label: 'RJUKAN', at: 1.2 }] })),
    V(K.mana, 'RJUKAN AND THE MÅNA RIVER', { cutW: 'deep', over: [low('~3,000 PEOPLE', 'thousand')] }),
    V(K.gaustaWinter, 'GAUSTATOPPEN, 1,883 M', { cutW: 'Right', over: [low('~1 MILE ABOVE THE ROOFS', 'mile')] }),
  ]);
  beats('A006', [
    V(K.vemorkAuto, 'VEMORK, 1910', { over: [low('1 · WHY IT\'S HERE', 'here')] }),
    V(K.cableBW, 'KROSSOBANEN ABOVE RJUKAN', { cutW: 'how', over: [low('2 · CHASING THE SUN', 'sun')] }),
    V(K.hwCellar, 'THE HEAVY WATER CELLAR, VEMORK', { cutW: 'the', n: 2, over: [low('3 · THE NIGHT', 'night')] }),
    V(K.pxSunbeam, 'WINTER SUN · ' + IL, { cutW: 'and', n: 2, over: [low('4 · THE MIRRORS', 'January')] }),
  ]);
  add(T.e('A006') + 0.15, S('title', { lines: ['THE TOWN THAT', 'BUILT A SUN'], hl: 1, img: K.pano1, credit: '', brand: true, sfx: 'riser' }), 'cut');

  // ===== CH1 =====
  chapter('A007', 1, 'Lightning in a valley');
  beats('A007', [A(K.eyde, 'SAM EYDE, 1910', { over: [low('SAM EYDE', 'Eyde')] }), V(K.eydeStatue, 'STATUE OF SAM EYDE, RJUKAN', { cutW: 'An' })]);
  beats('A008', [A(K.fos1890, 'RJUKANFOSSEN, 1890', { over: [low('1903: HE BUYS THE FALLS', 'three')] }), A(K.fos1880, 'RJUKANFOSSEN, 1880s', { cutW: 'Tourists' }), Q('drops', 'RJUKANFOSSEN', '~104 METERS', null, '≈ A 30-STORY BUILDING', 'Source: Store norske leksikon; Wikipedia')]);
  beats('A009', [V(K.pxWaterfall, 'WATERFALL · ' + IL), A(K.birkeland, 'KRISTIAN BIRKELAND', { cutW: 'Because', over: [low('KRISTIAN BIRKELAND', 'Birkeland')] }), A(K.birkLab, 'BIRKELAND\'S LABORATORY', { cutW: 'fertilizer' })]);
  beats('A010', [A(K.arc, 'AN EARLY ARC FURNACE (MUSEUM PIECE)', { over: [low('A DISC OF ELECTRIC FIRE', 'disc')] }), V(K.pxLightning, 'STORM SKY · ' + IL, { cutW: 'It', over: [low('NITROGEN FROM THE AIR', 'nitrogen')] }), V(K.pxWheat, 'FARM FIELD · ' + IL, { cutW: 'turned', over: [low('NITROGEN → FERTILIZER', 'fertilizer')] })]);
  beats('A011', [A(K.arcFurnace, 'ELECTRIC ARC FURNACE, RJUKAN'), Q('started', 'DECEMBER 1905', 'NORSK HYDRO', null, 'FOUNDED BY EYDE & BIRKELAND', 'Source: Hydro company history')]);
  beats('A011B', [A(K.rjukanLine, 'THE RJUKAN LINE'), A(K.ferry1942, 'RAIL FERRY "AMMONIA", 1942', { cutW: 'then', over: [low('TRAINS ON A FERRY', 'ferry')] }), V(K.ferry, 'THE FERRY AMMONIA TODAY', { cutW: 'all' })]);
  beats('A012', [A(K.falls1912, 'RJUKAN FALLS POWER HOUSE, 1912'), A(K.vemorkAuto, 'VEMORK POWER STATION, 1910', { cutW: 'When' }), Q('biggest', 'VEMORK, 1911', 'WORLD\'S BIGGEST', 'POWER PLANT', null, 'Sources: Store norske leksikon; Wikipedia')]);
  beats('A013', [A(K.plants1916, 'RJUKAN I & II, 1916'), A(K.street1913, 'RJUKAN, 1913', { cutW: 'So' }), V(K.singsing, 'WORKERS\' HOUSING, 1918', { cutW: 'All' })]);
  beats('A014', [A(K.valleyAuto1, 'THE VALLEY TOWARDS RJUKAN, 1910'), Q('eight', 'RJUKAN, 1920', '8,000+', null, 'PEOPLE', 'Source: Wikipedia (8,350 in 1920)')]);
  beats('A015', [V(K.valleyAuto2, 'THE RJUKAN VALLEY, 1910')]);

  // ===== CH2 =====
  chapter('A016', 2, 'Chasing the sun');
  beats('A016', [V(K.fromGaustaW, 'RJUKAN FROM GAUSTATOPPEN, MARCH 2019'), S('sunvalley', { mode: 'shadow', at: 0.3, cutW: 'And' })]);
  beats('A017', [V(K.winterValley, 'THE VALLEY IN WINTER', { over: [low('DAYLIGHT, BUT NO DIRECT SUN', 'daylight')] }), A(K.laundry, 'CARL DØRNBERGER, WINTER IN RJUKAN, 1922', { cutW: 'For' })]);
  beats('A018', [V(K.arbeider, 'WORKERS\' HOUSES, RJUKAN'), V(K.birkGate, 'ENGINEERS\' HOUSES, HIGHER UP', { cutW: 'And', over: [low('BOSSES: HIGHER UP', 'bosses')] }), V(K.tronstad, 'HOUSES, RJUKAN', { cutW: 'The', n: 3, over: [low('WORKERS: LOWER DOWN', 'workers')] })]);
  beats('A019', [V(K.birkGate, 'ENGINEERS\' HOUSES, RJUKAN', { over: [head('SUN DEPENDED ON YOUR JOB', 'job', 200, 64)] })]);
  beats('A020', [A(K.street1913, 'RJUKAN, 1913', { over: [low('1913: A BOOKKEEPER\'S IDEA', 'bookkeeper')] }), V(K.pxSunPeaks, 'SUN ON THE PEAKS · ' + IL, { cutW: 'Why', over: [low('MIRRORS ON THE MOUNTAIN?', 'mirrors')] })]);
  beats('A021', [A(K.eyde, 'SAM EYDE'), A(K.gausta1880, 'THE VALLEY, 1880s', { cutW: 'But' })]);
  beats('A022', [A(K.cableWide, 'KROSSOBANEN, RJUKAN', { over: [low('PLAN B: 1928', 'twenty-eight.')] }), S('sunvalley', { mode: 'cable', at: 0.2, cutW: 'the' })]);
  beats('A023', [A(K.cableBW, 'KROSSOBANEN, BEFORE 1961', { over: [low('A GIFT FROM NORSK HYDRO', 'gift')] }), A(K.cableWoman, 'WATCHING KROSSOBANEN, 1954', { cutW: 'It', over: [low('FIRST IN NORTHERN EUROPE', 'Northern')] }), V(K.gvepseborg, 'GVEPSEBORG, THE TOP STATION', { cutW: 'In', over: [low('UP TO 886 M · ~5 MIN', 'minutes')] })]);
  beats('A024', [V(K.pxCable, 'CABLE CAR · ' + IL), V(K.flKrossView, 'VIEWPOINT AT KROSSOBANEN', { cutW: 'Then' })]);
  beats('A025', [V(K.cableWide, 'KROSSOBANEN, RJUKAN'), V(K.cabin, 'A KROSSOBANEN CABIN, 2004', { cutW: 'Right', over: [low('CLOSED FOR REPAIRS', 'closed')] })]);

  // ===== CH3 =====
  chapter('A026', 3, 'The night the world needed Rjukan');
  beats('A026', [V(K.vemork1940, 'VEMORK, 1940s')]);
  beats('A027', [V(K.vemorkPipes, 'VEMORK, 1968'), V(K.hwCellar, 'THE HEAVY WATER CELLAR, VEMORK', { cutW: 'It', over: [low('HEAVY WATER', 'heavy')] }), V(K.pxHeavyWater, 'HEAVY WATER EXHIBIT, VEMORK', { cutW: 'And' })]);
  beats('A028', [V('px_norway_river_snow', 'WINTER · ' + IL, { over: [low('FEBRUARY 1943', 'forty-three,')] }), V(K.ronneberg, 'STATUE OF JOACHIM RØNNEBERG', { cutW: 'led', over: [low('JOACHIM RØNNEBERG, 23', 'Rønneberg')] }), V('px_ski_resort_aerial', 'MOUNTAIN PLATEAU IN WINTER · ' + IL, { cutW: 'skied' })]);
  beats('A029', [V(K.flVemorkW, 'VEMORK IN WINTER', { over: [low('27–28 FEB 1943', 'February')] }), V(K.hwMemorial, 'HEAVY WATER SABOTAGE MEMORIAL', { cutW: 'And', over: [low('NOT A SHOT FIRED', 'fight')] })]);
  beats('A030', [V(K.flVemorkSnow, 'VEMORK'), V(K.pxVemork, 'VEMORK TODAY: A MUSEUM', { cutW: 'Today' }), V(K.turb1, 'TURBINE HALL, VEMORK', { cutW: 'and' })]);

  // ===== CH4 =====
  chapter('A031', 4, 'Here comes the sun');
  beats('A031', [V('pxp_rjukan_panorama_1', 'THE RJUKAN VALLEY', { over: [low('2002: MARTIN ANDERSEN', 'Andersen')] })]);
  beats('A032', [V(K.pxWinterWalk, 'WINTER WALK · ' + IL), V(K.tveito, 'TVEITOPARKEN, RJUKAN', { cutW: 'And', n: 2 }), V(K.fromGaustaW, 'THE VALLEY IN LATE AUTUMN SHADE', { cutW: 'Until', over: [low('~28 SEPTEMBER: GONE', 'gone')] })]);
  beats('A033', [A(K.valleyAuto1, 'THE RJUKAN VALLEY, 1910', { over: [low('THE 1913 IDEA', 'nineteen')] }), Q('Viganella', 'VIGANELLA, ITALY (2006)', 'A MIRROR', 'ON A MOUNTAIN', null, 'Source: Wikipedia; Reuters'), V('cm_gausta_spring', 'GAUSTATOPPEN ABOVE THE VALLEY', { cutW: 'So', over: [low('IF THEY CAN DO IT…', 'so')] })]);
  beats('A034', [V(K.library, 'RJUKAN, ON THE SQUARE', { over: [low('YEARS OF MEETINGS', 'meetings')] }), V('cm_tveito_school', 'TVEITO SCHOOL, RJUKAN', { cutW: 'final', over: [low('THE BILL: ~5 MILLION KRONER ≈ $850,000', 'final')] })]);
  beats('A035', [Q(null, 'SOLSPEILET', '3 MIRRORS', '17 M² EACH', '742 M · ~450 M ABOVE THE SQUARE', 'Source: Visit Rjukan'), S('sunvalley', { mode: 'mirror', at: 0.1, cutW: 'square' })]);
  beats('A036', [V(K.pxSnowSun, 'SUN AND SNOW · ' + IL, { over: [low('SOLAR-POWERED', 'powered')] }), V(K.pxFogSun, 'WINTER SUN · ' + IL, { cutW: 'Every', over: [low('ADJUSTS EVERY FEW SECONDS', 'adjust')] })]);
  beats('A037', [V(K.square, 'RJUKAN TOWN SQUARE', { over: [low('30 OCTOBER 2013', 'thirtieth')] })]);
  beats('A038', [V(K.squareStreet, 'RJUKAN TOWN SQUARE', { over: [low('~1,000 PEOPLE CAME', 'whole')] }), V(K.pxSunbeam, 'WINTER SUN · ' + IL, { cutW: 'In' })]);
  beats('A039', [S('sunvalley', { mode: 'mirror', at: 0 }), Q('six', 'THE SUN SPOT', '~600 M²', null, '≈ 2 TENNIS COURTS', 'Sources: NPR; Atlas Obscura')]);
  beats('A040', [V(K.library, 'RJUKAN, ON THE SQUARE'), V(K.pano2, 'RJUKAN', { cutW: 'Three', over: [low('~3,000 PEOPLE', 'thousand')] })]);
  beats('A041', [V(K.pxFogSun, 'WINTER SUN · ' + IL), V(K.pxWinterPeople, 'A WINTER WALK · ' + IL, { cutW: 'close' })]);

  // ===== CH5 =====
  chapter('A042', 5, 'The town in the shade, today');
  beats('A042', [V(K.admin, 'NORSK HYDRO OFFICES, RJUKAN', { over: [low('FACTORY CLOSED 1991', 'ninety-one,')] }), V(K.mana, 'RJUKAN TODAY', { cutW: 'and' })]);
  beats('A043', [V(K.vemorkTurb2, 'VEMORK, TODAY'), Q('UNESCO', '5 JULY 2015', 'UNESCO', 'WORLD HERITAGE', 'RJUKAN–NOTODDEN', 'Source: UNESCO')]);
  beats('A044', [V(K.iceClimb, 'ICE CLIMBING, JUVSØYLA, RJUKAN', { over: [low('FROZEN WATERFALLS', 'frozen')] }), V(K.flIce2, 'ICE CLIMBING, RJUKAN', { cutW: 'Skiers' }), V(K.pxSnowyClimb, 'SKI TOURING · ' + IL, { cutW: 'History' }), V(K.turb3, 'VEMORK MUSEUM', { cutW: 'And' })]);
  beats('A044B', [V(K.gaustaWinter, 'GAUSTATOPPEN'), V(K.pxGausta, 'BELOW GAUSTATOPPEN', { cutW: 'During', over: [low('COLD WAR: A TUNNEL RAILWAY INSIDE', 'railway')] }), V(K.summit, 'GAUSTATOPPEN SUMMIT', { cutW: 'Today' }), V(K.flGaustaView, 'VIEW FROM GAUSTATOPPEN', { cutW: 'And', over: [low('≈ 1/6 OF NORWAY', 'sixth')] })]);
  beats('A045', [V(K.fallsOld, 'RJUKANFOSSEN AND THE FIRST POWER PLANT'), V('cm_gaustafjeld_lake_1880s', 'THE VALLEY, 1880s', { cutW: 'The' }), S('sunvalley', { mode: 'all', at: 0, cutW: 'And' })]);

  // ===== END =====
  beats('A046', [V(K.winterValley, 'RJUKAN IN WINTER'), V(K.pxSunPeaks, 'SUN ON THE PEAKS · ' + IL, { cutW: 'And' }), S('sunvalley', { mode: 'mirror', at: 0, cutW: 'send' })]);
  beats('A047', [V(K.pano1, 'RJUKAN', { over: [{ ...head('SUNNY SQUARE OR CABLE CAR?', 'cable', 200, 64, Yc), scrim: true }] }), V(K.flValley, 'RJUKAN AND GAUSTATOPPEN', { cutW: 'Tell' })]);
  add(T.tl.voiceEnd + 0.4, S('endscreen', {}), 'fade');
  return out;
}
module.exports = { assets, build, defaultTrans: 'cut', splitOver: 4.5, splitTo: 3, smooth: true };
