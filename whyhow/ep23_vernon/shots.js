// EP23 Vernon — real Vernon photos (Wikimedia Commons), generic B-roll from Pixabay (labelled ILLUSTRATIVE). No AI images.
// No free photo exists of the officials, the city-owned houses, the Farmer John mural or Village Park: cards / illustrative footage instead (see VISUALS.md).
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
  // motion helpers (owner-approved photo motion): A pull-back, D archive card, C spotlight
  const MA = { motion: 'A' }, MD = { motion: 'D' }, MDc = { motion: 'D', fit: 'contain' };
  const L = { la: { lon: -118.25, lat: 34.05 }, vern: { lon: -118.21, lat: 34.00 } };

  // ===== COLD OPEN (fast cuts) =====
  beats('A001', [
    I('px_la_downtown', 'LOS ANGELES FROM THE AIR', { over: [low('DOWNTOWN L.A.', 'downtown')] }),
    V('cm_warehouses_aerial', 'VERNON, CALIFORNIA', { cutW: 'there\'s', over: [low('~1,800 BUSINESSES', 'businesses')] }),
    I('px_highway_trucks', 'TRUCKS ON AN L.A. FREEWAY', { cutW: 'fifty', over: [low('~50,000 JOBS', 'jobs')] }),
  ], { start: 0 });
  beats('A002', [V('cm_soto_street', 'VERNON', { over: [head('~200 RESIDENTS', 'hundred', 200, 96, Yc)] })]);
  beats('A003', [V('cm_welcome_sign', 'CITY LIMIT SIGN, VERNON', { over: [head('WHO RUNS IT?', 'runs', 200, 96)] })]);
  beats('A004', [
    S('globe', { lon: [[0, -119.0], [2.5, -118.35]], lat: [[0, 34.4], [2.5, 34.1]], R: [[0, 5000], [2.5, 16000]], pins: [{ ...L.la, label: 'DOWNTOWN L.A.', at: 0.5, dy: -18 }, { ...L.vern, label: 'VERNON', at: 1.1, dy: 44 }] }),
    V('cm_loading_bays', 'LOADING BAYS, VERNON', { cutW: 'Warehouses' }),
    V('cm_rail_aerial', 'RAIL YARDS, VERNON AND COMMERCE', { cutW: 'rail' }),
    V('cm_river_aerial', 'VERNON FROM THE AIR', { cutW: 'But', ...MA, over: [low('MAYOR · COUNCIL · POLICE', 'mayor')] }),
    V('cm_water_tower', 'CITY OF VERNON WATER TOWER', { cutW: 'even', over: [low('ITS OWN POWER COMPANY', 'power')] }),
  ]);
  beats('A005', [I('px_gavel', 'COURT', { over: [low('THE MAYOR? NOT A RESIDENT', 'live')] })]);
  add(T.e('A005') + 0.15, S('title', { lines: ['THE CITY WHERE', 'ALMOST NOBODY LIVES'], hl: 1, img: 'cm_warehouses_aerial', credit: '', brand: true, sfx: 'riser' }), 'cut');

  // ===== CH1 =====
  chapter('A006', 1, 'A city made for factories');
  beats('A006', [A('cm_aerial_1925', 'VERNON FROM THE AIR, 1925', { ...MD, over: [low('1905', 'nineteen')] }), A('cm_cmd_map_1923', 'INDUSTRIAL DISTRICT MAP, 1923', { ...MDc, cutW: 'a', over: [low('JOHN LEONIS', 'Leonis')] })]);
  beats('A007', [I('px_smoke', 'FACTORY CHIMNEYS'), Q('Not', 'VERNON, 1905', 'NOT FOR HOMES', null, 'FOR RAILROADS AND FACTORIES', 'Source: City of Vernon; LA Times')]);
  beats('A007B', [
    V('cm_rail_aerial', 'RAIL LINES, VERNON (TODAY)', { ...MA }),
    I('px_pig', 'PIGS', { cutW: 'Two', over: [low('TWO GIANT STOCKYARDS', 'stockyards')] }),
    I('px_hotdog', 'SAUSAGES', { cutW: 'leave' }),
    I('px_boxes', 'FACTORY LINE', { cutW: 'A', cutN: 1 }),
  ]);
  beats('A008', [I('px_loader', 'INDUSTRIAL YARD', { over: [head('"EXCLUSIVELY INDUSTRIAL"', 'Exclusively', 200, 80, Yc)] })]);
  beats('A010', [A('cm_baron_long_ad', 'L.A. EVENING POST-RECORD, 1918', { ...MDc, over: [low('L.A.: DRY ON SUNDAYS', 'dry')] }), A('cm_doyle_reception', 'JACK DOYLE\'S, VERNON (POSTCARD)', { ...MD, cutW: 'Vernon', cutN: 2 })]);
  beats('A011', [A('cm_doyle_portrait', 'JACK DOYLE, 1926', { ...MDc, over: [low('JACK DOYLE', 'Doyle')] }), A('cm_doyle_saloon', 'JACK DOYLE\'S SALOON, VERNON (POSTCARD)', { ...MD, cutW: 'advertised', over: [low('37 BARTENDERS', 'thirty-seven')] })]);
  beats('A012', [A('cm_doyle_ring', 'THE ARENA, JACK DOYLE\'S (POSTCARD)', { ...MD, over: [low('WORLD TITLE FIGHTS', 'world')] }), A('cm_tigers_1911', 'VERNON TIGERS GAME, 1911', { ...MD, cutW: 'And', over: [low('THE VERNON TIGERS', 'Tigers')] })]);
  beats('A013', [V('cm_arena_1925', 'VERNON ARENA AND BALLPARK, c. 1925', { ...MA })]);
  beats('A013B', [
    A('cm_sanborn_1920', 'FIRE INSURANCE MAP, 1920', { ...MDc, over: [low('PROHIBITION: 1920', 'Prohibition')] }),
    A('cm_tigers_ross', 'VERNON TIGERS BASEBALL CARD', { ...MDc, cutW: 'Tigers', over: [low('TIGERS LEAVE: 1925', 'left')] }),
    A('cm_doyle_coliseum_ad', 'L.A. TIMES, 1 JAN 1925', { ...MDc, cutW: 'arena', over: [low('ARENA BURNS: 1927', 'burned')] }),
    I('px_forklift2', 'WAREHOUSE WORK', { cutW: 'Vernon' }),
  ]);
  beats('A014', [Q(null, 'JOHN LEONIS', '45 YEARS', null, 'ON THE CITY COUNCIL', 'Source: LA Times; Vernon history'), I('px_money', 'BANKNOTES', { cutW: 'and', over: [low('AND THE LOCAL BANK', 'bank')] })]);
  beats('A014B', [V('cm_river_aerial2', 'VERNON FROM THE AIR', { over: [low('NEARLY A CENTURY ON TOP', 'century')] })]);

  // ===== CH2 =====
  chapter('A015', 2, 'When your landlord is the city');
  beats('A015', [V('cm_soto_street', 'VERNON', { over: [head('WHO GETS TO VOTE?', 'vote', 200, 88)] })]);
  beats('A016', [I('px_la_homes', 'HOMES IN LOS ANGELES', { over: [low('HOUSES OWNED BY THE CITY', 'city')] })]);
  beats('A017', [
    I('px_keys', 'HOUSE KEYS', { over: [low('2011: ALMOST EVERY HOME', 'every')] }),
    Q('Rents', 'SOME RENTS, 2011', 'UNDER $240', null, 'A MONTH', 'Source: LA Times, 2011'),
    I('px_la_traffic', 'LOS ANGELES', { cutW: 'In', cutN: 2 }),
  ]);
  beats('A018', [V('cm_city_hall', 'VERNON CITY HALL', { over: [low('CLOSE TIES?', 'ties')] })]);
  beats('A019', [I('px_forklift', 'AT WORK'), Q('And', 'THINK ABOUT IT', 'LANDLORD = CITY', 'BOSS = CITY', 'VOTER = YOU', null)]);
  beats('A019B', [I('px_la_street', 'A LOS ANGELES NEIGHBORHOOD', { over: [low('NO NEIGHBORHOODS TO KNOCK ON', 'neighborhoods'), head('ONE APARTMENT BLOCK?', 'apartment', 200, 80)] })]);
  beats('A020', [I('px_ballot', 'ELECTION', { over: [low('"NOT A REAL ELECTION"', 'election')] })]);
  beats('A021', [Q(null, '2010 CENSUS', '112', null, 'RESIDENTS', 'Source: US Census Bureau')]);
  beats('A022', [A('cm_aerial_1925', 'VERNON, 1925', { ...MA, over: [low('JOHN LEONIS\'S GRANDSON', 'grandson')] }), Q('He', 'LEONIS MALBURG', 'MAYOR', '1974 – 2009', 'ON THE COUNCIL FROM 1956', 'Source: LA Times')]);
  beats('A023', [
    I('px_gavel', 'COURT', { over: [low('2009: HE RESIGNS', 'resigned')] }),
    I('px_ballot', 'ELECTION', { cutW: 'And', over: [low('FOUND GUILTY: VOTER FRAUD', 'guilty')] }),
    V('cm_hancock_park', 'HANCOCK PARK, LOS ANGELES', { cutW: 'The' }),
    V('cm_hancock_street', 'HANCOCK PARK, LOS ANGELES', { cutW: 'Their', over: [low('THEIR REAL HOME', 'home')] }),
  ]);

  // ===== CH3 =====
  chapter('A024', 3, 'Salaries from another planet');
  beats('A024', [I('px_boxes', 'FACTORY'), I('px_powerlines', 'POWER LINES', { cutW: 'electricity' }), I('px_money', 'CASH', { cutW: 'with', over: [low('FEW VOTERS WATCHING', 'voters')] })]);
  beats('A025', [I('px_forklift2', 'WAREHOUSE'), Q('at', 'BRUCE MALKENHORST', '~$500,000', null, 'A YEAR', 'Source: LA Times')]);
  beats('A026', [I('px_calc', 'COUNTING MONEY', { over: [low('PLEADED GUILTY: ~$60,000', 'sixty')] }), I('px_money', 'CASH', { cutW: 'on', in: 9, over: [low('GOLF · MASSAGES · DONATIONS', 'golf')] })]);
  beats('A027', [
    Q(null, 'HIS PENSION', '$500,000+', null, 'A YEAR', 'Source: CalPERS; LA Times'),
    I('px_meeting', 'OFFICE', { cutW: 'In', in: 15, over: [low('CUT TO ~$116,000', 'sixteen')] }),
    I('px_calc', 'COUNTING MONEY', { cutW: 'and', cutN: 2, over: [low('PAY BACK: MILLIONS', 'millions')] }),
  ]);
  beats('A028', [Q(null, 'ANOTHER ADMINISTRATOR', '~$800,000', null, 'IN ONE YEAR', 'Source: LA Times'), I('px_meeting', 'OFFICE', { cutW: 'In', cutN: 2, over: [low('PLEADED GUILTY: CONFLICT OF INTEREST', 'pleaded')] }), I('px_press', 'PAPERWORK', { cutW: 'over' })]);
  beats('A029', [I('px_la_freeway', 'LOS ANGELES'), Q('more', 'ONE MORE OFFICIAL, 2008', '$1.5 MILLION+', null, 'ADMINISTRATOR + CITY LAWYER', 'Source: LA Times'), I('px_shovel', 'WORK', { cutW: 'city', cutN: 1 })]);
  beats('A030', [V('cm_capitol', 'STATE CAPITOL, SACRAMENTO', { over: [low('GOVERNOR, 2008: $212,179', 'governor')] }), V('cm_assembly_chamber', 'CALIFORNIA STATE CAPITOL', { cutW: 'about' })]);
  beats('A030B', [I('px_la_freeway', 'LOS ANGELES', { in: 6, over: [low('PART-TIME COUNCIL: ~$70,000', 'seventy')] })]);

  // ===== CH4 =====
  chapter('A031', 4, 'The state tries to delete a city');
  beats('A031', [I('px_press', 'PRINTING PRESS', { over: [low('L.A. TIMES, 2010', 'Times')] }), V('cm_capitol', 'STATE CAPITOL, SACRAMENTO', { cutW: 'And' })]);
  beats('A032', [V('cm_assembly_chamber', 'CALIFORNIA STATE ASSEMBLY', { over: [low('2011: A NEW BILL', 'bill')] }), Q('Any', 'THE BILL (AB 46)', 'FEWER THAN 150', 'RESIDENTS?', 'NO MORE CITY', 'Source: California Legislature')]);
  beats('A033', [S('globe', { lon: -119.6, lat: 36.6, R: [[0, 2300], [4, 2600]], pins: [{ ...L.vern, label: 'VERNON', at: 1.6 }], over: [head('GUESS WHICH ONE', 'Guess', 200, 88, Yc)] })]);
  beats('A034', [Q(null, 'STATE ASSEMBLY', '62 – 7', null, 'PASSED', 'Source: California Legislature'), I('px_la_traffic', 'LOS ANGELES', { cutW: 'Vernon' })]);
  beats('A035', [
    I('px_highway_trucks', 'TRUCKS ON A FREEWAY', { over: [low('VERNON FIGHTS BACK', 'fought')] }),
    I('px_powerlines', 'POWER LINES', { cutW: 'Vernon\'s', over: [low('CHEAP POWER · FAST PERMITS', 'permits')] }),
    I('px_forklift', 'WAREHOUSE', { cutW: 'Merge', over: [low('THOUSANDS OF JOBS AT RISK', 'jobs')] }),
  ]);
  beats('A036', [Q(null, 'STATE SENATE', '8 VOTES SHORT', null, 'VERNON SURVIVES', 'Source: California Legislature')]);
  beats('A037', [
    I('px_meeting', 'MEETING', { over: [low('COUNCIL PAY: $70K → $25K', 'twenty-five')] }),
    I('px_keys', 'HOUSE KEYS', { cutW: 'An', over: [low('INDEPENDENT HOUSING COMMISSION', 'commission')] }),
    I('px_la_street2', 'HOMES', { cutW: 'And', over: [low('NEW TENANTS: BY LOTTERY', 'lottery')] }),
  ]);
  beats('A038', [I('px_crane', 'NEW BUILDING', { over: [low('2015: 45 NEW APARTMENTS', 'apartments')] }), I('px_la_street2', 'A HOME IN LOS ANGELES', { cutW: 'It', over: [low('POPULATION: ROUGHLY DOUBLED', 'double')] })]);
  beats('A039', [V('cm_river_aerial2', 'VERNON FROM THE AIR', { over: [low('2020 CENSUS: 222 RESIDENTS', 'twenty-two')] })]);
  // ===== CH5 =====
  chapter('A040', 5, 'Pigs, lead and electricity');
  beats('A040', [I('px_la_street', 'NEIGHBORHOODS NEAR VERNON', { in: 12 })]);
  beats('A041', [V('cm_farmer_john_van', 'A FARMER JOHN VAN', { over: [low('FARMER JOHN', 'Farmer')] }), I('px_pig', 'PIGS', { cutW: 'covered', over: [low('A GIANT PIG MURAL, FROM 1957', 'painting')] })]);
  beats('A042', [
    I('px_hotdog', 'SAUSAGES', { over: [low('DODGER DOGS', 'Dodger')] }),
    Q('That', 'FARMER JOHN PLANT', 'CLOSED 2023', null, '~1,800 JOBS LOST', 'Source: Food Dive; LAist'),
    V('cm_farmer_john_van', 'A FARMER JOHN VAN', { cutW: 'About' }),
  ]);
  beats('A042B', [I('px_bread', 'BAKERY', { over: [low('TODAY: PAPA CANTELLA\'S', 'Cantella\'s')] }), I('px_loader', 'INDUSTRIAL YARD', { cutW: 'Vernon', in: 10, over: [low('MEAT · BAKERIES · DAIRIES', 'dairies')] }), V('cm_loading_bays', 'LOADING BAYS, VERNON', { cutW: 'A', cutN: 2 })]);
  beats('A043', [I('px_smoke', 'SMOKESTACKS', { in: 6 }), A('cm_exide_furnace', 'EXIDE PLANT, VERNON, 2014 (CA DTSC)', { cutW: 'battery', over: [low('EXIDE', 'Exide')] }), I('px_la_traffic', 'CARS IN LOS ANGELES', { cutW: 'melted', in: 20, over: [low('~90 YEARS OF OLD CAR BATTERIES', 'ninety')] })]);
  beats('A044', [I('px_la_homes', 'HOMES NEAR VERNON', { in: 8, over: [low('UP TO 10,000 HOMES', 'thousand')] }), I('px_la_street', 'NEIGHBORHOODS NEAR VERNON', { cutW: 'Places', in: 5 })]);
  beats('A045', [
    A('cm_exide_furnace', 'EXIDE PLANT, 2014', { motion: 'C', spot: { x: 1100, y: 560, r: 260, at: 0.3 }, over: [low('2015: CLOSED FOR GOOD', 'close')] }),
    I('px_excavator', 'SOIL CLEANUP', { cutW: 'Since', over: [low('$500M+ · ~6,500 HOMES', 'homes')] }),
    I('px_playground', 'PLAYGROUND', { cutW: 'plus', over: [low('STILL NOT FINISHED', 'finished')] }),
  ]);
  beats('A046', [V('cm_water_tower', 'CITY OF VERNON WATER TOWER', { over: [low('VERNON\'S OWN UTILITY', 'power')] }), I('px_substation', 'POWER LINES', { cutW: 'The', over: [low('POWER · WATER · GAS · FIBER', 'fiber')] })]);
  beats('A047', [I('px_servers', 'SERVER RACKS', { over: [low('AI DATA CENTERS', 'AI')] }), I('px_servers2', 'SERVERS', { cutW: 'Giant' }), Q('One', 'ONE DATA CENTER', '26,000+', 'HOMES', 'WORTH OF POWER', 'Source: Inside Climate News')]);
  beats('A047B', [I('px_la_night', 'LOS ANGELES AT NIGHT', { over: [low('POWER FOR LESS', 'less')] }), I('px_shovel', 'BUILDING', { cutW: 'So' })]);

  // ===== CH6 =====
  chapter('A048', 6, 'So who runs it now?');
  beats('A048', [V('cm_city_hall', 'VERNON CITY HALL', { ...MA })]);
  beats('A049', [Q(null, 'APRIL 2026', '108', null, 'REGISTERED VOTERS', 'Source: City of Vernon, certified results'), I('px_vote_usa', 'VOTE', { cutW: 'registered', over: [low('54 VOTED', 'voted')] })]);
  beats('A050', [Q(null, 'THE WINNER', '38 VOTES', null, null, 'Source: City of Vernon')]);
  beats('A051', [V('cm_welcome_sign', 'VERNON', { over: [low('50,000 JOBS · OWN POWER COMPANY', 'jobs')] })]);
  beats('A052', [I('px_forklift', 'WAREHOUSE', { in: 5 }), I('px_vote_usa', 'VOTE', { cutW: 'And', in: 4, over: [low('A FEW DOZEN VOTERS DECIDE', 'dozen')] })]);
  beats('A052B', [I('px_la_downtown', 'LOS ANGELES FROM THE AIR', { in: 20, over: [low('LESS A TOWN, MORE A COMPANY', 'company')] }), I('px_servers', 'SERVERS', { cutW: 'The', in: 8, over: [low('POWER · PERMITS · LAND', 'land')] })]);
  beats('A053', [I('px_highway_trucks', 'TRUCKS ON A FREEWAY', { in: 12, over: [low('CHANGED A LOT SINCE 2011', 'changed')] })]);
  beats('A054', [I('px_loader', 'INDUSTRIAL YARD', { in: 15 }), V('cm_river_aerial', 'VERNON FROM THE AIR', { cutW: 'a', ...MA })], { tail: T.e('A055') - T.e('A054') });
  add(T.tl.voiceEnd + 0.4, S('endscreen', {}), 'fade');
  return out;
}
module.exports = { assets, build, defaultTrans: 'cut', splitOver: 4.5, splitTo: 3, smooth: true };
