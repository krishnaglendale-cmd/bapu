/* BAPU report reader screen (draft, 17 Dec 2026).
   Adds a 4th tab, "Read report", beside the 3 existing ones. It does not change how the existing
   screens work. The photo leaves the phone ONLY from this screen, and only after the person ticks
   the consent box. Nothing is kept on the phone except a random phone id (for the free count).
   Switched on 17 Dec 2026 on Krish's yes (with the tick box and three privacy lines). An empty READER_URL
   makes the screen say "not switched on yet".
   Add #demo to the page address to see a made-up sample result without any internet call. */
(function(){
"use strict";
var READER_URL = window.BAPU_READER_URL !== undefined ? window.BAPU_READER_URL : "https://cfrvjmbeqebqtfnchvqg.supabase.co/functions/v1/bapu-read-report";   /* switched on 17 Dec 2026 (Krish's yes); tests set BAPU_READER_URL */
/* Read-aloud voice: Sarvam AI's Kavitha through BAPU's voice server (200 plays a day, 20 per phone).
   If it fails or the day's limit is reached, the phone's own voice reads instead. Tests set BAPU_VOICE_URL. */
var VOICE_URL = window.BAPU_VOICE_URL !== undefined ? window.BAPU_VOICE_URL : "https://cfrvjmbeqebqtfnchvqg.supabase.co/functions/v1/bapu-voice";
var FREE = 10;   /* 22 Dec 2026 (Krish): at least 10 free readings per phone; the server keeps the real count */
/* 1 Jan 2027 (Krish: "add it"): a private tester code gives THIS phone up to 25 readings in all (plain and Advanced), past the per-phone free limit, for Krish and his
   testers. Opening BAPU with ?tester=CODE in the address saves it on the phone and cleans the address. The server checks
   the code every time (a wrong code gets the normal limits); the daily caps stay for everyone. */
(function(){ try { var m = /[?&]tester=([A-Za-z0-9_-]{6,64})/.exec(location.search); if (m) { localStorage.setItem("bapu-tester", m[1]);
  history.replaceState(null, "", location.pathname + location.search.replace(/([?&])tester=[^&]*&?/, "$1").replace(/[?&]$/, "") + location.hash); } } catch(e){} })();
var tester = function(){ try { return localStorage.getItem("bapu-tester") || ""; } catch(e){ return ""; } };
var RT = window.BAPU_RT, $ = function(id){ return document.getElementById(id); };
if (!RT || !$("tab-scan")) return;
var demo = window.BAPU_READER_DEMO === true || /(^|[#&?])demo\b/.test(location.hash + location.search);
var lang = function(){ var l = document.documentElement.lang; return RT[l] ? l : "en"; };
var r = function(k){ return RT[lang()][k] || RT.en[k] || ""; };
var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
var lastPhotos = [];   /* EVIDENCE whole report (25 Dec, Krish's go-live): the photos of the reading on screen, kept only in this page */
var kind = "", photos = [], busy = false, last = null, lastMsg = "";

/* ---- the tab and the screen ---- */
var css = document.createElement("style");
css.textContent = "nav{grid-template-columns:repeat(4,minmax(0,1fr))}" +
  ".rk{display:grid;gap:8px;margin:8px 0 4px}.rk button{min-height:56px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:var(--ink);font:inherit;font-weight:700;font-size:1.05rem;cursor:pointer;text-align:left;padding:0 14px}" +
  ".rk button[aria-pressed=true]{border-color:var(--green);background:var(--okbg)}" +
  ".rthumbs{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}.rthumbs figure{margin:0;width:96px}.rthumbs img{width:96px;height:96px;object-fit:cover;border-radius:10px;border:2px solid var(--line);display:block}" +
  ".rpdf{width:96px;height:96px;border-radius:10px;border:2px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:700;text-align:center;overflow:hidden}.rpdf small{font-weight:400;font-size:.7rem;word-break:break-all;max-height:3em;overflow:hidden;padding:0 4px}" +
  ".rthumbs button{width:100%;min-height:40px;margin-top:4px;border-radius:8px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:.9rem;cursor:pointer}" +
  ".rconsent{display:flex;gap:12px;align-items:flex-start;margin:14px 0 0;padding:12px;border:2px solid var(--line);border-radius:12px;background:var(--panel);font-size:.98rem}.rconsent input{width:28px;height:28px;flex:none;margin-top:2px}" +
  ".ritem{border-top:1px solid var(--line);padding:10px 0}.ritem:first-child{border-top:0}.ritem .nm{font-weight:800}.ritem .vv{font-variant-numeric:tabular-nums;font-weight:700}" +
  ".rflag{display:inline-block;font-size:.8rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-left:6px;vertical-align:middle}.rflag.ok{background:var(--okbg)}.rflag.watch{background:var(--amberbg)}.rflag.doctor_today,.rflag.hospital_today{background:var(--redbg)}.rflag.info{background:var(--bg);border:2px solid var(--soft)}.rkeep{margin:6px 0 0;font-weight:700}" +
  ".runsure{font-size:.92rem;color:var(--soft);margin:4px 0 0}.rfind{min-height:44px;margin-top:6px;padding:0 14px;border-radius:22px;border:2px solid var(--green);background:var(--bg);color:var(--green);font:inherit;font-weight:700;cursor:pointer}" +
  ".rnext{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:var(--amberbg);color:var(--ink);font-weight:800;font-size:1.05rem}" +
  ".rpulse{outline:4px solid var(--green);outline-offset:3px;animation:rpulse 1.2s ease-in-out 3}@keyframes rpulse{50%{outline-color:transparent}}@media (prefers-reduced-motion:reduce){.rpulse{animation:none}}" +
  ".rdisc{font-weight:800;text-align:center;margin:14px 0 4px}.rsmall{font-size:.8em;font-weight:400;color:#555;margin:6px 0 0;text-align:center}.rlinks a{display:block;padding:6px 0;color:var(--green);font-weight:700}";
document.head.appendChild(css);

var tab = document.createElement("button");
tab.setAttribute("role", "tab"); tab.id = "tab-report"; tab.setAttribute("aria-selected", "false");
tab.innerHTML = '<span class="ic" aria-hidden="true">📄</span><span id="rTabTxt"></span>';
$("tab-scan").parentNode.appendChild(tab);

var pane = document.createElement("section");
pane.id = "pane-report"; pane.hidden = true;
pane.innerHTML =
  '<p class="note" id="rIntro"></p>' +
  '<a class="go" id="rScanLink" href="scan/" style="display:block;text-align:center;text-decoration:none">\u00a0</a>' +   /* 22 Dec, Krish's yes: button to the live scan reader */
  '<p class="note" id="rTip"></p>' +
  '<p class="qhead" id="rKind"></p><div class="rk" id="rKinds">' +
  '<button type="button" data-k="rx" aria-pressed="false"></button><button type="button" data-k="blood" aria-pressed="false"></button><button type="button" data-k="xray" aria-pressed="false"></button><button type="button" data-k="strip" aria-pressed="false"></button></div>' +
  '<button type="button" class="go" id="rAdd"></button><input type="file" id="rFile" accept="image/*" capture="environment" hidden>' +
  '<button type="button" class="go" id="rGal"></button><input type="file" id="rFileG" accept="image/*,application/pdf" multiple hidden>' +   /* 25 Dec, Krish: gallery and PDF too; still 3 in all */
  '<div class="rthumbs" id="rThumbs"></div><p class="note" id="rMax"></p>' +
  '<label class="rconsent"><input type="checkbox" id="rOk"><span id="rConsent"></span></label>' +
  '<p class="rnext" id="rNext" aria-live="polite" hidden></p>' +   /* 18 Dec: the next step, shown after a photo */
  '<button type="button" class="go" id="rRead"></button><p class="note" id="rFree"></p>' +
  '<div id="rOut" aria-live="polite"></div><p class="note" id="rPrivacy"></p><p class="note" id="rVoicePriv"></p>';
$("pane-scan").parentNode.insertBefore(pane, $("pane-scan").nextSibling);

/* ---- switching tabs: the existing three keep their own code; this only adds the 4th ---- */
function openReport(on){
  pane.hidden = !on; tab.setAttribute("aria-selected", on ? "true" : "false");
  if (on){
    ["med","o2","scan"].forEach(function(k){ $("tab-" + k).setAttribute("aria-selected", "false"); $("pane-" + k).hidden = true; });
    document.documentElement.classList.add("onscan");          /* hides the page-wide voice bar: this screen has its own Read aloud button */
    try { window.speechSynthesis && speechSynthesis.cancel(); } catch(e) {}
  } else stopVoice();
}
tab.addEventListener("click", function(){ openReport(true); });
/* the scan reader opens in the same language as BAPU (same site, its own saved setting) */
$("rScanLink").addEventListener("click", function(){ try { localStorage.setItem("bapu-radtest-lang", lang()); } catch(e){} });
["med","o2","scan"].forEach(function(k){ $("tab-" + k).addEventListener("click", function(){ openReport(false); }); });

/* ---- text in the chosen language; re-drawn when the language buttons change it ---- */
function paint(){
  $("rTabTxt").textContent = r("tab"); $("rIntro").textContent = r("intro"); $("rScanLink").textContent = r("scanLink"); $("rTip").textContent = r("tip");
  $("rKind").textContent = r("kind"); $("rConsent").textContent = r("consent"); $("rRead").textContent = r("read");
  $("rMax").textContent = r("max"); $("rPrivacy").textContent = r("privacy"); $("rVoicePriv").textContent = VOICE_URL ? r("voicePrivacy") + " " + r("voicePrivacyAuto") : "";  /* 18 Dec: second sentence added, first kept as it was */
  $("rAdd").textContent = photos.length ? r("more") : r("add"); $("rGal").textContent = r("addGal");
  [].forEach.call($("rKinds").children, function(b){ b.textContent = r({rx:"kRx",blood:"kBlood",xray:"kXray",strip:"kStrip"}[b.dataset.k]); });
  drawThumbs(); drawFree(); nextStep(false);
  if (last) draw(last); else if (lastMsg) msg(lastMsg);
}
new MutationObserver(paint).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});

/* ---- free readings: the server's count is the real one; this copy is for showing it ---- */
function freeLeft(){ try { var v = localStorage.getItem("bapu-reader-left10"); return v == null ? FREE : Math.max(0, +v); } catch(e){ return FREE; } }
function setFree(n){ try { localStorage.setItem("bapu-reader-left10", String(n)); } catch(e){} drawFree(); }
function drawFree(){ if (tester()) { $("rFree").textContent = "Tester phone: up to 25 readings with the tester code."; return; } var n = freeLeft(); $("rFree").textContent = n > 0 ? r("free").replace("{n}", n) : r("nofree"); }
function deviceId(){
  try { var v = localStorage.getItem("bapu-reader-id"); if (v) return v;
    var a = new Uint8Array(18); crypto.getRandomValues(a);
    v = btoa(String.fromCharCode.apply(null, a)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
    localStorage.setItem("bapu-reader-id", v); return v; } catch(e){ return "nostorage-" + Date.now() + "-x"; }
}

/* ---- choosing the kind and taking photos ---- */
$("rKinds").addEventListener("click", function(e){
  var b = e.target.closest && e.target.closest("button"); if (!b) return;
  kind = b.dataset.k; [].forEach.call($("rKinds").children, function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
  nextStep(photos.length > 0);
});
$("rAdd").onclick = function(){ if (photos.length >= 3) return msg("max"); $("rFile").value = ""; $("rFile").click(); };
/* 25 Dec 2026 (Krish): choose photos or a PDF from the phone. Photos are made smaller the same way as the camera's;
   a PDF goes as it is (8 MB at most) and counts as one of the 3. Only the type and the data are sent, never the file name. */
var PDF_MAX = 8000000;
function readPdf(f){ return new Promise(function(ok, bad){ var fr = new FileReader(); fr.onload = function(){ var d = String(fr.result || "").split(",")[1] || ""; d ? ok({type:"application/pdf", data:d, name:f.name || "PDF"}) : bad(); }; fr.onerror = bad; fr.readAsDataURL(f); }); }
$("rGal").onclick = function(){ if (photos.length >= 3) return msg("max"); $("rFileG").value = ""; $("rFileG").click(); };
$("rFileG").onchange = function(){
  var fs = [].slice.call(this.files || []), room = 3 - photos.length, over = fs.length > room, big = false;
  fs = fs.slice(0, Math.max(0, room));
  var next = function(){
    var f = fs.shift();
    if (!f){ paint(); if (big) msg("pdfBig"); else if (over) msg("max"); setTimeout(function(){ nextStep(true); }, 150); return; }
    var isPdf = f.type === "application/pdf" || /\.pdf$/i.test(f.name || "");
    if (isPdf && f.size > PDF_MAX){ big = true; return next(); }
    (isPdf ? readPdf(f) : shrink(f)).then(function(p){ photos.push(p); if (p.dark) darkOk = false; next(); }, function(){ msg("photo"); next(); });
  };
  next();
};
$("rFile").onchange = function(){ var f = this.files && this.files[0]; if (f) shrink(f).then(function(p){ photos.push(p); if (p.dark) darkOk = false; paint(); setTimeout(function(){ nextStep(true); }, 150); }, function(){ msg("photo"); }); };
function drawThumbs(){
  $("rThumbs").innerHTML = photos.map(function(p, i){ return '<figure>' + (p.type === "application/pdf" ? '<div class="rpdf">📄 PDF<small>' + esc(p.name || "") + '</small></div>' : '<img alt="" src="data:image/jpeg;base64,' + p.data + '">') + '<button type="button" data-i="' + i + '">' + esc(r("remove")) + '</button></figure>'; }).join("");
}
$("rThumbs").addEventListener("click", function(e){ var b = e.target.closest && e.target.closest("button"); if (!b) return; photos.splice(+b.dataset.i, 1); paint(); });

/* 18 Dec 2026 (Krish's yes, after his phone test where the photo sat on screen and nothing told him to press
   "Read my report"): after each photo, a line says the next step, that step is outlined, and the page scrolls to it. */
function nextStep(go){
  var el = $("rNext"), k = "", tgt = null;
  [$("rKinds"), $("rOk").parentNode, $("rRead"), $("rThumbs")].forEach(function(x){ x.classList.remove("rpulse"); });
  if (photos.length && !busy){
    if (anyDark() && !darkOk){ k = "dark"; tgt = $("rThumbs"); }
    else if (!kind){ k = "nextKind"; tgt = $("rKinds"); }
    else if (!$("rOk").checked){ k = "nextTick"; tgt = $("rOk").parentNode; }
    else { k = "nextRead"; tgt = $("rRead"); }
  }
  el.hidden = !k; el.textContent = k ? r(k).replace("{b}", r("read")) : "";
  if (tgt){ void tgt.offsetWidth; tgt.classList.add("rpulse"); if (go) point(k === "nextKind" || k === "dark" ? tgt : $("rRead")); }
}
function point(el){ try { el.scrollIntoView({block:"center", behavior:"smooth"}); } catch(e){ try { el.scrollIntoView(); } catch(e2){} } }
$("rOk").addEventListener("change", function(){ nextStep(true); });

/* 18 Dec 2026 (after Krish's dark-room test): a photo whose brightest part is still dim is very likely too dark
   to read. The paper itself should be the brightest thing in the photo, so we look at how bright the brightest
   tenth of it is. Checked on the phone only; the photo is not sent for this. */
var DARK_P90 = 100;
function isDark(c){
  try {
    var w = 64, h = Math.max(1, Math.round(64 * c.height / c.width)), t = document.createElement("canvas"); t.width = w; t.height = h;
    var x = t.getContext("2d"); x.drawImage(c, 0, 0, w, h); var d = x.getImageData(0, 0, w, h).data, v = [];
    for (var i = 0; i < d.length; i += 4) v.push(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]);
    if (!v.length) return false; v.sort(function(a, b){ return a - b; });
    return v[Math.floor(v.length * 0.9)] < DARK_P90;
  } catch(e){ return false; }
}
function anyDark(){ return photos.some(function(p){ return p.dark; }); }
var darkOk = false;
function rxUnsure(){ return r("unsureRx") || r("unsure"); }

/* Makes the photo smaller on the phone before it is sent: longest side 1600 pixels, JPEG. */
function shrink(file, side, q){
  side = side || 1600; q = q || 0.8;
  return new Promise(function(ok, bad){
    var url = URL.createObjectURL(file), img = new Image();
    img.onload = function(){
      var s = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
      var c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      var data = c.toDataURL("image/jpeg", q).split(",")[1] || "";
      if (data.length > 4800000 && side > 1000) return shrink(file, 1200, 0.7).then(ok, bad);
      data ? ok({type:"image/jpeg", data:data, dark:isDark(c)}) : bad();
    };
    img.onerror = function(){ URL.revokeObjectURL(url); bad(); };
    img.src = url;
  });
}

/* ---- reading ---- */
function msg(k){ lastMsg = k; last = null; $("rOut").innerHTML = '<div class="result plain"><p class="action">' + esc(r(k)) + '</p>' + (k === "dark" ? '<p>' + esc(r("darkGo").replace("{b}", r("read"))) + '</p>' : '') + '</div>'; }
$("rRead").onclick = function(){
  if (busy) return;
  if (demo) return draw(sample());
  if (!kind){ msg("needKind"); nextStep(false); return point($("rKinds")); }
  if (!photos.length){ msg("needPhoto"); return point($("rAdd")); }
  if (!$("rOk").checked){ msg("needTick"); nextStep(false); return point($("rRead")); }
  if (anyDark() && !darkOk){ darkOk = true; msg("dark"); nextStep(false); return point($("rThumbs")); }
  if (!READER_URL) return msg("off");
  if (navigator.onLine === false) return msg("offline");
  if (freeLeft() <= 0 && !tester()) return msg("nofree");
  stopVoice(); busy = true; msg("reading2"); $("rRead").disabled = true; nextStep(false);
  /* 18 Dec 2026 (Krish's yes): Kavitha says the waiting line now and starts reading as soon as the first lines arrive. */
  RVoice.prime(); autoVoice = true; RVoice.waitLine(r("reading2"), lang());
  var ac = typeof AbortController === "function" ? new AbortController() : null, timer = setTimeout(function(){ ac && ac.abort(); }, 150000);
  fetch(READER_URL, { method:"POST", headers:{"content-type":"application/json"}, signal: ac && ac.signal,
    body: JSON.stringify((lastPhotos = photos.map(function(p){ return {type:p.type, data:p.data}; }), { consent:true, device:deviceId(), kind:kind, lang:lang(), images:photos.map(function(p){ return {type:p.type, data:p.data}; }), stream:true, tester:tester() || undefined })) })
  .then(function(res){
    /* 17 Dec 2026: the reading comes line by line and is shown as it arrives (older servers send it all at once). */
    var ct = (res.headers && res.headers.get("content-type")) || "";
    if (ct.indexOf("ndjson") >= 0 && res.body && res.body.getReader) return readLines(res);
    return res.json().catch(function(){ return {code:"fail"}; });
  })
  .then(function(j){
    streaming = false;
    if (typeof j.free_left === "number") setFree(j.free_left);
    if (j.code === "ok" && j.result) { if (!j.result.readable) { stopVoice(); return msg("notmed"); } photos = []; draw(j.result); paint(); }
    else { stopVoice(); msg({consent:"needTick",count:"max",photo:"photo",nofree:"nofree",busy:"busy",off:"off",slow:"slow"}[j.code] || "fail"); }
  })
  .catch(function(e){ streaming = false; stopVoice(); msg(e && e.name === "AbortError" ? "slow" : (navigator.onLine === false ? "offline" : "fail")); })
  .then(function(){ clearTimeout(timer); autoVoice = false; busy = false; $("rRead").disabled = false; nextStep(false); });
};

/* Reads the server's lines one at a time; each part is the reading so far. Ends with the "done" line. */
var streaming = false, autoVoice = false;
function readLines(res){
  var rd = res.body.getReader(), dec = new TextDecoder(), buf = "", fin = {code:"fail"};
  streaming = true;
  function one(line){
    var j; try { j = JSON.parse(line); } catch(e){ return; }
    if (j.t === "part" && j.result && j.result.readable !== false){
      draw(j.result, true);
      if (!talking && (autoVoice || voiceWanted())){ autoVoice = false; readAloud(j.result, true); } else voiceFeed(j.result, false);
    }
    else if (j.t === "done") fin = j;
  }
  function pump(){
    return rd.read().then(function(x){
      if (x.value) buf += dec.decode(x.value, {stream:true});
      var i; while ((i = buf.indexOf("\n")) >= 0){ one(buf.slice(0, i)); buf = buf.slice(i + 1); }
      if (x.done){ if (buf.trim()) one(buf); return fin; }
      return pump();
    });
  }
  return pump();
}
/* If the person has BAPU's voice switched on, the reading starts speaking as soon as the first lines arrive. */
function voiceWanted(){ try { return localStorage.getItem("bapu-voice") === "1"; } catch(e){ return false; } }

/* ---- showing the answer: the person's language first, English folded below ---- */
/* 20 Dec 2026 (Krish: "Make it amber"; "Use amber wherever possible. Only when it's not possible, use red"):
   the "Out of range" tag is amber, not red-pink. Red only where his bands say red: sugar below 70, sugar above 300,
   BP lower number 100 or more (report-compare.js). The words on the tag are unchanged. "Go to hospital" tags unchanged. */
/* 25 Dec 2026 (Krish): "A little off" is an American phrase. For a value a little outside its range, say which way:
   "Slightly high" or "Slightly low". Only where that language has the words; otherwise its own label stays as written. */
function flagKey(it){
  var k = FL[it.flag] || "fWatch";
  if (k !== "fWatch" || !window.BAPU_CMP) return k;
  var v = window.BAPU_CMP.value(it.value), g = window.BAPU_CMP.range(it.range), d = null;
  if (v && g){ if (g.hi !== null && v.n > g.hi) d = "fWatchHi"; else if (g.lo !== null && v.n < g.lo) d = "fWatchLo"; }
  return d && RT[lang()][d] ? d : k;
}
function tagClass(it){
  var b = window.BAPU_CMP && it.value ? window.BAPU_CMP.band(it, null) : null;
  if (b && b.alert === "red") return "hospital_today";
  if (it.flag === "doctor_today") return "watch";
  return it.flag;
}
var FL = {ok:"fOk", watch:"fWatch", doctor_today:"fOut", hospital_today:"fHosp", info:"fInfo"}; // 17 Dec: doctor_today label is "Out of range", not "Show a doctor"
function draw(o, live){
  /* 25 Dec 2026 (Krish's "go live"): EvidenceMD box, shown only on Krish's signed-in phone until 4 Jan 2027 (evidence-login.js). Added, nothing else changed. */
  if (window.BAPU_EVIDENCE) setTimeout(function(){ window.BAPU_EVIDENCE(o, live, demo, kind, lang(), lastPhotos); }, 0);
  if (!live && !talking) stopVoice();
  last = o; lastMsg = "";
  var en = lang() === "en", h = "";
  /* Urgent lines are BAPU's own fixed words, never the reader's. */
  if (o.urgent === "hospital_today") h += '<div class="result hosp"><div class="status"><span class="badge">!</span><span>' + esc(r("urgHosp")) + '</span></div></div>';
  // 17 Dec 2026 (Krish): no "see / show a doctor" advice. The doctor_today banner is no longer shown; "They will do it if it's necessary."
  // The hospital_today line above is ON HOLD, kept until Krish decides.
  h += '<div class="card">';
  if (o.demo) h += '<p class="note warn amber">' + esc(r("demo")) + '</p>';
  h += '<p class="qhead">' + esc(o.what_local || o.what_en) + '</p><p>' + esc(o.summary_local || o.summary_en) + '</p>';
  /* 17 Dec 2026: the date on a prescription, as written. */
  if (o.kind === "rx" && (o.summary_local || o.summary_en))
    h += o.date_written ? '<p><b>' + esc(r("dateLbl")) + '</b> ' + esc(o.date_written) + '</p>' + (o.date_sure === false ? '<p class="runsure">' + esc(rxUnsure()) + '</p>' : '')
      : (live ? '' : '<p class="src">' + esc(r("noDate")) + '</p>');
  if (o.items && o.items.length){
    h += '<div>' + o.items.map(function(it){
      return '<div class="ritem"><span class="nm">' + esc(it.name) + '</span>' + (it.value ? ' <span class="vv">' + esc(it.value) + '</span>' : '') +
        '<span class="rflag ' + esc(tagClass(it)) + '">' + esc(r(flagKey(it))) + '</span>' +
        (it.range ? '<div class="src">' + esc(r("range")) + ' ' + esc(it.range) + '</div>' : '') +
        '<div>' + esc(it.local || it.en) + '</div>' + (it.sure ? '' : '<p class="runsure">' + esc(r("unsure")) + '</p>') + '</div>';
    }).join("") + '</div>';
  }
  if (o.medicines && o.medicines.length){
    var strip = o.kind === "strip";
    h += '<p class="qhead">' + esc(r(strip ? "medsStrip" : "meds")) + '</p>' + o.medicines.map(function(m, i){
      /* 19 Dec (Krish): on a strip, a name the reader is not sure of is not shown at all, only "Medicine 1" and the retake line, so the screen never shows a guessed name next to "could not be read". */
      var hide = strip && !m.sure;
      return '<div class="ritem"><span class="nm">' + esc(hide ? medOrd(i) : m.name) + '</span>' + (m.generic && !hide ? ' <span class="src">(' + esc(m.generic) + ')</span>' : '') +
        (m.written ? '<div><b>' + esc(r("written")) + '</b> ' + esc(m.written) + '</div>' : '') +
        (hide ? '' : '<div>' + esc(m.for_local || m.for_en) + '</div>') + (m.sure ? '' : '<p class="runsure">' + esc(strip ? r("unsureStrip") : rxUnsure()) + '</p>') +
        /* 18 Dec 2026 (Krish's yes): name readable but dose or days doubtful gets its own line. */
        (m.sure && m.dose_sure === false ? '<p class="runsure">' + esc(r("unsureDose") || rxUnsure()) + '</p>' : '') +
        /* 17 Dec 2026: tablets written and days written don't add up (worked out by BAPU's code, not the AI). */
        (m.mismatch ? '<p class="runsure">' + esc(r("mismatch")) + '</p>' : '') +
        /* Thyroid, anti-epileptic and warfarin-type medicines: same brand always, so no cheaper-price button (Krish's rule). */
        (m.keep_brand ? '<p class="rkeep">' + esc(r("keepBrand")) + '</p>' : strip ? stripLine(m, i) :
        '<button type="button" class="rfind" data-m="' + i + '">💊 ' + esc(r("find")) + '</button>') + '</div>';
    }).join("");
  }
  if (o.cannot_local || o.cannot_en) h += '<p class="note"><b>' + esc(r("cannot")) + '</b> ' + esc(o.cannot_local || o.cannot_en) + '</p>';
  if (o.imaging_terms && o.imaging_terms.length){
    h += '<div class="rlinks"><p class="src">' + esc(r("imgMore")) + '</p>' + o.imaging_terms.map(function(term){
      return '<a target="_blank" rel="noopener noreferrer" href="https://radiopaedia.org/search?q=' + encodeURIComponent(term) + '">' + esc(term) + '</a>';
    }).join("") + '</div>';
  }
  if (!en && o.what_en){ // 17 Dec 2026: readings now come in the person's language only; this shows only for older answers
    h += '<details><summary>' + esc(r("eng")) + '</summary><p class="qhead">' + esc(o.what_en) + '</p><p>' + esc(o.summary_en) + '</p>' +
      (o.items || []).map(function(it){ return '<p><b>' + esc(it.name) + '</b> ' + esc(it.value) + ' — ' + esc(it.en) + '</p>'; }).join("") +
      (o.medicines || []).map(function(m){ return '<p><b>' + esc(m.name) + '</b> ' + esc(m.written) + ' — ' + esc(m.for_en) + '</p>'; }).join("") +
      (o.cannot_en ? '<p>' + esc(o.cannot_en) + '</p>' : '') + '</details>';
  }
  // 17 Dec 2026 (Krish): no "show this report to your doctor" closing and no "see a doctor" advice; the reading ends with the AI disclaimer. Chemist line stays for prescriptions.
  if (live) h += '<p class="note">' + esc(r("more")) + '</p>';
  /* 19 Dec (Krish): the chemist line and "AI can make mistakes" are a small-print note at the bottom, not big lines. Same words. */
  if (o.kind === "rx" || o.kind === "strip") h += '<p class="rsmall">' + esc(r("endRx")) + '</p>';
  h += '<p class="rsmall">' + esc(r("disc")) + '</p></div>';
  var vn = $("rVoiceNote"), vnText = vn && !vn.hidden ? vn.textContent : "";
  h += '<button type="button" class="go" id="rListen" aria-pressed="' + (talking ? 'true' : 'false') + '">' + esc(r(talking ? "listenStop" : "listen")) + '</button><p class="note voicenote" id="rVoiceNote"' + (vnText ? '' : ' hidden') + '>' + esc(vnText) + '</p>';
  /* 20 Dec 2026 (Krish's "go live"): blood report only, a new block under the reading: his sugar and BP colours, and
     a comparison with an earlier report of the same person kept on this phone (report-compare.js). Added, nothing above changed. */
  var cmpOn = !live && (o.kind || kind) === "blood" && o.items && o.items.length && window.BAPU_CMP;
  if (cmpOn) h += '<div class="card" id="rCmp"></div>';
  /* 25 Dec 2026 (Krish, PDF TEST COPY): save the reading as a PDF on the phone, the way the scan reader does: the phone's
     own print screen has "Save as PDF". Only the reading box goes into the PDF. Nothing is sent anywhere. */
  /* 1 Jan 2027 (Krish: "We have to tell the patients how to do it"): one Share button that opens the phone's own share
     screen (WhatsApp and others) with the reading as text. Save as PDF below stays as it was. */
  if (!live) h += '<button type="button" class="go" id="rShare">' + esc(rp("share")) + '</button><p class="note">' + esc(rp("shareHint")) + '</p>';
  if (!live) h += '<button type="button" class="go" id="rPdf">' + esc(rp("savePdf")) + '</button><p class="note">' + esc(rp("pdfHint")) + '</p>';
  if (!live) h += '<button type="button" class="go" id="rAgain">' + esc(r("again")) + '</button>';
  $("rOut").innerHTML = h;
  if (cmpOn) drawCmp(o);
  $("rListen").onclick = function(){ if (talking) return stopVoice(); readAloud(last, streaming); };
  if (!live) voiceFeed(o, true); // a voice already running from the line-by-line reading carries on to the end
  if (live) return;
  $("rShare").onclick = function(){ shareReading(o); };
  $("rPdf").onclick = function(){ printReading(o); };
  $("rAgain").onclick = function(){ lastPhotos = []; cmpKept = false; stopVoice(); last = null; lastMsg = ""; photos = []; $("rOut").innerHTML = ""; paint(); pane.scrollIntoView(); };
  [].forEach.call($("rOut").querySelectorAll(".rfind"), function(b){
    b.onclick = function(){ var m = o.medicines[+b.dataset.m];
      if (o.kind === "strip"){ var x = stripPick(m); if (x) showMed(x); return; }   /* strip: open exactly the medicine BAPU matched */
      findPrice((m.generic || m.name).replace(/\(.*?\)/g, "")); };
  });
}
/* ---- Save as PDF (25 Dec 2026, TEST COPY) ---- */
var RP = {
  en:{share:"📤 Share (WhatsApp)", shareHint:"Sends the reading as text to WhatsApp or any other app you choose.", copied:"Copied. Open WhatsApp and paste it.", savePdf:"📄 Save as PDF", pdfHint:"On the next screen, choose \"Save as PDF\". The PDF stays on this phone.", made:"Made on this phone by BAPU"},
  kn:{share:"📤 ಶೇರ್ ಮಾಡಿ (WhatsApp)", shareHint:"Reading ಅನ್ನು WhatsApp ಅಥವಾ ನೀವು ಆರಿಸೋ app ಗೆ text ಆಗಿ ಕಳುಹಿಸುತ್ತೆ.", copied:"Copy ಆಯ್ತು. WhatsApp ಓಪನ್ ಮಾಡಿ paste ಮಾಡಿ.", savePdf:"📄 PDF ಆಗಿ ಸೇವ್ ಮಾಡಿ", pdfHint:"ಮುಂದಿನ screen ನಲ್ಲಿ \"Save as PDF\" ಆರಿಸಿ. PDF ಈ ಫೋನ್‌ನಲ್ಲೇ ಇರುತ್ತೆ.", made:"BAPU ಈ ಫೋನ್‌ನಲ್ಲಿ ಮಾಡಿದ್ದು"},
  hi:{share:"📤 शेयर करें (WhatsApp)", shareHint:"Reading को WhatsApp या आपकी चुनी किसी भी app में text के रूप में भेजता है।", copied:"Copy हो गया। WhatsApp खोलकर paste करें।", savePdf:"📄 PDF में सेव करें", pdfHint:"अगली screen पर \"Save as PDF\" चुनें। PDF इसी फोन में रहेगी।", made:"BAPU ने इस फोन पर बनाया"},
  ta:{share:"📤 Share செய்யுங்கள் (WhatsApp)", shareHint:"Reading-ஐ WhatsApp அல்லது நீங்கள் தேர்ந்தெடுக்கும் app-க்கு text ஆக அனுப்பும்.", copied:"Copy ஆனது. WhatsApp திறந்து paste செய்யுங்கள்.", savePdf:"📄 PDF ஆக சேமிக்கவும்", pdfHint:"அடுத்த screen-இல் \"Save as PDF\" தேர்ந்தெடுங்கள். PDF இந்த phone-இலேயே இருக்கும்.", made:"BAPU இந்த phone-இல் உருவாக்கியது"},
  te:{share:"📤 Share చేయండి (WhatsApp)", shareHint:"Reading ను WhatsApp లేదా మీరు ఎంచుకునే app కి text గా పంపుతుంది.", copied:"Copy అయింది. WhatsApp తెరిచి paste చేయండి.", savePdf:"📄 PDF గా సేవ్ చేయండి", pdfHint:"తర్వాతి screen లో \"Save as PDF\" ఎంచుకోండి. PDF ఈ phone లోనే ఉంటుంది.", made:"BAPU ఈ phone లో తయారు చేసింది"},
  ml:{share:"📤 Share ചെയ്യൂ (WhatsApp)", shareHint:"Reading WhatsApp-ലേക്കോ നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന app-ലേക്കോ text ആയി അയയ്ക്കും.", copied:"Copy ആയി. WhatsApp തുറന്ന് paste ചെയ്യൂ.", savePdf:"📄 PDF ആയി സേവ് ചെയ്യൂ", pdfHint:"അടുത്ത screen-ൽ \"Save as PDF\" തിരഞ്ഞെടുക്കൂ. PDF ഈ phone-ൽ തന്നെ ഇരിക്കും.", made:"BAPU ഈ phone-ൽ ഉണ്ടാക്കിയത്"},
  mr:{share:"📤 शेअर करा (WhatsApp)", shareHint:"Reading WhatsApp किंवा तुम्ही निवडलेल्या app मध्ये text म्हणून पाठवते.", copied:"Copy झाले. WhatsApp उघडून paste करा.", savePdf:"📄 PDF म्हणून सेव्ह करा", pdfHint:"पुढच्या screen वर \"Save as PDF\" निवडा. PDF याच फोनवर राहील.", made:"BAPU ने या फोनवर बनवले"}
};
function rp(k){ return (RP[lang()] || RP.en)[k] || RP.en[k]; }
/* 1 Jan 2027: the reading (and the Advanced report, if one came back) as plain text for the phone's share screen.
   Only what is already on the screen goes in; the reading never shows a person's name. Nothing is sent by BAPU itself. */
function shareText(o){
  var out = $("rOut"), box = out && out.querySelector(".card"); if (!box) return "";
  var c = box.cloneNode(true);
  [].forEach.call(c.querySelectorAll("button,audio,script,style"), function(b){ b.remove(); });
  var d = new Date(), dd = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  var kn = { rx: "kRx", blood: "kBlood", xray: "kXray", strip: "kStrip" }[o.kind || kind];
  var hosp = out.querySelector(".result.hosp");
  var t = "BAPU · " + (kn ? r(kn) : r("tab")) + " · " + dd + "\n\n" + (hosp ? hosp.innerText.trim() + "\n\n" : "") + c.innerText.replace(/\n{3,}/g, "\n\n").trim();
  var ev = document.getElementById("rEvidence"), ans = ev && ev.querySelector('div[style*="pre-wrap"]');
  if (ans){
    var head = ev.querySelector(".qhead");
    t += "\n\n" + (head ? head.innerText.trim() : "") + "\n" + ans.innerText.trim();
    var links = [].map.call(ev.querySelectorAll("ol a[href^='https://']"), function(a, i){ return (i + 1) + ". " + a.href; });
    if (links.length) t += "\n" + links.join("\n");
  }
  return t + "\n\nbapu.info";
}
function shareReading(o){
  var t = shareText(o); if (!t) return;
  var title = "BAPU";
  if (navigator.share) { navigator.share({ title: title, text: t }).catch(function(){}); return; }
  /* No share screen on this browser: copy the text, and also save it as a small text file. */
  var done = function(){ var n = document.createElement("p"); n.className = "note"; n.textContent = rp("copied"); var b = $("rShare"); if (b && !b.nextSibling.isSameNode(n)) b.parentNode.insertBefore(n, b.nextSibling); };
  try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function(){}); } catch(e){}
  try { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t], { type: "text/plain;charset=utf-8" })); a.download = "BAPU-reading.txt"; document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 2000); } catch(e){}
}
function printReading(o){
  var out = $("rOut"), box = out.querySelector(".card"); if (!box) return;
  var hosp = out.querySelector(".result.hosp");
  var p = document.getElementById("rPrint");
  if (!p){
    p = document.createElement("div"); p.id = "rPrint"; document.body.appendChild(p);
    var st = document.createElement("style");
    st.textContent = "#rPrint{display:none}@media print{body>*:not(#rPrint){display:none!important}#rPrint{display:block!important;color:#000;font-size:12pt}#rPrint button{display:none!important}#rPrint details{display:block}#rPrint h1{font-size:16pt;margin:0 0 4px}}";
    document.head.appendChild(st);
  }
  var c = box.cloneNode(true);
  [].forEach.call(c.querySelectorAll("button,audio"), function(b){ b.remove(); });
  [].forEach.call(c.querySelectorAll("details"), function(d){ d.open = true; });
  var d = new Date(), dd = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  var kn = { rx: "kRx", blood: "kBlood", xray: "kXray", strip: "kStrip" }[o.kind || kind];
  p.innerHTML = '<h1>BAPU · ' + esc(kn ? r(kn) : r("tab")) + '</h1><p class="src">' + esc(rp("made")) + ' · ' + dd + '</p>';
  if (hosp) p.appendChild(hosp.cloneNode(true));
  p.appendChild(c);
  window.print();
}
/* ---- Compare with an earlier report (20 Dec 2026). Kept only on this phone, only after the person taps Keep.
   Colours and lines are Krish's (report-compare.js has the numbers). Amber wherever possible; red only for sugar
   below 70 or above 300 and BP lower number 100 or more. ---- */
var cmpWho = "", cmpDia = {}, cmpKept = false;
function drawCmp(o){
  var C = window.BAPU_CMP, box = $("rCmp"); if (!box) return;
  if (!$("rCmpCss")){ var st = document.createElement("style"); st.id = "rCmpCss";
    st.textContent = ".rchip{min-height:40px;margin:3px;padding:0 14px;border-radius:20px;border:2px solid var(--green);background:var(--bg);color:var(--green);font:inherit;font-weight:700;cursor:pointer}.rchip[aria-pressed=true]{background:var(--green);color:#fff}#rCmpWho{font:inherit;padding:8px;border:2px solid var(--soft);border-radius:8px;width:60%;margin:6px 0}";
    document.head.appendChild(st); }
  /* The answer to "diabetic?" is remembered with the person's kept reports, so it isn't asked every time. */
  if (cmpWho && cmpDia[cmpWho] === undefined){ var lastKept = C.latestFor(cmpWho); if (lastKept && lastKept.diabetic !== null && lastKept.diabetic !== undefined) cmpDia[cmpWho] = lastKept.diabetic ? "yes" : "no"; }
  var dia = function(){ var d = cmpDia[cmpWho]; return d === "yes" ? true : d === "no" ? false : null; };
  var items = o.items.map(function(it){ return { name: it.name, value: it.value, range: it.range }; });
  var tag = function(alert, note){ return '<span class="rflag ' + (alert === "red" ? "hospital_today" : "watch") + '">' + esc(r(note)) + '</span>'; };
  var h = '<p class="qhead">' + esc(r("cTitle")) + '</p><p><b>' + esc(r("cWho")) + '</b></p><div>' +
    ["cMe","cAmma","cAppa"].map(function(k){ return '<button type="button" class="rchip" data-w="' + esc(r(k)) + '" aria-pressed="' + (cmpWho === r(k)) + '">' + esc(r(k)) + '</button>'; }).join("") +
    '</div><input id="rCmpWho" maxlength="20" autocomplete="off" value="' + esc(cmpWho) + '"><p class="src">' + esc(r("cWhoHint")) + '</p>' +
    '<p><b>' + esc(r("cDiaQ")) + '</b></p><div>' + [["yes","cYes"],["no","cNo"],["dk","cDk"]].map(function(x){
      return '<button type="button" class="rchip" data-d="' + x[0] + '" aria-pressed="' + (cmpDia[cmpWho] === x[0]) + '">' + esc(r(x[1])) + '</button>'; }).join("") + '</div>';
  var bands = items.map(function(it){ var b = C.band(it, dia()); return b ? '<div class="ritem"><span class="nm">' + esc(it.name) + '</span> <span class="vv">' + esc(it.value) + '</span>' + tag(b.alert, b.note) + '</div>' : ''; }).join("");
  if (bands) h += '<p class="qhead">' + esc(r("cSugarBp")) + '</p>' + bands;
  if (cmpWho){
    var list = C.all().filter(function(x){ return x.who === cmpWho; }), old = list.length ? list[list.length - (cmpKept && list.length > 1 ? 2 : 1)] : null;
    if (cmpKept && list.length < 2) old = null;
    if (!old) h += '<p class="src">' + esc(r("cNone")) + '</p>';
    else {
      var c = C.compare(old, { items: items }, dia());
      h += '<p class="qhead">' + esc(r("cHead").replace("{d}", old.date || old.saved)) + '</p>' + c.rows.map(function(x){
        var note = { newout:"cNewout", worse:"cWorse", better:"cBetter", normal:"cNormal", stillout:"cStillout", unit:"cUnit", notnum:"cNotnum", norange:"cNorange" }[x.note] || x.note;
        var arrow = x.change === "up" ? " ↑" : x.change === "down" ? " ↓" : x.change === "same" ? " (" + r("cSame") + ")" : "";
        return '<div class="ritem"><span class="nm">' + esc(x.name) + '</span>' + (x.alert ? tag(x.alert, note) : '') + '<div class="vv">' + esc(x.old) + ' → ' + esc(x.now) + esc(arrow) + '</div>' +
          (!x.alert && note ? '<div class="src">' + esc(r(note)) + '</div>' : '') + '</div>'; }).join("");
      if (c.onlyNew.length) h += '<p class="src">' + esc(r("cOnlyNew")) + ' ' + esc(c.onlyNew.join(", ")) + '</p>';
      if (c.onlyOld.length) h += '<p class="src">' + esc(r("cOnlyOld")) + ' ' + esc(c.onlyOld.join(", ")) + '</p>';
    }
  }
  h += cmpKept ? '<p><b>' + esc(r("cKept")) + '</b></p>' : '<button type="button" class="rfind" id="rCmpKeep">' + esc(r("cKeep")) + '</button><p class="src">' + esc(r("cKeepNote")) + '</p>';
  h += '<p id="rCmpMsg" class="runsure"></p><button type="button" class="rchip" id="rCmpWipe">' + esc(r("cWipe")) + '</button>';
  box.innerHTML = h;
  var inp = $("rCmpWho");
  inp.onchange = function(){ cmpWho = inp.value.trim(); cmpKept = false; drawCmp(o); };
  [].forEach.call(box.querySelectorAll("[data-w]"), function(b){ b.onclick = function(){ cmpWho = b.dataset.w; cmpKept = false; drawCmp(o); }; });
  [].forEach.call(box.querySelectorAll("[data-d]"), function(b){ b.onclick = function(){ cmpWho = inp.value.trim() || cmpWho; if (!cmpWho){ $("rCmpMsg").textContent = r("cNeedWho"); inp.focus(); return; } cmpDia[cmpWho] = b.dataset.d; drawCmp(o); }; });
  var k = $("rCmpKeep"); if (k) k.onclick = function(){ cmpWho = inp.value.trim() || cmpWho; if (!cmpWho){ $("rCmpMsg").textContent = r("cNeedWho"); inp.focus(); return; }
    C.save({ who: cmpWho, diabetic: dia(), date: new Date().toISOString().slice(0, 10), items: items }); cmpKept = true; drawCmp(o); };
  $("rCmpWipe").onclick = function(){ C.wipe(); cmpKept = false; drawCmp(o); $("rCmpMsg").textContent = r("cWiped"); };
}
/* ---- Read aloud, in the reading's language, with the phone's own built-in voice (free, no server, nothing sent).
   The page's own voice code is sealed inside its script, so this screen has its own small voice helper, RVoice,
   with the same rules: prefer the Indian voice for the language, read slowly, in short pieces (some phones stop
   after about 15 seconds). Since 17 Dec 2026 RVoice uses Sarvam AI (Kavitha) first, with this phone voice as the fallback.
   If the phone has no voice for the language it says so on screen; it never reads in another language. ---- */
var PhoneVoice = (function(){
  var ss = function(){ return window.speechSynthesis; }, timer = null;
  function pick(l){ var s = ss(); if (!s) return null; var vs = s.getVoices() || [], lc = function(x){ return String(x.lang || "").toLowerCase().replace("_", "-"); };
    return vs.filter(function(x){ return lc(x).indexOf(l + "-in") === 0; })[0] || vs.filter(function(x){ return lc(x).indexOf(l) === 0; })[0] || null; }
  function chunks(t){ var out = [], cur = ""; String(t).split(/(?<=[.?!\u0964])\s+/).forEach(function(sn){
    if (cur && (cur + " " + sn).length > 180){ out.push(cur); cur = sn; } else cur = cur ? cur + " " + sn : sn; }); if (cur) out.push(cur); return out; }
  return {
    /* onFail("none"): the phone cannot speak; onFail("nolang"): no voice for this language. */
    speak: function(text, l, onFail, retried, append){
      var s = ss(); if (!append) clearTimeout(timer);
      if (!s || typeof SpeechSynthesisUtterance === "undefined") return onFail("none");
      if (!retried && !(s.getVoices() || []).length){ var done = false, go = function(){ if (done) return; done = true; PhoneVoice.speak(text, l, onFail, true, append); };
        if (s.addEventListener) s.addEventListener("voiceschanged", go, {once:true}); timer = setTimeout(go, 1200); return; }
      var v = pick(l); if (!v && l !== "en") return onFail("nolang");
      if (!append) s.cancel(); chunks(text).forEach(function(part){ var u = new SpeechSynthesisUtterance(part); u.lang = l + "-IN"; if (v) u.voice = v; u.rate = .85; s.speak(u); });
    },
    /* Adds to what is already being read, without stopping it (used while lines are still arriving). */
    more: function(text, l, onFail){ PhoneVoice.speak(text, l, onFail, false, true); },
    stop: function(){ clearTimeout(timer); try { var s = ss(); if (s) s.cancel(); } catch(e){} },
    busy: function(){ var s = ss(); return !!(s && (s.speaking || s.pending)); }
  };
})();
/* Sarvam (Kavitha) first. Text goes in pieces of up to 500 letters; the next piece is fetched while one plays.
   Only the words of the reading are sent, never the photo. Any failure, or the day's limit, hands the rest
   to the phone's own voice; after a limit the phone voice is used for the rest of the visit. */
var RVoice = (function(){
  var SARVAM = {kn:1, hi:1, en:1, ta:1, te:1, ml:1, mr:1}, SILENT = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
  var q = [], playing = false, gen = 0, off = false, el = null, lng = "en", fail = null, phoneMode = false;
  function pieces(t){ var out = [], cur = "";
    String(t).split(/(?<=[.?!\u0964])\s+/).forEach(function(sn){
      while (sn.length > 500){ var cut = sn.lastIndexOf(" ", 500); if (cut < 100) cut = 500; out.push(sn.slice(0, cut)); sn = sn.slice(cut).trim(); }
      if (cur && (cur + " " + sn).length > 500){ out.push(cur); cur = sn; } else cur = cur ? cur + " " + sn : sn; });
    if (cur) out.push(cur); return out.filter(function(x){ return x.trim(); }); }
  function get(item){
    if (!item.p) item.p = fetch(VOICE_URL, { method:"POST", headers:{"content-type":"application/json"},
        body: JSON.stringify({ text:item.text, lang:lng, device:deviceId(), speaker:"kavitha" }) })
      .then(function(res){ return res.json().then(function(j){ return { status: res.status, j: j }; }); })
      .then(function(x){ if (x.j && x.j.code === "ok" && x.j.audio) return x.j.audio;
        if (x.status === 429 || (x.j && /full$/.test(x.j.code || ""))) off = true; throw new Error("voice"); });
    return item.p;
  }
  function toPhone(){ var rest = q.map(function(x){ return x.text; }).join(" "); q = []; playing = false; phoneMode = true;
    if (rest) PhoneVoice.more(rest, lng, fail || function(){}); }
  function pump(){
    if (playing || !q.length) return;
    var my = gen, item = q[0]; playing = true; get(item); if (q[1]) get(q[1]);
    item.p.then(function(audio){
      if (my !== gen) return;
      var src = "data:audio/wav;base64," + audio; el = el || new Audio();
      el.onended = el.onerror = function(){ if (my !== gen || el.src !== src) return; q.shift(); playing = false; pump(); };
      el.src = src; var pl = el.play(); if (pl && pl.catch) pl.catch(function(){ if (my === gen) toPhone(); });
    }, function(){ if (my === gen) toPhone(); });
  }
  function cloud(l){ return !!VOICE_URL && !off && SARVAM[l] && typeof Audio !== "undefined" && typeof fetch === "function"; }
  return {
    speak: function(text, l, onFail){ RVoice.stop(); lng = l; fail = onFail; phoneMode = !cloud(l);
      if (phoneMode) return PhoneVoice.speak(text, l, onFail);
      try { el = el || new Audio(); el.src = SILENT; var u = el.play(); if (u && u.catch) u.catch(function(){}); } catch(e){}   /* lets the phone play sound after this tap */
      RVoice.more(text, l, onFail); },
    more: function(text, l, onFail){ fail = onFail; if (phoneMode || !cloud(l)){ phoneMode = true; return PhoneVoice.more(text, l, onFail); }
      lng = l; pieces(text).forEach(function(t){ var z = q[q.length - 1];   /* 18 Dec: join small pieces not yet fetched, so fewer plays are used */
        if (z && !z.p && !z.cached && (z.text + " " + t).length <= 500) z.text += " " + t; else q.push({ text: t }); }); pump(); },
    /* Unlocks sound on the phone; must be called during the person's tap. */
    prime: function(){ try { el = el || new Audio(); el.src = SILENT; var u = el.play(); if (u && u.catch) u.catch(function(){}); } catch(e){} },
    /* The short "Reading..." line. Its sound is kept on the phone, so it costs one play per language, once. */
    waitLine: function(text, l){ RVoice.stop(); lng = l; fail = function(){};
      if (!cloud(l)){ phoneMode = true; return PhoneVoice.speak(text, l, function(){}); }
      phoneMode = false; var key = "bapu-vw-" + l + ":" + text, item = { text: text, cached: true }, have = null;
      try { have = localStorage.getItem(key); } catch(e){}
      if (have) item.p = Promise.resolve(have);
      else item.p = get({ text: text }).then(function(a){ try { localStorage.setItem(key, a); } catch(e){} return a; });
      q.push(item); pump(); },
    stop: function(){ gen++; q = []; playing = false; try { if (el){ el.onended = el.onerror = null; el.pause(); } } catch(e){} PhoneVoice.stop(); },
    busy: function(){ return playing || q.length > 0 || PhoneVoice.busy(); }
  };
})();
var talking = false, talkTimer = null;
/* What is read aloud, as numbered pieces, so that pieces already read are not read twice while lines arrive.
   done: the reading is complete, so the closing lines (chemist line, disclaimer) are added. */
/* 18 Dec (Krish, voice): an unclear medicine name is spoken as "ask the chemist or the doctor's assistant";
   The guessed name, and what it is for, are not spoken at all (Krish, same call): a patient may remember the wrong name.
   The screen keeps the guess, marked unclear, with the old chemist line. */
/* "Third medicine" etc. in the chosen language; after 10, "Medicine 11". */
function medOrd(i){ var o = r("medOrd"); return (o && o[i]) || String(r("medNum")).replace("{n}", i + 1); }
function earParts(o, done){
  var en = lang() === "en", L = function(a, b){ return (en ? b : (a || b)) || ""; }, parts = [];
  if (o.urgent === "hospital_today") parts.push(["urg", r("urgHosp")]); // doctor_today line dropped 17 Dec (Krish); hospital line on hold
  parts.push(["what", L(o.what_local, o.what_en)], ["sum", L(o.summary_local, o.summary_en)]);
  if (o.kind === "rx" && o.date_written) parts.push(["date", r("dateLbl") + " " + o.date_written + (o.date_sure === false ? " " + rxUnsure() : "")]);
  (o.items || []).forEach(function(it, i){ parts.push(["i" + i, it.name + (it.value ? ", " + it.value : "") + ". " + L(it.local, it.en) + (it.sure ? "" : " " + r("unsure"))]); });
  if (o.medicines && o.medicines.length) parts.push(["mh", r("meds")]);
  (o.medicines || []).forEach(function(m, i){ if (!m.sure){ parts.push(["m" + i, medOrd(i) + ". " + r(o.kind === "strip" ? "unsureStrip" : "unsureMed")]); return; } /* 18 Dec (Krish): say which medicine by its number, never the guessed name */ parts.push(["m" + i, m.name + ". " + (m.dose_sure === false ? (r("unsureDose") || rxUnsure()) + " " : (m.written ? r("written") + " " + m.written + ". " : "")) + L(m.for_local, m.for_en) + (m.keep_brand ? " " + r("keepBrand") : "") + (m.mismatch ? " " + r("mismatch") : "") + (o.kind === "strip" && !m.keep_brand ? " " + stripSay(m) : "")]); });
  if (o.cannot_local || o.cannot_en) parts.push(["c", r("cannot") + " " + L(o.cannot_local, o.cannot_en)]);
  if (done){ if (o.kind === "rx" || o.kind === "strip") parts.push(["end", r("endRx")]); parts.push(["disc", r("disc")]); }
  return parts.filter(function(p){ return p[1]; }).map(function(p){
    var t = String(p[1]).trim(); t = /[.?!\u0964:]$/.test(t) ? t : t + ".";
    return [p[0], t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/gu, "").replace(/\s+/g, " ")];
  });
}
function forEar(o){ return earParts(o, true).map(function(p){ return p[1]; }).join(" "); }
var spoken = {};
/* Speaks the pieces not yet spoken. Does nothing unless reading aloud is on. */
function voiceFeed(o, done){
  if (!talking || !o) return;
  var add = earParts(o, done).filter(function(p){ return !spoken[p[0]]; });
  if (!add.length) return;
  add.forEach(function(p){ spoken[p[0]] = 1; });
  RVoice.more(add.map(function(p){ return p[1]; }).join(" "), lang(), function(why){ setTalking(false); voiceNote(why === "none" ? "noVoiceAll" : "noLangVoice"); });
}
function setTalking(on){
  talking = on; var b = $("rListen"); clearInterval(talkTimer); if (!b) return;
  b.textContent = r(on ? "listenStop" : "listen"); b.setAttribute("aria-pressed", on ? "true" : "false");
  if (on) talkTimer = setInterval(function(){ if (!streaming && !RVoice.busy()) setTalking(false); }, 2500);
}
function voiceNote(k){ var n = $("rVoiceNote"); if (n){ n.hidden = !k; n.textContent = k ? r(k) : ""; } }
function readAloud(o, live){
  voiceNote(""); spoken = {}; setTalking(true);
  var first = earParts(o, !live); first.forEach(function(p){ spoken[p[0]] = 1; });
  RVoice.speak(first.map(function(p){ return p[1]; }).join(" "), lang(), function(why){ setTalking(false); voiceNote(why === "none" ? "noVoiceAll" : "noLangVoice"); });
}
function stopVoice(){ RVoice.stop(); setTalking(false); }

/* ---- Strip scanner (18 Dec 2026, TEST COPY): which medicine in BAPU's own list is EXACTLY what is printed on the strip.
   BAPU's rule for "same medicine": the same ingredients, the same strength of each, the same form (tablet, capsule,
   syrup...) and the same release type (SR/ER/XR/MR/CR/PR all count as one). The reader only reads the pack; this code
   decides, and when anything does not agree it finds nothing (shows less, not more). A brand on the strip that BAPU
   lists is preferred, so the brand price shown is that brand's own. ---- */
function sNorm(x){ return String(x || "").toLowerCase().normalize("NFC").replace(/µg|μg/g, "mcg"); }
function sNums(t){ /* strengths written as numbers, e.g. "50mg and ... 500mg" -> [50,500]; "50/500" -> [50,500] */
  return (sNorm(t).match(/\d+(?:\.\d+)?/g) || []).map(Number).sort(function(a, b){ return a - b; });
}
function sUnits(t){ var out = {}, re = /(\d+(?:\.\d+)?)\s*(mcg|mg|gm|g|ml|iu|%)/g, x; t = sNorm(t);
  while ((x = re.exec(t))) out[+x[1]] = x[2] === "gm" ? "g" : x[2]; return out; }
var REL = /\b(sr|er|xr|xl|mr|cr|pr|prolonged|extended|sustained|modified|controlled)\b/;
var GR = /\b(gastro|enteric|ec|dr|delayed)\b/;
var ACID = /prazole/;   /* Krish (24 Nov): acid medicines are always gastro-resistant, so a listing that doesn't say so is accepted */
function sForm(t){ t = sNorm(t);
  if (/syrup|suspension|solution|drops|liquid|elixir/.test(t)) return "liquid";
  if (/inject|vial|ampoule/.test(t)) return "inject";
  if (/cream|ointment|gel\b|lotion/.test(t)) return "skin";
  if (/inhal|rotacap|respule/.test(t)) return "inhale";
  if (/capsule|\bcap\b/.test(t)) return "cap";
  if (/tablet|\btab\b/.test(t)) return "tab";
  return ""; }
function sameMed(m, x){
  var printed = m.name + " " + m.generic, salt = x.s || "";
  var gen = sNorm(m.generic);
  if (!/[a-z]{4,}/.test(gen)) return false;                       /* no ingredient printed: we do not guess */
  var pn = sNums(m.generic).length ? sNums(m.generic) : sNums(m.name), xn = sNums(salt);
  if (!pn.length || pn.join(",") !== xn.join(",")) return false;   /* every strength must agree, and no extra ingredient */
  var pu = sUnits(printed), xu = sUnits(salt);
  for (var k in pu) if (xu[k] && xu[k] !== pu[k]) return false;    /* 50 mcg is not 50 mg */
  var ings = gen.split(/\s*(?:\+|,|\band\b|\/)\s*/).map(function(p){ return (p.match(/[a-z]{4,}/) || [""])[0]; }).filter(Boolean);
  var ls = sNorm(salt);
  if (!ings.length || !ings.every(function(w){ return ls.indexOf(w) >= 0; })) return false;
  if (REL.test(sNorm(printed)) !== REL.test(ls)) return false;
  if (!ACID.test(ls) && GR.test(sNorm(printed)) !== GR.test(ls)) return false;
  /* Different salts of one medicine are different medicines (Krish, 24 Nov: metoprolol succinate is not tartrate). */
  var SALTS = [["succinate", "tartrate"], ["sodium", "potassium"]], pp = sNorm(printed);
  for (var g = 0; g < SALTS.length; g++) for (var a = 0; a < 2; a++)
    if (pp.indexOf(SALTS[g][a]) >= 0 && ls.indexOf(SALTS[g][1 - a]) >= 0 && ls.indexOf(SALTS[g][a]) < 0) return false;
  var chew = /chewable/;   /* Krish (25 Nov): albendazole 400 chewable = standard; every other chewable stays separate */
  if (!/albendazole/.test(ls) && chew.test(sNorm(printed)) !== chew.test(ls)) return false;
  var pf = sForm(printed), xf = sForm(salt) || (x.u === "tab" ? "tab" : x.u === "cap" ? "cap" : "");
  if (pf && xf && pf !== xf) return false;
  if (!pf && xf && xf !== "tab" && xf !== "cap") return false;    /* a strip with no form printed is a tablet or capsule */
  return true;
}
var pickCache = {};
function stripPick(m){
  if (!m || !m.sure || m.keep_brand || typeof matches !== "function" || typeof pickMed !== "function") return null;
  var key = m.name + "|" + m.generic; if (key in pickCache) return pickCache[key];
  var first = sNorm(m.name).split(/[\s\-]+/)[0] || "", seen = [], tries = [m.name, first, m.generic,
    (sNorm(m.generic).split(/\s*\+\s*/)[0].match(/[a-z]{4,}/) || [""])[0]];
  tries.forEach(function(q){ if (q && q.length > 2) matches(q).slice(0, 40).forEach(function(x){ if (seen.indexOf(x) < 0) seen.push(x); }); });
  var ok = seen.filter(function(x){ return sameMed(m, x); });
  var own = ok.filter(function(x){ return ownBrand(m, x); })[0];
  return (pickCache[key] = own || ok[0] || null);
}
/* Is the brand on the strip the brand of this BAPU row? If not, the row is shown by its generic name, never by another brand's name. */
function ownBrand(m, x){ var first = sNorm(m.name).split(/[\s\-]+/)[0] || "";
  return !!first && [x.b || ""].concat(x.a || [], x.bn || []).map(sNorm).some(function(b){ return b.split(/[\s\-]+/)[0] === first; }); }
function shownName(m, x){ var first = sNorm(m.name).split(/[\s\-]+/)[0] || "";   /* the brand is shown only when it is the strip's own brand */
  return x.b && first && sNorm(x.b).split(/[\s\-]+/)[0] === first ? x.b : x.s; }
function stripLine(m, i){
  if (!m.sure) return "";                                          /* unclear name: no button, no guess */
  var x = stripPick(m);
  /* 19 Dec (Krish's phone test): a generic or other-company strip (Davaindia empagliflozin) is never shown as the big brand
     (Jardiance). Its prices are listed right here, and the brand appears only as a labelled line. The button that opens the
     brand-based medicine screen stays only for a strip that IS the row's brand (Ecosprin). */
  if (x && !ownBrand(m, x)) return '<p>' + esc(r("inBapu")) + ' <b>' + esc(shownName(m, x)) + '</b></p>' + (ownCol(m, x) ? ownLines(m, x) : lowLines(x)) + brandLine(x);
  return x ? '<p>' + esc(r("inBapu")) + ' <b>' + esc(shownName(m, x)) + '</b></p>' + ownLines(m, x) + '<button type="button" class="rfind" data-m="' + i + '">💊 ' + esc(r("find")) + '</button>'
           : '<p class="runsure">' + esc(r("stripNone")) + '</p>';
}
/* 19 Dec (Krish: "Teach it"): the reader also reads the company printed on the strip. When that company has its own
   price column in BAPU (Jan Aushadhi, Davaindia, Generic Aadhaar, MedPlus own brand, PlatinumRx), the strip is lined up
   with that company's own price and compared from there, not with the big brand. A branded strip (Ecosprin by USV)
   is unchanged: it is compared with its brand as before. */
var COLS = [
  {p:"j",  c:"Jan Aushadhi",    re:/jan\s*aushadhi|janaushadhi|\bpmbi\b|\bbppi\b|bureau of pharma/},
  {p:"d",  c:"Davaindia",       re:/dava\s*india|\bzota\b/},
  {p:"g",  c:"Generic Aadhaar", re:/generic\s*aa?dhaa?r/},
  {p:"mp", c:"MedPlus",         re:/medplus|optival/, own:"m"},
  {p:"xp", c:"PlatinumRx",      re:/platinum\s*rx/,  own:"x"}
];
function word1(s){ return sNorm(s || "").split(/[\s\-]+/)[0] || ""; }
function ownCol(m, x){
  var mk = sNorm(m.maker || ""), first = word1(m.name);
  for (var i = 0; i < COLS.length; i++){
    var C = COLS[i]; if (typeof x[C.p] !== "number") continue;
    if (mk && C.re.test(mk)) return {p:C.p, c:C.c};
    /* MedPlus or PlatinumRx: the strip's own brand is that column's product (Agivilda M is MedPlus's own),
       but never the row's big brand, which MedPlus also sells (Ecosprin stays branded). */
    if (C.own && x[C.own] && first.length >= 4 && word1(x[C.own]) === first && word1(x.b) !== first) return {p:C.p, c:C.c};
  }
  return null;
}
function perUnit(p, x){ return { p: p.toFixed(2), u: x.u === "cap" ? "capsule" : "tablet" }; }
function fill(t, o){ return String(t).replace(/\{(\w)\}/g, function(_, k){ return o[k] != null ? o[k] : ""; }); }
function ownLines(m, x){
  var C = ownCol(m, x); if (!C) return "";
  var mine = x[C.p], lower = COLS.filter(function(D){ return D.p !== C.p && typeof x[D.p] === "number" && x[D.p] < mine; })
    .sort(function(a, b){ return x[a.p] - x[b.p]; }).slice(0, 2);
  var u = perUnit(mine, x), h = '<p>' + esc(fill(r("yourStrip"), {c:C.c, p:u.p, u:u.u})) + '</p>';
  lower.forEach(function(D){ var v = perUnit(x[D.p], x); h += '<p>' + esc(fill(r("lowerAt"), {c:D.c, p:v.p, u:v.u})) + '</p>'; });
  return h + (lower.length ? "" : '<p>' + esc(r("lowestAt")) + '</p>');
}
function lowLines(x){
  var L = COLS.filter(function(D){ return typeof x[D.p] === "number"; }).sort(function(a, b){ return x[a.p] - x[b.p]; }).slice(0, 3);
  if (!L.length) return "";
  return '<p>' + esc(r("lowestList")) + '</p>' + L.map(function(D){ var v = perUnit(x[D.p], x); return '<p>' + esc(fill(r("priceAt"), {c:D.c, p:v.p, u:v.u})) + '</p>'; }).join("");
}
function brandLine(x){
  if (!x.b || typeof x.bp !== "number") return "";
  var v = perUnit(x.bp, x); return '<p class="src">' + esc(fill(r("brandEq"), {b:x.b, p:v.p, u:v.u})) + '</p>';
}
function stripSay(m){ var x = stripPick(m); return x ? r("inBapu") + " " + shownName(m, x) + "." : r("stripNone"); }
function medName(x){ return x.b || x.s; }   /* same as the page's own nameOf, which sits inside its closed block */
function showMed(x){ openReport(false); $("tab-med").click(); pickMed(x); $("q").scrollIntoView({block:"center"}); }

/* "Find lower price" uses BAPU's existing medicine search, exactly as if the person typed the name. */
function findPrice(name){
  openReport(false); $("tab-med").click();
  var q = $("q"); q.value = name.trim(); q.dispatchEvent(new Event("input", {bubbles:true})); q.scrollIntoView({block:"center"});
}

/* A made-up blood report, only for #demo. Not a real person. */
function sample(){
  var kn = lang() === "kn";
  return { demo:true, readable:true, kind:"blood", urgent:"doctor_today",
    what_en:"Blood test report: sugar, kidney and blood count", what_local: kn ? "Blood test report: sugar, kidney ಮತ್ತು blood count" : "",
    summary_en:"Fasting sugar and HbA1c are higher than normal. Haemoglobin is a little low. Kidney values are normal.",
    summary_local: kn ? "Fasting sugar ಮತ್ತು HbA1c normal ಗಿಂತ ಜಾಸ್ತಿ ಇದೆ. Haemoglobin ಸ್ವಲ್ಪ ಕಡಿಮೆ ಇದೆ. Kidney values ಸರಿ ಇದೆ." : "",
    items:[
      {name:"Fasting blood sugar", value:"168 mg/dL", range:"70-100", flag:"doctor_today", sure:true, en:"Sugar on an empty stomach is high.", local: kn ? "ಖಾಲಿ ಹೊಟ್ಟೆ sugar ಜಾಸ್ತಿ ಇದೆ." : ""},
      {name:"HbA1c", value:"8.4 %", range:"below 5.7", flag:"doctor_today", sure:true, en:"Average sugar of the last 3 months is high.", local: kn ? "ಕಳೆದ 3 ತಿಂಗಳ average sugar ಜಾಸ್ತಿ ಇದೆ." : ""},
      {name:"Haemoglobin", value:"11.2 g/dL", range:"12-15", flag:"watch", sure:true, en:"Blood is a little low.", local: kn ? "Blood ಸ್ವಲ್ಪ ಕಡಿಮೆ ಇದೆ." : ""},
      {name:"Creatinine", value:"0.9 mg/dL", range:"0.6-1.1", flag:"ok", sure:true, en:"Kidney value is normal.", local: kn ? "Kidney value ಸರಿ ಇದೆ." : ""}
    ], medicines:[], imaging_terms:[], cannot_en:"", cannot_local:"" };
}

paint();
})();
