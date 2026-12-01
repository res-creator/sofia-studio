// EP24 Kalaupapa — real Kalaupapa photos (Wikimedia Commons, NPS), generic Hawaii B-roll from Pixabay (labelled ILLUSTRATIVE). No AI images.
// No photos of living residents (park rule: no photos without written permission). No free photo of Bernard Punikaʻia, the nursery or the 2026 events: cards instead.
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
  const K = { church: 'cm_a_church_on_the_kalawao_side_of_the_peni', beach: 'cm_beach_at_kalaupapa', mission: 'cm_catholic_mission_kalaupapa_photograph_by', cem: 'cm_cemetery_for_patients_of_the_kalaupapa_c',
    dam1888: 'cm_edward_clifford_damien_in_1888', clif1: 'cm_edward_clifford_view_of_the_kalaupapa_se', entry: 'cm_entry_to_the_kalaupapa_historic_park', damGrave: 'cm_father_damien_grave', dam1878: 'cm_father_damien_in_1878',
    damBoys: 'cm_father_damien_with_boys_of_the_settlemen', damChoir: 'cm_father_damien_with_the_kalawao_girls_cho', fumig: 'cm_fumigation_hall_kalaupapa', marGrave: 'cm_grave_of_st_marianne_cope_at_kalaupapa',
    vilCliffs: 'cm_kalaupapavillagecliffs', apApproach: 'cm_kalaupapa_airport_approach', apTerm: 'cm_kalaupapa_airport_terminal', banner: 'cm_kalaupapa_national_historical_park_banne', po: 'cm_kalaupapa_post_office',
    c1905: 'cm_kalaupapa_leper_colony_in_1905', penin: 'cm_kalaupapa_penninsula', makan: 'cm_makanalua_peninsula_on_molokai_and_kalau', mar1899: 'cm_mother_marianne_cope_kalaupapa_1899', marSis: 'cm_mother_marianne_cope_with_sisters_and_pa',
    sign: 'cm_national_historical_park_sign_at_kalaupa', longhouse: 'cm_photo_of_the_long_house_in_the_kalaupapa', rainbow: 'cm_rainbow_over_the_sea_cliffs', seacliffs: 'cm_sea_cliffs_on_the_kalawao_side_of_the_pe',
    starrAir: 'cm_starr_050516_1189_aerial_photograph_of_m', stMap: 'cm_the_kalaupapa_leper_settlement', light: 'cm_the_kalaupapa_lighthouse', starrKal: 'cm_starr_kalawao_aerial', starrPen: 'cm_starr_peninsula_aerial',
    plane: 'cm_plane_n135pb', bishop: 'cm_bishop_home_boys', knhp: 'cm_knhp_photo' };
  const G = { kal: { lon: -156.98, lat: 21.19 }, kalawao: { lon: -156.95, lat: 21.18 } };

  // ===== COLD OPEN =====
  beats('A001', [V(K.starrPen, 'KALAUPAPA PENINSULA, MOLOKAI', { ...MA, over: [low('ABOUT 80 PEOPLE', 'eighty')] }), V('cm_mule_trail', 'THE CLIFF ABOVE KALAUPAPA', { cutW: 'no', over: [low('NO ROAD IN OR OUT', 'road')] })], { start: 0 });
  beats('A002', [V(K.entry, 'ENTRY TO KALAUPAPA', { over: [head('INVITATION ONLY', 'invitation', 200, 96, Yc)] })]);
  beats('A003', [V('cm_starr_crater', 'KALAUPAPA FROM THE AIR', { over: [head('WHO RUNS IT?', 'runs', 200, 96)] })]);
  beats('A004', [S('globe', { lon: -157.0, lat: 21.1, R: [[0, 25000], [2.5, 45000]], pins: [{ ...G.kal, label: 'KALAWAO COUNTY', at: 0.5 }] })]);
  add(T.e('A004') + 0.15, S('title', { lines: ['THE COUNTY', 'YOU CAN\'T VISIT'], hl: 1, img: K.rainbow, credit: '', brand: true, sfx: 'riser' }), 'cut');

  // ===== CH1 =====
  chapter('A005', 1, 'The county with no mayor');
  beats('A005', [S('globe', { lon: [[0, -157.6], [3, -157.0]], lat: [[0, 20.7], [3, 21.1]], R: [[0, 6000], [3, 30000]], pins: [{ lon: -157.0, lat: 21.13, label: 'MOLOKAI', at: 1.2 }] }), V('cm_molokaipano', 'MOLOKAI NORTH COAST', { cutW: 'The' }), V(K.seacliffs, 'SEA CLIFFS, KALAWAO SIDE', { cutW: 'Some', over: [low('AMONG THE TALLEST ON EARTH', 'tallest')] })]);
  beats('A006', [V(K.starrKal, 'KALAUPAPA PENINSULA FROM THE AIR', { ...MA, over: [low('LIKE A LEAF ON A POND', 'leaf')] }), Q('About', 'KALAWAO COUNTY', '~12 SQ MI', null, 'SMALLEST COUNTY IN THE 50 STATES', 'Sources: US Census; NPS'), V('cm_village2', 'KALAUPAPA VILLAGE FROM THE AIR', { cutW: 'Its', over: [low('ONE VILLAGE: KALAUPAPA', 'Kalaupapa')] })]);
  beats('A007', [V(K.po, 'KALAUPAPA POST OFFICE', { over: [low('NO COUNTY COUNCIL', 'council')] }), A('cm_kal_kalawao', 'KALAUPAPA (NPS ARCHIVE)', { ...MD, cutW: 'No', cutN: 2, over: [low('NO ELECTIONS · NO MAYOR', 'mayor')] })]);
  beats('A008', [Q(null, 'BY STATE LAW', 'RUN BY THE', 'HEALTH DEPARTMENT', null, 'Source: Hawaii Revised Statutes'), V(K.longhouse, 'KALAUPAPA SETTLEMENT', { cutW: 'And', over: [low('ONE COUNTY OFFICER: A SHERIFF', 'sheriff')] }), V(K.fumig, 'FUMIGATION HALL, KALAUPAPA (HABS)', { cutW: 'law', cutN: 2, over: [low('IDEALLY: ONE OF THE PATIENTS', 'patients')] })]);
  beats('A008B', [A(K.clif1, 'KALAUPAPA, 1888 (EDWARD CLIFFORD)', { ...MD, over: [low('SINCE 1905', 'oh')] }), V(K.apTerm, 'KALAUPAPA AIRPORT', { cutW: 'And', over: [low('THE STATE PAYS FOR ALMOST EVERYTHING', 'everything')] })]);
  beats('A009', [V('cm_trailhead_top', 'TRAILHEAD ON TOPSIDE MOLOKAI', { over: [head('FIRST: GETTING THERE', 'get', 200, 80)] })]);
  beats('A010', [V(K.plane, 'A SMALL PLANE AT KALAUPAPA', { over: [low('OPTION 1: A SMALL PLANE', 'plane')] }), V(K.starrAir, 'KALAUPAPA AIRPORT FROM THE AIR', { cutW: 'little', over: [low('A FEW FLIGHTS A WEEK', 'flights')] }), V('cm_starr1187', 'FLYING OVER KALAUPAPA', { cutW: 'bring', over: [low('MAIL AND FRESH FOOD', 'food')] })]);
  beats('A011', [V('cm_pali_trail', 'THE PALI TRAIL', { over: [low('OPTION 2: WALK', 'walk')] }), I('px_maui_cliffs', 'HAWAIIAN SEA CLIFF', { cutW: 'Twenty-six', over: [low('26 SWITCHBACKS', 'switchbacks')] }), Q('nearly', 'THE PALI TRAIL', '~2,000 FT', 'DOWN', '~3.5 MILES', 'Source: NPS')]);
  beats('A011B', [V('cm_mule_trail', 'THE ZIGZAG MULE TRAIL', { over: [low('FOR YEARS: BY MULE', 'mule')] }), V('cm_rocky_trail', 'THE PALI TRAIL', { cutW: 'Then', over: [low('A LANDSLIDE STOPPED THE MULE RIDES', 'stopped')] })]);
  beats('A012', [I('px_hi_waves', 'PACIFIC WAVES', { over: [low('BARGE DAY', 'Barge')] }), V(K.beach, 'THE SHORE AT KALAUPAPA', { cutW: 'It', over: [low('ONCE A YEAR, IN SUMMER', 'summer')] })]);
  beats('A013', [I('px_oahu_sunrise', 'HAWAIIAN COAST', { over: [head('NEW FRIDGE? NEXT JULY', 'July', 200, 80, Yc)] })]);
  beats('A013B', [V(K.longhouse, 'A COTTAGE IN KALAUPAPA'), V(K.church, 'ST. PHILOMENA CHURCH, KALAWAO', { cutW: 'White' }), V('cm_kal_bar', 'THE KALAUPAPA BAR', { cutW: 'tiny', over: [low('A TINY STORE · A POST OFFICE', 'post')] }), I('px_palms', 'PALMS IN THE WIND', { cutW: 'Just' })]);

  // ===== CH2 =====
  chapter('A014', 2, 'Why it\'s here');
  beats('A014', [A('cm_clifford2', 'KALAUPAPA, 1888 (EDWARD CLIFFORD)', { ...MD, over: [head('WHY HERE?', 'why', 200, 88)] })]);
  beats('A015', [A(K.c1905, 'KALAUPAPA, 1905', { ...MD, over: [low('TODAY: HANSEN\'S DISEASE', 'Hansen\'s')] }), A(K.stMap, 'THE SETTLEMENT, FROM AN 1886 BOOK', { ...MDc, cutW: 'Back' })]);
  beats('A016', [I('px_rain_window', 'RAIN ON A WINDOW', { over: [low('NO CURE', 'cure')] }), Q('So', '1865', 'A NEW LAW:', 'SEPARATE THEM', null, 'Source: NPS'), A('cm_clifford2', 'KALAUPAPA, 1888', { ...MD, cutW: 'separated' })]);
  beats('A017', [V(K.starrKal, 'THE PENINSULA FROM THE AIR'), V('cm_starr_crater', 'KALAUPAPA FROM THE AIR', { cutW: 'Ocean', over: [low('OCEAN ON THREE SIDES', 'Ocean')] }), V(K.seacliffs, 'THE PALI', { cutW: 'cliff', over: [low('A CLIFF ON THE FOURTH', 'fourth')] })]);
  beats('A017B', [A('cm_grass_huts', 'GRASS HUTS AT KALAUPAPA (BROTHER BERTRAM)', { ...MD, over: [low('HAWAIIAN FAMILIES LIVED HERE', 'families')] }), V(K.knhp, 'THE KALAUPAPA SHORE', { cutW: 'To', over: [low('BY 1900: GONE', 'gone')] })]);
  beats('A018', [V(K.beach, 'THE SHORE AT KALAUPAPA', { over: [low('JANUARY 6, 1866', 'sixth')] })]);
  beats('A019', [Q(null, 'OVER ~100 YEARS', '~8,000', 'PEOPLE', 'SENT HERE', 'Source: NPS'), A(K.c1905, 'KALAUPAPA, 1905', { ...MD, cutW: 'Most', over: [low('MOST: NATIVE HAWAIIANS', 'Hawaiians')] }), I('px_candle', 'A CANDLE', { cutW: 'often' })]);
  beats('A020', [V(K.cem, 'PATIENT CEMETERY, KALAUPAPA', { over: [low('"THE SEPARATING SICKNESS"', 'separating')] }), I('px_hi_waves', 'PACIFIC WAVES', { cutW: 'Because', in: 10 })]);
  beats('A021', [A(K.mission, 'KALAUPAPA (BROTHER BERTRAM)', { ...MD, over: [low('LIFE WAS ROUGH', 'rough')] }), A('cm_kal_kalawao', 'KALAUPAPA (NPS ARCHIVE)', { ...MD, cutW: 'Not', over: [low('NOT ENOUGH HOUSES, FOOD OR CARE', 'food')] })]);
  beats('A021B', [V(K.church, 'KALAWAO, THE EAST SIDE', { over: [low('FIRST VILLAGE: KALAWAO', 'Kalawao')] }), S('globe', { lon: -156.97, lat: 21.17, R: 60000, cutW: 'Around', pins: [{ ...G.kalawao, label: 'KALAWAO', at: 0.2, dy: -20 }, { ...G.kal, label: 'KALAUPAPA', at: 1.0, align: 'right', dx: -22, dy: 40 }] }), V(K.vilCliffs, 'KALAUPAPA TODAY', { cutW: 'where', cutN: 2 })]);
  beats('A022', [A(K.dam1878, 'FATHER DAMIEN, 1873', { ...MDc, over: [low('HE WASN\'T SICK. NOT YET.', 'yet')] })]);

  // ===== CH3 =====
  chapter('A023', 3, 'The ones who came to help');
  beats('A023', [I('px_storm_sea', 'PACIFIC SWELL', { over: [low('MAY 1873', 'seventy-three')] }), A(K.damChoir, 'FATHER DAMIEN WITH THE KALAWAO GIRLS\' CHOIR, c. 1878', { ...MD, cutW: 'His', over: [low('FATHER DAMIEN, 33', 'thirty-three')] })]);
  beats('A024', [A(K.damBoys, 'FATHER DAMIEN WITH BOYS OF THE SETTLEMENT, 1889', { ...MD, over: [low('HE CAME BY CHOICE', 'choice')] }), A('cm_mission_interior', 'KALAUPAPA CATHOLIC MISSION (BROTHER BERTRAM)', { ...MD, cutW: 'Houses', over: [low('HOUSES · A CHURCH · WATER', 'water')] })]);
  beats('A025', [A(K.dam1888, 'FATHER DAMIEN, 1888 (EDWARD CLIFFORD)', { ...MDc })]);
  beats('A026', [Q(null, 'AFTER ~11 YEARS', 'HE GOT', 'THE DISEASE', null, 'Source: NPS'), A(K.damChoir, 'FATHER DAMIEN, c. 1878', { ...MD, cutW: 'In', over: [head('"WE"', 'we', 200, 110, Yc)] })]);
  beats('A027', [A('cm_damien_funeral', 'FATHER DAMIEN\'S FUNERAL, 1889', { ...MD, over: [low('DIED 1889', 'eighty-nine')] }), V(K.damGrave, 'FATHER DAMIEN\'S GRAVE, KALAWAO', { cutW: 'In', cutN: 2, over: [low('SAINT, 2009', 'saint')] })]);
  beats('A028', [A(K.mar1899, 'MOTHER MARIANNE COPE, 1899', { ...MDc, over: [low('MOTHER MARIANNE COPE', 'Marianne')] }), V('cm_offshore', 'OFFSHORE OF KALAUPAPA', { cutW: 'came', over: [low('ARRIVED 1888', 'eighty-eight')] })]);
  beats('A029', [A(K.marSis, 'MOTHER MARIANNE WITH SISTERS AND PATIENTS, 1918', { ...MD, over: [low('STAYED 30 YEARS', 'thirty')] }), V(K.marGrave, 'GRAVE OF ST. MARIANNE COPE', { cutW: 'She', cutN: 2, over: [low('SAINT, 2012', 'twelve')] })]);
  beats('A030', [A('cm_groups_1898', 'KALAUPAPA, 1898 (BROTHER BERTRAM)', { ...MD, over: [low('THE PATIENTS MADE THIS TOWN', 'patients')] }), A('cm_mission_interior', 'KALAUPAPA CATHOLIC MISSION (BROTHER BERTRAM)', { ...MD, cutW: 'Thousands' }), A(K.mission, 'KALAUPAPA (BROTHER BERTRAM)', { ...MD, cutW: 'They', cutN: 2, over: [low('CHURCHES · MUSIC · FAMILIES', 'families')] })]);
  beats('A030B', [
    A(K.clif1, 'KALAUPAPA, 1888', { ...MD, over: [low('A BABY? TAKEN AT BIRTH', 'nursery')] }),
    Q('For', 'FOR ABOUT A YEAR', 'SEEN ONLY', 'THROUGH GLASS', null, 'Source: NPS (patient testimony)'),
    I('px_rain_window', 'A WINDOW', { cutW: 'through', in: 8, over: [low('THEN SENT AWAY', 'sent')] }),
    A(K.bishop, 'BISHOP HOME FOR BOYS, KALAWAO (NEWSPAPER, 1904)', { ...MDc, cutW: 'adopted' }),
  ]);

  // ===== CH4 =====
  chapter('A031', 4, 'The cure, and the people who stayed');
  beats('A031', [I('px_pills2', 'PILLS', { over: [low('1940s: SULFONE DRUGS', 'sulfones')] }), V(K.light, 'KALAUPAPA LIGHTHOUSE', { cutW: 'For', over: [low('TREATABLE AT LAST', 'treated')] })]);
  beats('A032', [I('px_pills2', 'PILLS', { in: 5, over: [low('TODAY: FULLY CURABLE', 'curable')] }), Q('about', 'MOST PEOPLE', '~95%', null, 'NATURALLY IMMUNE', 'Source: NPS; WHO')]);
  beats('A033', [V(K.sign, 'PARK SIGN, KALAUPAPA'), V('cm_w4086', 'KALAUPAPA PENINSULA', { cutW: 'The', cutN: 2, over: [low('SEPARATION LAW LIFTED: 1969', 'sixty-nine')] })]);
  beats('A034', [V(K.entry, 'ENTRY TO KALAUPAPA', { over: [low('AFTER 100+ YEARS, THE GATES OPEN', 'gates')] }), I('px_napali', 'HAWAIIAN COAST', { cutW: 'You\'re', over: [low('FREE TO GO', 'free')] })]);
  beats('A035', [V(K.starrPen, 'KALAUPAPA PENINSULA', { over: [head('"I\'M STAYING."', 'staying', 200, 96, Yc)] })]);
  beats('A035B', [Q(null, 'MELI WATANUKI', 'CAME IN 1969', null, 'THE LAST PATIENT TO ARRIVE', 'Source: National Geographic'), V(K.apApproach, 'LANDING AT KALAUPAPA', { cutW: 'after' })]);
  beats('A036', [V('cm_burial', 'BURIAL GROUND AT KALAUPAPA', { over: [low('KALAUPAPA WAS HOME', 'home')] }), A('cm_cem_bertram', 'CEMETERY, KALAUPAPA (BROTHER BERTRAM)', { ...MD, cutW: 'churches', over: [low('FRIENDS · CHURCHES · GRAVES', 'graves')] })]);
  beats('A036B', [V(K.light, 'KALAUPAPA LIGHTHOUSE', { over: [low('HERE, NOBODY STARED', 'stared')] }), V('cm_damien_rocks', 'PAINTED BY PATIENT-ARTIST ED KATO', { cutW: 'Here', cutN: 2, over: [low('JUST NEIGHBORS', 'neighbors')] })]);
  beats('A037', [V(K.knhp, 'THE KALAUPAPA SHORE', { over: [low('BERNARD PUNIKAʻIA', 'Punikaʻia')] }), Q('fighting', 'BERNARD PUNIKAʻIA', 'A LIFE FIGHTING', 'FOR DIGNITY', 'HE WAS EVEN ARRESTED', 'Source: NPS')]);
  beats('A038', [V(K.sign, 'KALAUPAPA NATIONAL HISTORICAL PARK', { over: [low('1980: A NATIONAL PARK', 'park')] }), V(K.makan, 'KALAUPAPA FROM THE SEA', { cutW: 'But', over: [low('BUILT TO PROTECT THE RESIDENTS', 'protect')] })]);
  beats('A039', [Q(null, 'PARK RULES', '100 VISITORS', 'A DAY', 'NOBODY UNDER 16', 'Source: NPS'), V(K.apTerm, 'KALAUPAPA AIRPORT', { cutW: 'And', over: [low('NO PHOTOS WITHOUT PERMISSION', 'photos')] })]);
  beats('A040', [V(K.vilCliffs, 'KALAUPAPA', { over: [low('IT\'S THEIR HOME', 'home')] })]);

  // ===== CH5 =====
  chapter('A041', 5, 'The last chapter');
  beats('A041', [V('cm_village2', 'KALAUPAPA VILLAGE', { over: [low('A FEW DOZEN WORKERS', 'workers')] }), V('cm_kal_bar', 'THE KALAUPAPA BAR', { cutW: 'And', over: [low('AND THE PATIENTS', 'patients')] })]);
  beats('A042', [Q(null, 'START OF 2026', '7 PATIENTS', null, 'ALL OVER 80', 'Source: Hawaii Act 171 (2026)'), V(K.rainbow, 'SEA CLIFFS ABOVE KALAUPAPA', { cutW: 'In', over: [low('MAY 2026: MELI WATANUKI, 91', 'ninety-one')] })]);
  beats('A043', [V(K.po, 'KALAUPAPA POST OFFICE', { over: [low('HER TOURS ENDED', 'ended')] })]);
  beats('A044', [V('cm_trailhead_top', 'TRAILHEAD, TOPSIDE MOLOKAI', { over: [low('JULY: RANGER-LED HIKES', 'hikes')] })]);
  beats('A045', [V('cm_pali_trail', 'THE PALI TRAIL', { over: [low('THE FIRST MORNING', 'morning')] }), Q('Their', 'AT THE TRAILHEAD', '"NO ASK,', 'NO COME."', null, 'Source: Hawaii Public Radio'), V('cm_rocky_trail', 'THE PALI TRAIL', { cutW: 'After', over: [low('TOURS PAUSED', 'paused')] })]);
  beats('A046', [V(K.apApproach, 'FLYING OUT OF KALAUPAPA', { over: [low('SEPTEMBER: WATER SYSTEM DOWN', 'water')] }), Q('everyone', 'SEPTEMBER 2026', 'EVERYONE', 'FLOWN OUT', null, 'Source: Hawaii DOH'), I('px_hurricane', 'HURRICANE FROM SPACE', { cutW: 'But', over: [low('A HURRICANE CUTS THE POWER', 'power')] })]);
  beats('A046B', [I('px_storm_sea', 'PACIFIC SWELL', { in: 10, over: [low('OCTOBER: POWER BACK', 'back')] }), Q('Today', 'TODAY', '2 PATIENTS', null, 'STILL LIVE HERE FULL-TIME', 'Sources: Civil Beat; Hawaii DOH')]);
  beats('A047', [V('cm_offshore', 'OFFSHORE OF KALAUPAPA')]);
  beats('A048', [A(K.banner, 'KALAUPAPA NATIONAL HISTORICAL PARK', { ...MDc }), Q('June', 'HAWAII LAW, JUNE 2026', 'ONE YEAR AFTER', 'THE LAST PATIENT', null, 'Source: Act 171 (SB1432)'), S('globe', { lon: -156.65, lat: 20.95, R: 22000, cutW: 'Kalawao', pins: [{ ...G.kal, label: 'KALAWAO COUNTY', at: 0.3 }, { lon: -156.33, lat: 20.8, label: 'MAUI COUNTY', at: 1.6 }], over: [low('→ PART OF MAUI COUNTY', 'Maui')] })]);
  beats('A049', [V(K.damGrave, 'FATHER DAMIEN\'S GRAVE', { over: [low('A MEMORIAL IS PLANNED', 'memorial')] }), V('cm_burial', 'BURIAL GROUND AT KALAUPAPA', { cutW: 'with', over: [low('THE FIRST 5,000 NAMES', 'thousand')] })]);
  beats('A050', [V(K.cem, 'PATIENT CEMETERY, KALAUPAPA', { over: [low('"WE REMEMBER"', 'remember')] }), I('px_candle', 'A CANDLE', { cutW: 'A', cutN: 2, in: 6 })]);
  beats('A051', [V(K.penin, 'FROM THE KALAUPAPA OVERLOOK', { ...MA, over: [low('THE OVERLOOK, PĀLĀʻAU STATE PARK', 'lookout')] }), V('cm_w4086', 'KALAUPAPA PENINSULA', { cutW: 'And' })]);
  beats('A052', [V(K.makan, 'KALAUPAPA FROM THE SEA', { ...MA })]);
  beats('A053', [V(K.penin, 'KALAUPAPA PENINSULA', { over: [{ ...head('HEARD OF IT BEFORE?', 'heard', 200, 72, Yc), scrim: true }] }), V('cm_starr1187', 'KALAUPAPA FROM THE AIR', { cutW: 'Tell' }), S('globe', { lon: -169.5, lat: 65.8, R: 3000, cutW: 'there\'s', pins: [{ lon: -168.95, lat: 65.78, label: 'LITTLE DIOMEDE (USA)', at: 0.4, dy: 44 }, { lon: -169.06, lat: 65.79, label: 'BIG DIOMEDE (RUSSIA)', at: 1.0, align: 'right', dx: -22, dy: -18 }] })]);
  add(T.tl.voiceEnd + 0.4, S('endscreen', {}), 'fade');
  return out;
}
module.exports = { assets, build, defaultTrans: 'cut', splitOver: 4.5, splitTo: 3, smooth: true };
