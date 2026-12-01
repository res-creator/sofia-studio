// EP25 Colma — real Colma / San Francisco photos (Wikimedia Commons, LoC, NARA), generic B-roll from Pixabay (labelled ILLUSTRATIVE). No AI images.
// No free photo of the funeral streetcar, the Laurel Hill mound, the Buena Vista gutters or Lucky Chances: cards / illustrative footage instead. Light tone, never morbid.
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
    list.forEach((sh, k) => { if (k > 0 && sh && sh.p.cutW) { const t = T.at(pid, sh.p.cutW, sh.p.cutN || 1) - 0.35; if (t > ts[k - 1] + 1.5 && (k + 1 >= ts.length || t < ts[k + 1] - 1.5)) ts[k] = t; delete sh.p.cutW; delete sh.p.cutN; } else if (sh) { delete sh.p.cutW; delete sh.p.cutN; } });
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
  const MA = { motion: 'A' }, MD = { motion: 'D' }, MDc = { motion: 'D', fit: 'contain' };
  const K = { hall: 'cm_colma_town_hall', cyGolf: 'cm_cypress_golf_sunset_view', cyBW: 'cm_cypress_lawn_memorial_park_cemeter', homePeace: 'cm_home_of_peace_colma', molloy: 'cm_molloy_s_colma_california',
    airQuiet: 'cm_quiet_colma_california_from_the_ai', norton: 'cm_the_grave_of_emperor_norton', vinfast: 'cm_vinfast_dealership_in_colma', metro: 'cm_280_metro_center', metroSign: 'cm_280_metro_center_sign',
    serra: 'cm_serra_center_sign_colma_california', angel: 'cm_angel_of_grief_pool', jewSunset: 'cm_sunset_at_the_jewish_cemetery_in_c', bart: 'cm_bart_bridge_over_el_camino_real_ma', tunnel: 'cm_tunnel_portal_south_of_colma_stati',
    loneMt: 'cm_catholic_cemetery_lone_mountain_sa', broderick: 'cm_broderick_s_monument_circa_1867_lo', calvary: 'cm_calvary_cemetery_and_the_point_lob', relocated: 'cm_catholics_relocated_from_mt_calvar',
    aerial: 'cm_colma_cemetery_city_aerial', cyPark: 'cm_cypress_lawn_memorial_park', hills: 'cm_hills_of_eternity_memorial_park_co', dimGrave: 'cm_joe_dimaggio_grave', leviTomb: 'cm_levi_strauss_mausoleum_front',
    hcGate: 'cm_main_gate_at_holy_cross_colma_cali', hcLodge: 'cm_old_lodge_at_holy_cross_colma_cali', hcSection: 'cm_section_of_holy_cross_cemetery_col', pets: 'cm_pets_rest_cemetery', pets2: 'cm_pets_rest_colma',
    town2: 'cm_town_of_colma_2', town3: 'cm_town_of_colma_3', sfo: 'cm_aerial_photo_of_san_bruno_colma_millbrae', monu: 'cm_american_monumental_co_colma_california', hdGarage: 'cm_280_metro_center_home_depot_garage', hcFog: 'cm_hc_fog', lodge2: 'cm_old_lodge_at_holy_cross_colma_california', sec2: 'cm_section_of_holy_cross_cemetery_colma_2', sec4: 'cm_section_of_holy_cross_cemetery_colma_4', sec8: 'cm_section_of_holy_cross_cemetery_colma_8', townNight: 'cm_town_of_colma', wood: 'cm_woodlawn_memorial_park_cemetery_en', wood2: 'cm_woodlawn_memorial_park_2', earpGrave: 'cm_wyatt_josephine_earp_grave', earpGrave2: 'cm_wyatt_earp_grabstaette' };
  const G = { colma: { lon: -122.46, lat: 37.676 }, sf: { lon: -122.42, lat: 37.775 } };

  // ===== COLD OPEN =====
  beats('A001', [V(K.aerial, 'COLMA FROM THE AIR', { ...MA, over: [low('~1,500 PEOPLE', 'fifteen')] })], { start: 0 });
  beats('A002', [V(K.hcSection, 'HOLY CROSS CEMETERY, COLMA', { over: [head('~1.5 MILLION GRAVES', 'million', 200, 88, Yc)] })]);
  beats('A003', [V(K.jewSunset, 'SUNSET IN A COLMA CEMETERY', { over: [low('1,000 TO 1', 'thousand')] }), V(K.hall, 'COLMA TOWN HALL', { cutW: 'And', over: [head('WHO RUNS IT?', 'runs', 200, 96)] })]);
  add(T.e('A003') + 0.15, S('title', { lines: ['THE TOWN OF', '1.5 MILLION GRAVES'], hl: 1, img: K.cyPark, credit: '', brand: true, sfx: 'riser' }), 'cut');

  // ===== CH1 =====
  chapter('A004', 1, 'The city that ran out of room');
  beats('A004', [S('globe', { lon: [[0, -122.3], [3, -122.44]], lat: [[0, 37.6], [3, 37.72]], R: [[0, 9000], [3, 30000]], pins: [{ ...G.sf, label: 'SAN FRANCISCO', at: 0.5, dy: -18 }, { ...G.colma, label: 'COLMA', at: 1.4, dy: 44 }] }), V(K.metro, 'COLMA AND SAN FRANCISCO FROM THE AIR', { cutW: 'About', over: [low('~2 SQUARE MILES', 'square')] }), V(K.airQuiet, 'COLMA FROM THE AIR', { cutW: 'right' })]);
  beats('A005', [Q(null, 'COLMA', '17 CEMETERIES', null, '~3/4 OF THE TOWN', 'Source: Town of Colma'), V(K.pets, 'PET\'S REST, COLMA', { cutW: 'one', over: [low('ONE JUST FOR PETS', 'pets')] }), V(K.cyGolf, 'COLMA', { cutW: 'Together' })]);
  beats('A006', [V(K.town2, 'COLMA TOWN HALL', { over: [low('THE TOWN MOTTO', 'motto')] }), V(K.lodge2, 'COLMA', { cutW: 'printed', over: [head('"IT\'S GREAT TO BE ALIVE IN COLMA"', 'alive', 200, 64, Yc)] })]);
  beats('A007', [V(K.angel, 'ANGEL OF GRIEF, COLMA', { over: [low('GRAVES PAY NO TAXES', 'taxes')] }), I('px_calc', 'COUNTING MONEY', { cutW: 'So', over: [low('WHO PAYS THE BILLS?', 'bills')] }), V(K.hcGate, 'MAIN GATE, HOLY CROSS CEMETERY', { cutW: 'First' })]);
  beats('A008', [I('px_golden_gate_fog', 'GOLDEN GATE IN FOG')]);
  beats('A009', [I('px_gold_pan', 'PANNING FOR GOLD', { over: [low('THE GOLD RUSH', 'Gold')] }), I('px_sf_street', 'SAN FRANCISCO', { cutW: 'And', over: [low('NOWHERE TO BURY PEOPLE', 'bury')] })]);
  beats('A010', [A(K.loneMt, 'CATHOLIC CEMETERY, LONE MOUNTAIN, SAN FRANCISCO, 1860s', { ...MD, over: [low('LONE MOUNTAIN CEMETERIES', 'Lone')] }), A(K.broderick, 'BRODERICK MONUMENT, LONE MOUNTAIN, c. 1867', { ...MDc, cutW: 'Back', over: [low('THEN: THE COUNTRYSIDE', 'countryside')] })]);
  beats('A011', [A(K.calvary, 'CALVARY CEMETERY, SAN FRANCISCO (BANCROFT LIBRARY)', { ...MD, over: [low('THE CITY GREW AROUND THEM', 'wrapped')] }), I('px_sf_clouds', 'SAN FRANCISCO', { cutW: 'houses' })]);
  beats('A012', [A(K.loneMt, 'LONE MOUNTAIN CEMETERY, 1860s', { ...MD, over: [low('PRIME LAND FULL OF GRAVES', 'graves')] }), I('px_sf_bench', 'SAN FRANCISCO TODAY', { cutW: 'Some', over: [low('"BAD FOR PUBLIC HEALTH"', 'health')] })]);
  beats('A013', [A(K.calvary, 'CALVARY CEMETERY, SAN FRANCISCO', { ...MD }), Q('It', 'SAN FRANCISCO, ~1900', 'NO NEW', 'BURIALS', null, 'Source: SF Board of Supervisors (1900)')]);
  beats('A014', [I('px_gavel', 'GAVEL', { over: [low('1912: "A PUBLIC NUISANCE"', 'nuisance')] }), A(K.broderick, 'LONE MOUNTAIN CEMETERY, c. 1867', { ...MDc, cutW: 'Almost' }), Q('Today', 'SAN FRANCISCO TODAY', 'ONLY 2', 'CEMETERIES LEFT', null, 'Sources: SF Chronicle; Presidio Trust')]);
  beats('A015', [I('px_golden_gate_fog', 'SAN FRANCISCO', { in: 8, over: [head('WHERE DO THEY GO?', 'Where', 200, 88, Yc)] })]);

  // ===== CH2 =====
  chapter('A016', 2, 'The great move');
  beats('A016', [V(K.metro, 'JUST OVER THE HILL', { ...MA })]);
  beats('A017', [V(K.sfo, 'SOUTH OF SAN FRANCISCO FROM THE AIR', { over: [low('BUYING FARMLAND IN COLMA', 'farmland')] }), V(K.hcLodge, 'OLD LODGE, HOLY CROSS', { cutW: 'The', over: [low('HOLY CROSS, 1887', 'Holy')] }), A(K.cyBW, 'CYPRESS LAWN', { ...MD, cutW: 'Cypress', over: [low('CYPRESS LAWN, 1892', 'Cypress')] })]);
  beats('A018', [V(K.airQuiet, 'COLMA FROM THE AIR', { over: [low('CHEAP LAND · GENTLE HILLS', 'hills')] }), V(K.sec2, 'HOLY CROSS, COLMA', { cutW: 'and', over: [low('A RAILROAD THROUGH THE MIDDLE', 'railroad')] })]);
  beats('A019', [V(K.bart, 'COLMA BART, EL CAMINO REAL', { over: [low('A TRIP IN ITSELF', 'trip')] }), V(K.tunnel, 'RAIL LINE NEAR COLMA', { cutW: 'In', cutN: 2, over: [low('1890s: 2 FUNERAL TRAINS A DAY', 'trains')] })]);
  beats('A020', [Q(null, 'THE FUNERAL STREETCAR', 'CASKET · FAMILY', 'EVERYONE ELSE', '3 COMPARTMENTS', 'Source: Colma Historical Association'), I('px_sf_street', 'SAN FRANCISCO STREETCAR TRACKS', { cutW: 'It', in: 20 })]);
  beats('A021', [Q(null, 'THE FARE', 'CASKET: $10', 'MOURNERS: 10¢', null, 'Source: Colma Historical Association')]);
  beats('A022', [V(K.sec4, 'HOLY CROSS CEMETERY', { over: [low('FAMILIES SUED', 'sued')] }), V(K.sec8, 'HOLY CROSS CEMETERY', { cutW: 'and', over: [low('DECADES OF ARGUING', 'decades')] })]);
  beats('A023', [V(K.relocated, 'MEMORIAL TO GRAVES MOVED FROM MT. CALVARY, HOLY CROSS', { over: [low('1920s – 1940s', 'twenties')] }), Q('About', 'THE GREAT MOVE', '~150,000', 'GRAVES', 'MOVED TO COLMA', 'Source: SF Chronicle; Colma Historical Association')]);
  beats('A024', [I('px_money', 'CASH', { over: [low('~$10 A GRAVE', 'ten')] })]);
  beats('A025', [V(K.homePeace, 'HOME OF PEACE, COLMA', { over: [low('PAID: A NEW GRAVE', 'grave')] }), V(K.wood2, 'WOODLAWN, COLMA', { cutW: 'If', cutN: 2, over: [low('UNPAID: A SHARED PLACE', 'shared')] })]);
  beats('A026', [V(K.cyPark, 'CYPRESS LAWN', { ...MA, over: [low('A GRASSY HILL, AN OBELISK', 'obelisk')] })]);
  beats('A027', [Q(null, 'UNDER ONE HILL', '~35,000', 'PIONEERS', null, 'Source: Cypress Lawn'), V(K.hcFog, 'A COLMA CEMETERY IN FOG', { cutW: 'moved', over: [low('FROM LAUREL HILL, c. 1940', 'forty')] }), I('px_gold_pan', 'GOLD MINER', { cutW: 'Gold', in: 10, over: [low('MINERS · MERCHANTS · A SENATOR', 'senator')] })]);
  beats('A028', [V(K.cyGolf, 'COLMA', { over: [low('NO NAMES ON THE GRASS', 'grass')] }), I('px_calc', 'RECORDS', { cutW: 'But', in: 8, over: [low('EVERY PERSON IS ON RECORD', 'lies')] })]);
  beats('A029', [V(K.jewSunset, 'OLD HEADSTONES', { over: [head('THE OLD HEADSTONES?', 'headstones', 200, 80, Yc)] })]);
  beats('A030', [I('px_sf_clouds', 'SAN FRANCISCO', { in: 20, over: [low('BUENA VISTA PARK', 'Buena')] }), Q('If', 'BUENA VISTA PARK', 'GUTTERS MADE OF', 'OLD HEADSTONES', 'STILL READABLE TODAY', 'Source: Atlas Obscura; SF Rec & Park')]);
  beats('A031', [I('px_ocean_beach', 'OCEAN BEACH, SAN FRANCISCO', { over: [low('OCEAN BEACH', 'Ocean'), { ...low('SOMETIMES VISIBLE AT LOW TIDE', 'tide'), y: 900 }] })]);

  // ===== CH3 =====
  chapter('A032', 3, 'A town built by cemeteries');
  beats('A032', [V(K.hcGate, 'HOLY CROSS, COLMA', { over: [low('MORE GRAVES THAN ALMOST ANYWHERE', 'graves')] }), V(K.sec2, 'HOLY CROSS, COLMA', { cutW: 'But' })]);
  beats('A033', [Q(null, '1924', 'A NEW TOWN', null, 'CEMETERY OWNERS + A FEW NEIGHBORS', 'Source: Town of Colma'), V(K.town3, 'COLMA TOWN HALL', { cutW: 'together' })]);
  beats('A034', [V(K.wood, 'WOODLAWN, COLMA', { over: [head('"LAWNDALE"', 'Lawndale', 200, 96, Yc)] })]);
  beats('A035', [S('globe', { lon: -120.0, lat: 35.9, R: 2600, pins: [{ lon: -118.35, lat: 33.89, label: 'LAWNDALE (SOUTHERN CALIFORNIA)', at: 0.6, align: 'right', dx: -22 }, { ...G.colma, label: 'COLMA', at: 1.6 }] }), V(K.townNight, 'COLMA', { cutW: 'So', over: [low('1941: BACK TO "COLMA"', 'Colma')] })]);
  beats('A036', [V(K.molloy, 'MOLLOY\'S, COLMA', { over: [low('FAMOUS FOR FIGHTS', 'fights')] })]);
  beats('A037', [I('px_sf_bench', 'SAN FRANCISCO', { in: 8, over: [low('JUST OVER THE CITY LINE', 'line')] })]);
  beats('A038', [A('cm_johnson_ketchel', 'JACK JOHNSON vs STANLEY KETCHEL, COLMA, 1909', { ...MD, over: [low('1909: JOHNSON vs KETCHEL', 'Johnson')] }), Q('thousands', 'COLMA, 1909', 'THOUSANDS', 'OF FANS', null, 'Source: Library of Congress'), A('cm_johnson_ketchel', 'JACK JOHNSON vs STANLEY KETCHEL, 1909', { motion: 'C', spot: { x: 1000, y: 560, r: 300, at: 0.3 }, cutW: 'Johnson', cutN: 2, over: [low('KNOCKOUT, ROUND 12', 'twelfth')] })]);
  beats('A039', [A(K.cyBW, 'CYPRESS LAWN', { ...MD, over: [low('BIG CROWDS, LOUD CHEERING', 'cheering')] }), V(K.sec8, 'HOLY CROSS, COLMA', { cutW: 'just', over: [low('THE QUIETEST NEIGHBORS', 'quietest')] })]);

  // ===== CH4 =====
  chapter('A040', 4, 'Who lives here (sort of)');
  beats('A040', [V(K.hills, 'HILLS OF ETERNITY, COLMA')]);
  beats('A041', [A('cm_earp', 'WYATT EARP', { ...MDc, over: [low('WYATT EARP', 'Earp')] }), A('cm_earp_dodge', 'DODGE CITY PEACE COMMISSIONERS, 1883 (EARP, SEATED 2ND LEFT)', { ...MD, cutW: 'the', cutN: 2 })]);
  beats('A042', [V(K.earpGrave, 'WYATT & JOSEPHINE EARP, HILLS OF ETERNITY', { over: [low('NEXT TO HIS WIFE JOSEPHINE', 'Josephine')] }), V(K.hills, 'HILLS OF ETERNITY, COLMA', { cutW: 'in' })]);
  beats('A043', [V(K.earpGrave2, 'THE EARP HEADSTONE', { over: [low('1957: STOLEN!', 'stole')] }), I('px_golden_gate_fog', 'FOG', { cutW: 'Two', in: 14, over: [low('FOUND BY A COUNTRY ROAD', 'road')] }), V(K.earpGrave, 'THE EARP GRAVE TODAY', { cutW: 'Today', over: [low('NOW AT THE COLMA MUSEUM', 'museum')] })]);
  beats('A044', [V(K.norton, 'GRAVE OF EMPEROR NORTON, WOODLAWN', { over: [low('1859: JOSHUA NORTON', 'Norton')] }), Q('declared', 'JOSHUA NORTON, 1859', '"EMPEROR OF THE', 'UNITED STATES"', null, 'Source: SF Chronicle; Emperor Norton Trust')]);
  beats('A045', [I('px_sf_street', 'SAN FRANCISCO', { in: 40, over: [low('EVERYBODY LOVED IT', 'loved')] }), Q('When', 'HIS FUNERAL, 1880', '~10,000', 'PEOPLE', null, 'Source: SF Chronicle; Emperor Norton Trust')]);
  beats('A046', [V(K.wood, 'WOODLAWN, COLMA', { over: [low('1934: MOVED TO WOODLAWN', 'Woodlawn')] }), V(K.norton, 'EMPEROR NORTON\'S GRAVE', { cutW: 'with' })]);
  beats('A047', [A('cm_levi', 'LEVI STRAUSS', { ...MDc, over: [low('LEVI STRAUSS', 'Levi')] }), V(K.leviTomb, 'LEVI STRAUSS MAUSOLEUM, HOME OF PEACE', { cutW: 'Joe' }), A('cm_dimaggio', 'JOE DIMAGGIO', { ...MDc, cutW: 'DiMaggio', over: [low('JOE DIMAGGIO', 'DiMaggio')] }), A('cm_gage', 'PHINEAS GAGE WITH THE IRON ROD', { ...MDc, cutW: 'Phineas', over: [low('PHINEAS GAGE', 'Gage')] })]);
  beats('A048', [V(K.pets2, 'PET\'S REST, COLMA', { over: [low('PET\'S REST, 1947', 'opened')] }), V(K.pets, 'PET\'S REST', { cutW: 'thousands' })]);

  // ===== CH5 =====
  chapter('A049', 5, 'So who pays the bills?');
  beats('A049', [V(K.aerial, 'COLMA FROM THE AIR', { over: [low('MOSTLY CEMETERIES', 'cemeteries')] })]);
  beats('A050', [V(K.angel, 'A COLMA CEMETERY', { over: [low('GRAVES: NOT GREAT TAXPAYERS', 'taxpayers')] }), V(K.monu, 'HEADSTONE MAKER, COLMA', { cutW: 'In', over: [low('NONPROFIT CEMETERY: NO PROPERTY TAX', 'tax')] })]);
  beats('A051', [Q(null, 'PROPERTY TAX', '~7¢', null, 'OF EVERY DOLLAR STAYS IN COLMA', 'Source: Town of Colma budget')]);
  beats('A052', [V(K.vinfast, 'CAR DEALERSHIP, COLMA', { over: [head('CARS.', 'Cars', 200, 110, Yc)] })]);
  beats('A053', [I('px_dealer_lot', 'NEW CARS', { over: [low('SERRAMONTE BOULEVARD', 'Serramonte')] }), V(K.vinfast, 'CAR DEALERSHIP, COLMA', { cutW: 'Honda' }), I('px_money', 'CASH', { cutW: 'Every', in: 4, over: [low('SALES TAX → THE TOWN', 'tax')] })]);
  beats('A054', [V(K.serra, 'SERRA CENTER, COLMA', { over: [low('1986: BUILT ON A LANDFILL', 'landfill')] }), V(K.metroSign, '280 METRO CENTER, COLMA', { cutW: 'Big' })]);
  beats('A055', [I('px_cards', 'PLAYING CARDS', { over: [low('LUCKY CHANCES CARD ROOM', 'Lucky')] }), V(K.hdGarage, 'COLMA', { cutW: 'For', over: [low('THE TOWN\'S BIGGEST EMPLOYER', 'employer')] })]);
  beats('A056', [I('px_dealer_lot', 'NEW CARS', { in: 10, over: [low('SALES TAX + CARD ROOM TAX', 'card')] }), Q('about', 'COLMA\'S MAIN BUDGET, 2023', '~9 IN 10', 'DOLLARS', null, 'Source: Town of Colma budget')]);
  beats('A057', [V(K.sfo, 'COLMA FROM THE AIR', { over: [low('COLMA IS NERVOUS', 'nervous')] }), I('px_cards', 'CARDS', { cutW: 'tribes', in: 4, over: [low('2025: TRIBES SUE CARD ROOMS', 'sued')] }), I('px_gavel', 'COURT', { cutW: 'A', cutN: 2, over: [low('CASE DISMISSED · APPEALED', 'appealed')] })]);
  beats('A058', [V(K.hcSection, 'COLMA', { ...MA })]);
  beats('A059', [V(K.hall, 'COLMA TOWN HALL', { over: [low('THE MONEY KEEPS COMING', 'coming')] }), V(K.town2, 'COLMA TOWN HALL', { cutW: 'A', over: [low('OWN TOWN HALL · POLICE · PARKS', 'parks')] }), V(K.homePeace, 'COLMA', { cutW: 'Not' })]);

  // ===== CH6 =====
  chapter('A060', 6, 'It\'s great to be alive');
  beats('A060', [V(K.molloy, 'MOLLOY\'S, COLMA')]);
  beats('A061', [V(K.bart, 'COLMA BART', { over: [low('COMMUTE · SHOP · SCHOOL', 'school')] }), V(K.serra, 'SERRA CENTER', { cutW: 'And', over: [low('NO NOISE COMPLAINTS', 'noise')] })]);
  beats('A062', [I('px_flag', 'AMERICAN FLAG', { over: [low('MEMORIAL DAY', 'Memorial')] })]);
  beats('A063', [V(K.wood2, 'WOODLAWN, COLMA', { over: [low('FILLING UP', 'filling')] })]);
  beats('A064', [Q(null, 'ONE CEMETERY MANAGER', 'A FEW ACRES LEFT', null, '~A DECADE\'S WORTH', 'Source: SF Chronicle')]);
  beats('A065', [V(K.relocated, 'HOLY CROSS', { over: [low('MORE CREMATIONS', 'cremation')] })]);
  beats('A066', [V(K.metroSign, 'COLMA', { over: [low('NOW COLMA IS RUNNING OUT OF ROOM', 'itself')] })]);
  beats('A067', [I('px_sf_clouds', 'SAN FRANCISCO', { in: 35 }), V(K.townNight, 'COLMA', { cutW: 'and' })]);
  beats('A068', [V(K.hcFog, 'COLMA', { over: [low('A MOTTO LIKE NO OTHER', 'motto')] }), V(K.town3, 'COLMA TOWN HALL', { cutW: 'It\'s', over: [head('"IT\'S GREAT TO BE ALIVE IN COLMA"', 'alive', 200, 64, Yc)] })]);
  beats('A069', [V(K.hcLodge, 'HOLY CROSS, COLMA', { over: [{ ...head('WOULD YOU LIVE HERE?', 'live', 200, 72, Yc), scrim: true }] }), V(K.dimGrave, 'COLMA', { cutW: 'And' })]);
  add(T.tl.voiceEnd + 0.4, S('endscreen', {}), 'fade');
  return out;
}
module.exports = { assets, build, defaultTrans: 'cut', splitOver: 4.5, splitTo: 3, smooth: true };
