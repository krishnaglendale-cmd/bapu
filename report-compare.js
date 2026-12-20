/* BAPU report comparison (20 Dec 2026, Krish's ask): put a new blood report beside an earlier one of the SAME person,
   test by test, and raise amber or red only when a value moves out of its normal range or further out of it.
   TEST PAGE ONLY (compare-test/). The live report reader does not load this file yet.

   Rules (a doctor can check them line by line; change the numbers in RULES, not the logic):
   - Done on the phone by plain code, not by the AI. Works offline, costs nothing.
   - Each report is judged against ITS OWN printed normal range (labs differ). If one report has no range, the other's is used.
   - Different units (mg/dL vs mmol/L) are never compared: shown as "can't compare", no guess.
   - A value that got better, or stayed normal, gets no colour.
   - No advice to see a doctor (Krish, 17 Dec). The colour and the plain line are all. */
(function (root) {
  var RULES = {
    same: 0.02,     // a change smaller than 2% of the old value counts as "same"
    redFar: Infinity, // Krish, 20 Dec call: "don't cause alarm chaos with red warnings. Use amber. Wherever possible."
                      // So a value out of its printed range is amber, never red. (It was: more than 20% out -> red.)
    worse: 0.10     // already out, and moved at least 10% further from the limit -> worse (amber; red if also beyond redFar)
  };

  /* Blood sugar bands in mg/dL (Krish, 20 Dec 2026 call). These apply to the new value on its own, with or without an
     earlier report, and win over the printed range. mmol/L values get no band (never converted or guessed).
     - Any sugar test (fasting, after food, random) below 70: red, low sugar.
     - Random sugar, known diabetic: up to 200 plain, above 200 amber, above 300 red (his numbers, 20 Dec call: "250 in amber. And above 300 in red").
     - Random sugar, not diabetic or not known: above 140 amber with "get checked for diabetes". Never red on one reading:
       "a single reading can't establish whether he's diabetic... It has to be a series" (Krish, 20 Dec call). He asked
       for this line, so it is the one place the comparison mentions a doctor. Above 300: red even on one reading
       (Krish, 20 Dec call: "300... keep it in red only"). */
  var SUGAR = { low: 70, diabetic: { amber: 200, red: 300 }, other: { amber: 140, red: 300 } };

  /* Blood pressure, one reading (Krish, 20 Dec call): a raised reading is often anxiety; rest and check again, both bands.
     - systolic 140 or more, or diastolic 90 or more: amber.
     - diastolic 100 or more (Krish, 20 Dec call: "100 or above has to be red"): red.
     - systolic 140 or more, including 180 and above: amber, "rest 10 minutes and check again" (Krish, 20 Dec call 05:19:
       "amber 180 for systolic, and diastolic above 100... red"). This replaces his 05:13 "180... go to hospital".
       180 or more gets its own line: if still that high after the recheck, meet a doctor as soon as possible (05:21:
       "Go and meet a doctor as fast as possible, ASAP"). The hospital line (bpHosp) is kept in the text file, unused. */
  var BP = { amberSys: 140, amberDia: 90, redSys: Infinity, redDia: 100 };
  var SUGAR_TESTS = { fbs: 1, ppbs: 1, rbs: 1 };

  /* Same test under different printed names. Left side = the name BAPU uses. */
  var SAME = {
    hba1c: ["hba1c", "glycatedhaemoglobin", "glycatedhemoglobin", "glycosylatedhaemoglobin", "glycosylatedhemoglobin", "a1c"],
    fbs: ["fastingbloodsugar", "fbs", "fastingglucose", "glucosefasting", "bloodsugarfasting", "fastingplasmaglucose", "fpg"],
    ppbs: ["postprandialbloodsugar", "ppbs", "ppbloodsugar", "glucosepp", "postprandialglucose", "bloodsugarpp"],
    rbs: ["randombloodsugar", "rbs", "glucoserandom"],
    hb: ["haemoglobin", "hemoglobin", "hb", "hgb"],
    creat: ["creatinine", "serumcreatinine", "screatinine"],
    urea: ["urea", "bloodurea", "serumurea"],
    bun: ["bun", "bloodureanitrogen"],
    uric: ["uricacid", "serumuricacid"],
    tsh: ["tsh", "thyroidstimulatinghormone"],
    chol: ["totalcholesterol", "cholesterol", "cholesteroltotal", "serumcholesterol"],
    ldl: ["ldl", "ldlcholesterol", "cholesterolldl"],
    hdl: ["hdl", "hdlcholesterol", "cholesterolhdl"],
    tg: ["triglycerides", "triglyceride", "tg"],
    na: ["sodium", "serumsodium", "na"],
    k: ["potassium", "serumpotassium", "k"],
    plt: ["platelets", "plateletcount", "plt"],
    wbc: ["wbc", "totalleucocytecount", "totalleukocytecount", "tlc", "totalwbccount", "wbccount"],
    alt: ["sgpt", "alt", "alaninetransaminase", "alaninaminotransferase"],
    ast: ["sgot", "ast", "aspartatetransaminase", "aspartateaminotransferase"],
    vitd: ["vitamind", "vitamind3", "25ohvitamind", "25hydroxyvitamind"],
    b12: ["vitaminb12", "b12", "cyanocobalamin"],
    ferritin: ["ferritin", "serumferritin"],
    bp: ["bp", "bloodpressure"]
  };
  var ALIAS = {};
  Object.keys(SAME).forEach(function (k) { SAME[k].forEach(function (n) { ALIAS[n] = k; }); });

  /* Lowercase, drop brackets and everything but letters/digits. \p{M} kept so Indic names survive (project rule). */
  function squash(s) { return String(s || "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^\p{L}\p{M}\p{N}]/gu, ""); }
  function key(name) { var s = squash(name); return ALIAS[s] || s; }

  function num(s) { var m = String(s || "").replace(/,/g, "").match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; }
  /* "168 mg/dL" -> {n:168, unit:"mg/dl"}; "<5" -> n 5. Non-numbers ("Positive", "Reactive") -> null. */
  function value(s) {
    var n = num(s); if (n === null) return null;
    var unit = String(s).replace(/,/g, "").replace(/^[^\d-]*-?\d+(?:\.\d+)?/, "").trim().toLowerCase().replace(/\s+/g, "");
    return { n: n, unit: unit };
  }
  /* "70-100", "70 - 100 mg/dL", "below 5.7", "<5.7", "up to 200", "> 40", "more than 40" -> {lo, hi} */
  function range(s) {
    var t = String(s || "").toLowerCase().replace(/,/g, "");
    var two = t.match(/(-?\d+(?:\.\d+)?)\s*(?:-|–|to)\s*(-?\d+(?:\.\d+)?)/);
    if (two) return { lo: parseFloat(two[1]), hi: parseFloat(two[2]) };
    var n = num(t); if (n === null) return null;
    if (/(<|below|less than|up ?to|upto|under)/.test(t)) return { lo: null, hi: n };
    if (/(>|above|more than|over|at least)/.test(t)) return { lo: n, hi: null };
    return null;
  }
  /* How far outside the range, as a fraction of the limit crossed. 0 = inside. Sign: + high, - low. */
  function outBy(n, r) {
    if (!r) return null;
    if (r.hi !== null && n > r.hi) return r.hi === 0 ? 1 : (n - r.hi) / Math.abs(r.hi);
    if (r.lo !== null && n < r.lo) return r.lo === 0 ? -1 : -(r.lo - n) / Math.abs(r.lo);
    return 0;
  }

  /* diabetic: true, false, or null (not known). Returns {alert, note} or null. */
  function sugarBand(item, diabetic) {
    var k = key(item.name); if (!SUGAR_TESTS[k]) return null;
    var v = value(item.value); if (!v || (v.unit && v.unit !== "mg/dl")) return null;
    if (v.n < SUGAR.low) return { alert: "red", note: "sugarLow" };
    /* Fasting and after-food sugar (Krish, 20 Dec call). Above the printed upper limit (fasting 100, after food 140 if none
       is printed): amber with "check again" ("I told you amber. And double check again"); red only above 300.
       Not diabetic or not known: the line asks them to get checked for diabetes ("FBS above 170, 180 and the person is not
       diabetic... we'll have to check it again"). Known diabetic: "Sugar is high. Check again." */
    if (k === "fbs" || k === "ppbs") {
      var r = range(item.range), top = r && r.hi !== null ? r.hi : (k === "fbs" ? 100 : 140);
      if (v.n > SUGAR.other.red) return { alert: "red", note: "sugarHigh" };
      return v.n > top ? { alert: "amber", note: diabetic === true ? "sugarHigh" : "checkDiabetes" } : null;
    }
    if (k !== "rbs") return null;
    var b = diabetic === true ? SUGAR.diabetic : SUGAR.other;
    if (v.n > b.red) return { alert: "red", note: "sugarHigh" };
    if (v.n > b.amber) return { alert: "amber", note: diabetic === true ? "sugarHigh" : "checkDiabetes" };
    return null;
  }
  /* "150/95 mmHg" -> band or null. */
  function bpBand(item) {
    if (key(item.name) !== "bp") return null;
    var m = String(item.value || "").match(/(\d{2,3})\s*\/\s*(\d{2,3})/); if (!m) return null;
    var s = +m[1], d = +m[2];
    if (s >= BP.redSys) return { alert: "red", note: "bpHosp" };
    if (d >= BP.redDia) return { alert: "red", note: "bpHigh" };
    if (s >= 180) return { alert: "amber", note: "bp180" };
    if (s >= BP.amberSys || d >= BP.amberDia) return { alert: "amber", note: "bpRest" };
    return null;
  }
  function band(item, diabetic) { return sugarBand(item, diabetic) || bpBand(item); }

  /* One test, old vs new. Returns {name, old, new, change: up|down|same|null, alert: red|amber|null, note} */
  function one(o, nw) {
    var res = { name: nw.name || o.name, old: o.value, now: nw.value, range: nw.range || o.range, change: null, alert: null, note: "" };
    var a = value(o.value), b = value(nw.value);
    if (!a || !b) { res.note = "notnum"; return res; }
    if (a.unit && b.unit && a.unit !== b.unit) { res.note = "unit"; return res; }
    var diff = b.n - a.n, base = Math.abs(a.n) || 1;
    res.change = Math.abs(diff) / base < RULES.same ? "same" : diff > 0 ? "up" : "down";
    var ra = range(o.range) || range(nw.range), rb = range(nw.range) || range(o.range);
    if (!ra || !rb) { res.note = "norange"; return res; }
    var pa = outBy(a.n, ra), pb = outBy(b.n, rb);
    if (pb === 0) { res.note = pa === 0 ? "normal" : "better"; return res; }
    var far = Math.abs(pb) > RULES.redFar;
    if (pa === 0 || (pa > 0) !== (pb > 0)) { res.alert = far ? "red" : "amber"; res.note = "newout"; return res; }
    if (Math.abs(pb) - Math.abs(pa) >= RULES.worse * (1 + Math.abs(pa))) { res.alert = far ? "red" : "amber"; res.note = "worse"; return res; }
    res.note = Math.abs(pb) < Math.abs(pa) ? "better" : "stillout";
    return res;
  }

  /* Whole reports: {items:[{name,value,range}]}. Red first, then amber, then the rest; tests in only one report listed apart. */
  function compare(older, newer, diabetic) {
    var map = {}, out = [], onlyNew = [], seen = {};
    (older.items || []).forEach(function (it) { var k = key(it.name); if (k && !map[k]) map[k] = it; });
    (newer.items || []).forEach(function (it) {
      var k = key(it.name); if (!k || seen[k]) return; seen[k] = 1;
      if (map[k]) {
        var row = one(map[k], it), bd = band(it, diabetic), v = value(it.value);
        /* Random sugar in mg/dL and BP: Krish's bands alone decide the colour, not a printed range. */
        /* BP and sugar in mg/dL: Krish's bands alone decide the colour and the line, not the comparison. */
        if (k === "bp" || (SUGAR_TESTS[k] && v && (!v.unit || v.unit === "mg/dl"))) { row.alert = bd ? bd.alert : null; row.note = bd ? bd.note : (row.note === "better" ? "better" : ""); }
        else if (bd && (!row.alert || bd.alert === "red")) { row.alert = bd.alert; row.note = bd.note; }
        out.push(row);
      } else onlyNew.push(it.name);
    });
    var onlyOld = Object.keys(map).filter(function (k) { return !seen[k]; }).map(function (k) { return map[k].name; });
    var rank = { red: 0, amber: 1 };
    out.sort(function (x, y) { return (x.alert ? rank[x.alert] : 2) - (y.alert ? rank[y.alert] : 2); });
    return { rows: out, onlyNew: onlyNew, onlyOld: onlyOld };
  }

  /* Saved reports: on this phone only (localStorage), values + date + label, never the photo. */
  var STORE = "bapu-reports-v1";
  function all() { try { return JSON.parse(localStorage.getItem(STORE) || "[]"); } catch (e) { return []; } }
  function save(rep) {
    var list = all();
    list.push({ who: rep.who || "", diabetic: rep.diabetic === true ? true : rep.diabetic === false ? false : null, date: rep.date || "", saved: new Date().toISOString().slice(0, 10),
      items: (rep.items || []).map(function (i) { return { name: i.name, value: i.value, range: i.range }; }) });
    try { localStorage.setItem(STORE, JSON.stringify(list)); return true; } catch (e) { return false; }
  }
  function latestFor(who) { var l = all().filter(function (r) { return r.who === who; }); return l.length ? l[l.length - 1] : null; }
  function wipe() { try { localStorage.removeItem(STORE); } catch (e) {} }

  var api = { RULES: RULES, SUGAR: SUGAR, BP: BP, sugarBand: sugarBand, bpBand: bpBand, band: band, key: key, value: value, range: range, one: one, compare: compare, all: all, save: save, latestFor: latestFor, wipe: wipe };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.BAPU_CMP = api;
})(this);
