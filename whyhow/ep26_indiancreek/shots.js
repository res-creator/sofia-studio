// EP26 Indian Creek — USGS National Map imagery (public domain) of the island, Commons portraits, generic Miami B-roll from Pixabay (ILLUSTRATIVE). No AI images.
// Privacy: no house or lot is labelled or pointed at; names appear only on portraits/cards, never over the island.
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
  const U = (k, label, o = {}) => V(k, label + ' (USGS)', o);
  const G = { ic: { lon: -80.1395, lat: 25.8775 }, miami: { lon: -80.19, lat: 25.77 } };

  // ===== COLD OPEN =====
  beats('A001', [U('us_island', 'INDIAN CREEK VILLAGE FROM ABOVE', { ...MA, over: [low('89 RESIDENTS', 'eighty-nine')] }), I('px_boat_sunset', 'A PATROL BOAT', { cutW: 'And', over: [low('16 POLICE STAFF', 'sixteen')] })], { start: 0 });
  beats('A002', [Q(null, '2024', '1,300+', 'VIOLATIONS', '~15 PER RESIDENT', 'Source: Indian Creek Village FY2024 ACFR'), I('px_jetski', 'BISCAYNE BAY', { cutW: 'That\'s' })]);
  beats('A003', [U('us_bridge', 'THE ONLY BRIDGE', { over: [low('INVITED GUESTS ONLY', 'invited')] }), I('px_police_boat', 'A BOAT ON THE BAY', { cutW: 'Get' }), U('us_wide', 'INDIAN CREEK AND SURFSIDE', { cutW: 'So', over: [head('GUARDING IT FROM WHOM?', 'guarding', 200, 80, Yc)] })]);
  beats('A004', [U('us_golf', 'INDIAN CREEK VILLAGE', { over: [low('INDIAN CREEK VILLAGE, FLORIDA', 'Indian')] }), A('cm_bezos', 'JEFF BEZOS', { ...MDc, cutW: 'Jeff', over: [low('JEFF BEZOS', 'Bezos')] }), A('cm_zuck', 'MARK ZUCKERBERG', { ...MD, cutW: 'So', over: [low('MARK ZUCKERBERG', 'Zuckerberg')] }), U('us_east_shore', 'THE ISLAND SHORE', { cutW: 'But' }), U('us_island3', 'INDIAN CREEK VILLAGE', { cutW: 'It\'s', cutN: 2, over: [low('MAYOR · COUNCIL · BUDGET · POLICE', 'police')] })]);
  beats('A005', [I('px_miami_yacht', 'BISCAYNE BAY, MIAMI', { over: [head('A VERY SMALL TOWN', 'small', 200, 80)] })]);
  add(T.e('A005') + 0.15, S('title', { lines: ['THE BILLIONAIRE', 'BUNKER'], hl: 1, img: 'us_wide', credit: '', brand: true, sfx: 'riser' }), 'cut');

  // ===== CH1 =====
  chapter('A006', 1, 'A golf course with a town attached');
  beats('A006', [S('globe', { lon: [[0, -80.3], [3, -80.16]], lat: [[0, 25.75], [3, 25.86]], R: [[0, 9000], [3, 40000]], pins: [{ ...G.miami, label: 'MIAMI', at: 0.4 }, { ...G.ic, label: 'INDIAN CREEK', at: 1.4, dy: -18 }] }), U('us_bay', 'BISCAYNE BAY', { cutW: 'One' }), U('us_bridge', 'THE BRIDGE TO SURFSIDE', { cutW: 'That', over: [low('THE ONLY WAY IN BY CAR', 'car')] })]);
  beats('A007', [U('us_island', 'INDIAN CREEK VILLAGE', { over: [low('~300 ACRES', 'acres')] })]);
  beats('A007B', [U('us_golf', 'THE GOLF COURSE', { over: [low('80%+ GOLF COURSE', 'percent')] })]);
  beats('A008', [U('us_west_shore', 'THE ISLAND EDGE', { over: [low('~40 HOMES AROUND THE EDGE', 'forty')] }), U('us_south_shore', 'ON THE WATER', { cutW: 'and' })]);
  beats('A008B', [I('px_pipe', 'WATER', { over: [low('WATER UTILITY: 39 CUSTOMERS', 'thirty-nine')] })]);
  beats('A008C', [U('us_east_shore', 'THE ISLAND ROAD', { over: [low('"NO PARKING AREAS"', 'parking')] })]);
  beats('A009', [I('px_mangrove', 'A BAY IN FLORIDA', { over: [low('ONCE: A MANGROVE ISLAND', 'mangrove')] }), I('px_golf_swing', 'GOLF', { cutW: 'In', over: [low('LATE 1920s: MIDWEST BUSINESSMEN', 'Midwest')] }), U('us_golf2', 'THE GOLF COURSE TODAY', { cutW: 'built', over: [low('A COUNTRY CLUB', 'club')] })]);
  beats('A010', [U('us_surfside', 'SURFSIDE', { over: [low('1939: SURFSIDE WANTS TO ANNEX', 'annex')] })]);
  beats('A011', [U('us_island3', 'INDIAN CREEK VILLAGE', { over: [low('THEY MOVED FAST', 'fast')] }), Q('only', '1939', '17 RESIDENTS', '180 CLUB MEMBERS', null, 'Source: Florida Laws 1939; village history'), A('cm_fl_capitol', 'FLORIDA\'S OLD CAPITOL, TALLAHASSEE', { cutW: 'In', over: [low('MAY 1939: ITS OWN TOWN', 'town')] })]);
  beats('A012', [U('us_golf2', 'INDIAN CREEK VILLAGE', { over: [low('ITS OWN ZONING · CODES', 'codes')] }), I('px_boat_sunset', 'A PATROL BOAT', { cutW: 'most', in: 4, over: [low('AND ITS OWN POLICE', 'police')] })]);
  beats('A012B', [I('px_miami_street', 'MIAMI', { over: [low('TODAY: ALMOST IMPOSSIBLE', 'impossible')] }), Q('needs', 'NEW TOWN IN MIAMI-DADE TODAY', '5,000+', 'RESIDENTS NEEDED', null, 'Source: Florida Statutes ch. 165'), U('us_west_shore', 'INDIAN CREEK', { cutW: 'But', over: [low('A TOWN SINCE 1939', 'since')] })]);
  beats('A013', [U('us_surfside', 'SURFSIDE', { over: [low('REMEMBER SURFSIDE', 'Surfside')] }), U('us_bridge4', 'THE BRIDGE', { cutW: 'But', over: [low('FIRST: THE POLICE', 'police')] })]);

  // ===== CH2 =====
  chapter('A014', 2, 'The police that never sleeps');
  beats('A014', [U('us_bridge5', 'THE BRIDGE', { over: [low('A GUARD POST AT THE BRIDGE', 'guard')] }), U('us_bridge4', 'THE ONLY BRIDGE', { cutW: 'If' })]);
  beats('A015', [I('px_fl_waves', 'FLORIDA WATER', { over: [low('THE HARD PART: WATER', 'water')] })]);
  beats('A016', [I('px_turquoise', 'BOATS AT SUNSET', { in: 4 }), I('px_police_boat', 'A BOAT ON THE BAY', { cutW: 'police', in: 5, over: [low('MARINE PATROL · 24/7', 'seven')] })]);
  beats('A017', [Q(null, 'VILLAGE REPORT, 2024', '16 POLICE STAFF', '5 PATROL UNITS', null, 'Source: FY2024 ACFR'), U('us_island2', 'INDIAN CREEK', { cutW: 'for', over: [low('FOR 89 PEOPLE', 'eighty-nine')] })]);
  beats('A017B', [U('us_bridge2', 'THE BRIDGE', { over: [low('ONE AT THE BRIDGE', 'bridge')] }), U('us_west2', 'THE ISLAND ROAD', { cutW: 'one', cutN: 2, over: [low('ONE ON THE ~2-MILE ROAD', 'road')] }), I('px_jetski', 'ON THE WATER', { cutW: 'one', cutN: 3, in: 20, over: [low('ONE CIRCLING BY BOAT', 'boat')] })]);
  beats('A018', [I('px_miami_bridge_traffic', 'TRAFFIC NEAR MIAMI', { in: 15, over: [low('US TOWNS: ~2–3 OFFICERS PER 1,000', 'thousand')] }), Q('Indian', 'INDIAN CREEK', '16 STAFF', 'FOR 89 PEOPLE', '≈ 180 PER 1,000', 'Sources: FBI; FY2024 ACFR')]);
  beats('A019', [I('px_marina_sunset', 'BOATS AT ANCHOR', { over: [low('NOT MUCH CRIME FIGHTING', 'crime')] }), Q('In', '2024', '88 CALLS', null, null, 'Source: FY2024 ACFR'), U('us_east2', 'INDIAN CREEK', { cutW: 'That\'s', over: [low('FEWER THAN 2 A WEEK', 'week')] })]);
  beats('A020', [I('px_miami_bridge_traffic', 'TRAFFIC NEAR MIAMI', { over: [low('WATCHING', 'watching')] }), I('px_fl_palms_boats', 'BOATS NEAR THE SHORE', { cutW: 'Boats' }), U('us_wide2', 'INDIAN CREEK', { cutW: 'In', over: [low('2024: 1,300+ VIOLATIONS', 'thirteen')] })]);
  beats('A020B', [S('bars', { title: 'TRAFFIC + BOATING VIOLATIONS', max: 1400, items: [{ label: '2015', v: 200, text: '~200', color: '#FFC857' }, { label: '2024', v: 1300, text: '1,300+', color: '#FFC857' }], source: 'Source: FY2024 ACFR (statistical section)' }), I('px_miami_boats', 'A MARINA NEAR MIAMI', { cutW: 'Now' })]);
  beats('A020C', [I('px_turquoise', 'BOATS AT SUNSET', { over: [low('FISHERMEN · KAYAKERS · RENTERS', 'kayaker')] }), I('px_police_boat', 'A BOAT ON THE BAY', { cutW: 'there\'s', in: 9 })]);
  beats('A021', [U('us_wide2', 'INDIAN CREEK', { over: [head('POLICING VISITORS', 'people', 200, 80, Yc)] })]);
  beats('A022', [U('us_south_shore', 'THE ISLAND', { over: [low('NOT ALWAYS SMOOTH', 'smooth')] }), I('px_gavel', 'AN AUDIT', { cutW: 'outside', over: [low('2011 AUDIT: "OUT OF CONTROL"', 'control')] })]);
  beats('A023', [U('us_south2', 'THE ISLAND')]);

  // ===== CH3 =====
  chapter('A024', 3, 'Who pays for the police?');
  beats('A024', [I('px_money', 'CASH', { over: [low('2024: PUBLIC SAFETY', 'safety')] }), S('bars', { cutW: 'That\'s', title: 'INDIAN CREEK SPENDING, 2024', max: 5, items: [{ label: 'PUBLIC SAFETY', v: 4.6, text: '$4.6M', color: '#FFC857', at: 0.3 }, { label: 'EVERYTHING ELSE', v: 2.2, text: '$2.2M', color: '#8A9099', at: 0.9 }], source: 'Source: FY2024 ACFR' }), U('us_golf3', 'INDIAN CREEK', { cutW: 'or', over: [low('~$50,000 PER RESIDENT', 'resident')] })]);
  beats('A026', [U('us_island2', 'THE WHOLE ISLAND', { over: [low('ASSESSED AT ~$885 MILLION', 'million')] }), Q('the', 'PROPERTY TAX', '~$6 PER $1,000', null, '≈ $5 MILLION A YEAR', 'Source: FY2024 ACFR')]);
  beats('A027B', [I('px_south_beach', 'MIAMI', { over: [low('NO FIRE DEPARTMENT ON THE ISLAND', 'fire')] }), U('us_golf3', 'THE ISLAND', { cutW: 'The', cutN: 2 }), U('us_wide3', 'INDIAN CREEK', { cutW: 'above', over: [low('THE MONEY: WATCHING THE ISLAND', 'watching')] })]);
  beats('A028', [I('px_golf_putt', 'GOLF', { over: [low('THE GOLF CLUB', 'golf')] })]);
  beats('A029', [Q(null, '2010', '97% OF POLICE', '= "SECURITY"', 'PAID HOUSE BY HOUSE', 'Source: Third DCA, 2017'), I('px_calc', 'COUNTING', { cutW: 'and' })]);
  beats('A030', [Q(null, '2010 ASSESSMENT', '~$25,000', 'PER HOME LOT', null, 'Source: Third DCA, 2017'), I('px_golf_swing', 'GOLF', { cutW: 'golf', in: 5, over: [low('GOLF COURSE = 33 HOMES', 'thirty-three')] }), Q('jumped', 'THE CLUB\'S YEARLY BILL', '$30K → $842K', null, null, 'Source: Miami New Times; Third DCA'), I('px_money', 'CASH', { cutW: 'Almost', in: 12, over: [low('~28× MORE', 'thirty')] })]);
  beats('A031', [I('px_gavel', 'COURT', { in: 6, over: [low('THE CLUB SUED', 'sued')] }), U('us_wide3', 'THE GOLF COURSE', { cutW: 'A', over: [low('NO SPECIAL BENEFIT SHOWN', 'benefit')] }), I('px_calc', 'RECORDS', { cutW: 'And', in: 10, over: [low('2017: APPEALS COURT LETS IT STAND', 'stand')] })]);
  beats('A032', [U('us_east2', 'THE ISLAND', { over: [low('NEIGHBORS IN COURT', 'court')] }), I('px_pool', 'A POOL', { cutW: 'And', cutN: 2 })]);

  // ===== CH4 =====
  chapter('A033', 4, 'The most expensive dirt in America');
  beats('A033', [U('us_west2', 'THE ISLAND', { over: [low('QUIETLY RICH', 'rich')] }), A('cm_iglesias', 'JULIO IGLESIAS', { ...MD, cutW: 'Singer', over: [low('JULIO IGLESIAS, 1979', 'Iglesias')] })]);
  beats('A034', [A('cm_brady', 'TOM BRADY', { ...MDc, over: [low('TOM BRADY', 'Brady')] }), A('cm_gisele', 'GISELE BÜNDCHEN', { ...MD, cutW: 'Gisele', over: [low('2020: $17M EMPTY LOT', 'seventeen')] })]);
  beats('A034B', [Q(null, '2020', '~$32 MILLION', null, 'IVANKA TRUMP & JARED KUSHNER', 'Source: Wall Street Journal (reported)'), I('px_fl_palms_boats', 'FLORIDA SHORE', { cutW: 'reportedly', in: 8 })]);
  beats('A035', [A('cm_bezos', 'JEFF BEZOS', { ...MDc, over: [low('2023: $68M', 'sixty-eight')] }), U('us_south2', 'THE ISLAND', { cutW: 'By', over: [low('3 PROPERTIES BY 2024', 'three')] })]);
  beats('A036', [I('px_fl_waves', 'A SEAWALL COAST', { in: 6, over: [low('JUST GRASS AND A SEAWALL', 'seawall')] }), Q('sold', '2025: AN EMPTY LOT', '$105 MILLION', null, null, 'Source: The Real Deal')]);
  beats('A037', [A('cm_zuck', 'MARK ZUCKERBERG', { ...MD, over: [low('MARCH 2026', 'March')] }), Q('for', 'AN UNFINISHED HOUSE', '$170 MILLION', null, null, 'Source: Bloomberg; The Real Deal'), U('us_south3', 'INDIAN CREEK', { cutW: 'most', over: [low('MIAMI-DADE RECORD', 'expensive')] })]);
  beats('A038', [U('us_bridge5', 'ONE BRIDGE', { over: [low('ONE ROAD · ONE BRIDGE', 'bridge')] }), I('px_boat_sunset', 'A PATROL BOAT', { cutW: 'a', in: 6, over: [low('A BOAT PATROL · NO TOURISTS', 'tourists')] })]);
  beats('A039', [S('globe', { lon: -98, lat: 33, R: 900, pins: [{ lon: -81.7, lat: 28.1, label: 'FLORIDA: NO STATE INCOME TAX', at: 0.4, align: 'right', dx: -22 }, { lon: -119.5, lat: 36.8, label: 'CALIFORNIA', at: 1.6 }] }), I('px_miami_bridge_traffic', 'MIAMI', { cutW: 'Several', in: 8, over: [low('NOV 2026: CALIFORNIA VOTERS SAY NO', 'rejected')] }), I('px_miami_yacht', 'MIAMI', { cutW: 'But', in: 6 })]);
  beats('A040', [U('us_west3', 'INDIAN CREEK', { over: [head('"BILLIONAIRE BUNKER"?', 'Bunker', 200, 80, Yc)] })]);

  // ===== CH5 =====
  chapter('A041', 5, 'Everything except a sewer');
  beats('A041', [I('px_fl_waves', 'FLORIDA WATER', { in: 12, over: [low('NO BUNKER: THE WATER IS RIGHT THERE', 'bunker')] }), U('us_west3', 'THE ISLAND EDGE', { cutW: 'water' })]);
  beats('A042', [U('us_south3', 'THE ISLAND', { over: [low('NO SEWER', 'sewer')] }), I('px_pipe', 'A PIPE', { cutW: 'The', in: 4, over: [low('SEPTIC TANKS', 'septic')] })]);
  beats('A043', [U('us_south4', 'THE ISLAND', { over: [low('A REAL SEWER, AT LAST', 'sewer')] }), U('us_surfside2', 'SURFSIDE', { cutW: 'And', over: [low('THE NEAREST PIPES: SURFSIDE', 'Surfside')] })]);
  beats('A044', [Q(null, 'SURFSIDE ASKED FOR', '$10 MILLION', null, 'TO LET INDIAN CREEK IN', 'Source: Miami Herald; WLRN'), I('px_south_beach', 'MIAMI', { cutW: 'On', in: 6, over: [low('"EXTORTION"', 'extortion')] })]);
  beats('A044B', [U('us_bayharbor', 'SURFSIDE AND BAY HARBOR', { over: [low('SURFSIDE: ~$30M OF ITS OWN SEWER DEBT', 'debt')] }), I('px_miami_street', 'MIAMI', { cutW: 'From', in: 8, over: [low('"WHY SHOULD WE PAY?"', 'pay')] })]);
  beats('A045', [A('cm_fl_capitol', 'FLORIDA\'S OLD CAPITOL, TALLAHASSEE', { ...MD, over: [low('THE STATE CAPITAL', 'capital')] }), Q('In', '2025', 'A NEW STATE LAW', null, 'ONE SMALL LINE', 'Source: Florida Legislature (2025)'), U('us_surfside2', 'SURFSIDE', { cutW: 'towns', over: [low('TOWNS CAN\'T BLOCK THESE SEWER LINES', 'one')] })]);
  beats('A046', [U('us_bayharbor2', 'SURFSIDE AND BAY HARBOR', { over: [low('PLAN: A HALF-MILE PIPE UNDER SURFSIDE', 'half-mile')] })]);
  beats('A047', [I('px_toilet', 'A TOILET', { over: [low('WHERE DO THE TOILETS GO?', 'toilets')] })]);
  beats('A047B', [U('us_surfside3', 'SURFSIDE', { over: [low('"CREATIVE"', 'creative')] }), U('us_bayharbor', 'SURFSIDE AND BAY HARBOR', { cutW: 'Eighty-six', over: [low('86 YEARS LATER: NO SAY', 'say')] })]);

  // ===== OUTRO =====
  beats('A048', [U('us_region', 'MIAMI AND BISCAYNE BAY', { ...MA }), U('us_miami', 'MIAMI', { cutW: 'a', cutN: 2, over: [low('A GOLF COURSE → A TOWN → A POLICE FORCE', 'water')] })]);
  beats('A049', [I('px_marina_sunset', 'BISCAYNE BAY', { in: 30, over: [low('89 PEOPLE · ONE BRIDGE', 'bridge')] })]);
  beats('A050', [U('us_bay', 'BISCAYNE BAY', { over: [{ ...head('TOO PRIVATE?', 'private', 200, 80, Yc), scrim: true }] }), I('px_miami_yacht', 'MIAMI', { cutW: 'Tell', in: 8 })]);
  add(T.tl.voiceEnd + 0.4, S('endscreen', {}), 'fade');
  return out;
}
module.exports = { assets, build, defaultTrans: 'cut', splitOver: 4.5, splitTo: 3, smooth: true };
