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
var FREE = 3;
var RT = window.BAPU_RT, $ = function(id){ return document.getElementById(id); };
if (!RT || !$("tab-scan")) return;
var demo = window.BAPU_READER_DEMO === true || /(^|[#&?])demo\b/.test(location.hash + location.search);
var lang = function(){ var l = document.documentElement.lang; return RT[l] ? l : "en"; };
var r = function(k){ return RT[lang()][k] || RT.en[k] || ""; };
var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
var kind = "", photos = [], busy = false, last = null, lastMsg = "";

/* ---- the tab and the screen ---- */
var css = document.createElement("style");
css.textContent = "nav{grid-template-columns:repeat(4,minmax(0,1fr))}" +
  ".rk{display:grid;gap:8px;margin:8px 0 4px}.rk button{min-height:56px;border-radius:12px;border:2px solid var(--line);background:var(--panel);color:var(--ink);font:inherit;font-weight:700;font-size:1.05rem;cursor:pointer;text-align:left;padding:0 14px}" +
  ".rk button[aria-pressed=true]{border-color:var(--green);background:var(--okbg)}" +
  ".rthumbs{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}.rthumbs figure{margin:0;width:96px}.rthumbs img{width:96px;height:96px;object-fit:cover;border-radius:10px;border:2px solid var(--line);display:block}" +
  ".rthumbs button{width:100%;min-height:40px;margin-top:4px;border-radius:8px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;font-size:.9rem;cursor:pointer}" +
  ".rconsent{display:flex;gap:12px;align-items:flex-start;margin:14px 0 0;padding:12px;border:2px solid var(--line);border-radius:12px;background:var(--panel);font-size:.98rem}.rconsent input{width:28px;height:28px;flex:none;margin-top:2px}" +
  ".ritem{border-top:1px solid var(--line);padding:10px 0}.ritem:first-child{border-top:0}.ritem .nm{font-weight:800}.ritem .vv{font-variant-numeric:tabular-nums;font-weight:700}" +
  ".rflag{display:inline-block;font-size:.8rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-left:6px;vertical-align:middle}.rflag.ok{background:var(--okbg)}.rflag.watch{background:var(--amberbg)}.rflag.doctor_today,.rflag.hospital_today{background:var(--redbg)}.rflag.info{background:var(--bg);border:2px solid var(--soft)}.rkeep{margin:6px 0 0;font-weight:700}" +
  ".runsure{font-size:.92rem;color:var(--soft);margin:4px 0 0}.rfind{min-height:44px;margin-top:6px;padding:0 14px;border-radius:22px;border:2px solid var(--green);background:var(--bg);color:var(--green);font:inherit;font-weight:700;cursor:pointer}" +
  ".rnext{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:var(--amberbg);color:var(--ink);font-weight:800;font-size:1.05rem}" +
  ".rpulse{outline:4px solid var(--green);outline-offset:3px;animation:rpulse 1.2s ease-in-out 3}@keyframes rpulse{50%{outline-color:transparent}}@media (prefers-reduced-motion:reduce){.rpulse{animation:none}}" +
  ".rdisc{font-weight:800;text-align:center;margin:14px 0 4px}.rlinks a{display:block;padding:6px 0;color:var(--green);font-weight:700}";
document.head.appendChild(css);

var tab = document.createElement("button");
tab.setAttribute("role", "tab"); tab.id = "tab-report"; tab.setAttribute("aria-selected", "false");
tab.innerHTML = '<span class="ic" aria-hidden="true">📄</span><span id="rTabTxt"></span>';
$("tab-scan").parentNode.appendChild(tab);

var pane = document.createElement("section");
pane.id = "pane-report"; pane.hidden = true;
pane.innerHTML =
  '<p class="note" id="rIntro"></p><p class="note" id="rTip"></p>' +
  '<p class="qhead" id="rKind"></p><div class="rk" id="rKinds">' +
  '<button type="button" data-k="rx" aria-pressed="false"></button><button type="button" data-k="blood" aria-pressed="false"></button><button type="button" data-k="xray" aria-pressed="false"></button></div>' +
  '<button type="button" class="go" id="rAdd"></button><input type="file" id="rFile" accept="image/*" capture="environment" hidden>' +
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
["med","o2","scan"].forEach(function(k){ $("tab-" + k).addEventListener("click", function(){ openReport(false); }); });

/* ---- text in the chosen language; re-drawn when the language buttons change it ---- */
function paint(){
  $("rTabTxt").textContent = r("tab"); $("rIntro").textContent = r("intro"); $("rTip").textContent = r("tip");
  $("rKind").textContent = r("kind"); $("rConsent").textContent = r("consent"); $("rRead").textContent = r("read");
  $("rMax").textContent = r("max"); $("rPrivacy").textContent = r("privacy"); $("rVoicePriv").textContent = VOICE_URL ? r("voicePrivacy") + " " + r("voicePrivacyAuto") : "";  /* 18 Dec: second sentence added, first kept as it was */
  $("rAdd").textContent = photos.length ? r("more") : r("add");
  [].forEach.call($("rKinds").children, function(b){ b.textContent = r({rx:"kRx",blood:"kBlood",xray:"kXray"}[b.dataset.k]); });
  drawThumbs(); drawFree(); nextStep(false);
  if (last) draw(last); else if (lastMsg) msg(lastMsg);
}
new MutationObserver(paint).observe(document.documentElement, {attributes:true, attributeFilter:["lang"]});

/* ---- free readings: the server's count is the real one; this copy is for showing it ---- */
function freeLeft(){ try { var v = localStorage.getItem("bapu-reader-free"); return v == null ? FREE : Math.max(0, +v); } catch(e){ return FREE; } }
function setFree(n){ try { localStorage.setItem("bapu-reader-free", String(n)); } catch(e){} drawFree(); }
function drawFree(){ var n = freeLeft(); $("rFree").textContent = n > 0 ? r("free").replace("{n}", n) : r("nofree"); }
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
$("rFile").onchange = function(){ var f = this.files && this.files[0]; if (f) shrink(f).then(function(p){ photos.push(p); if (p.dark) darkOk = false; paint(); setTimeout(function(){ nextStep(true); }, 150); }, function(){ msg("photo"); }); };
function drawThumbs(){
  $("rThumbs").innerHTML = photos.map(function(p, i){ return '<figure><img alt="" src="data:image/jpeg;base64,' + p.data + '"><button type="button" data-i="' + i + '">' + esc(r("remove")) + '</button></figure>'; }).join("");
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
  if (freeLeft() <= 0) return msg("nofree");
  stopVoice(); busy = true; msg("reading2"); $("rRead").disabled = true; nextStep(false);
  /* 18 Dec 2026 (Krish's yes): Kavitha says the waiting line now and starts reading as soon as the first lines arrive. */
  RVoice.prime(); autoVoice = true; RVoice.waitLine(r("reading2"), lang());
  var ac = typeof AbortController === "function" ? new AbortController() : null, timer = setTimeout(function(){ ac && ac.abort(); }, 150000);
  fetch(READER_URL, { method:"POST", headers:{"content-type":"application/json"}, signal: ac && ac.signal,
    body: JSON.stringify({ consent:true, device:deviceId(), kind:kind, lang:lang(), images:photos, stream:true }) })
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
var FL = {ok:"fOk", watch:"fWatch", doctor_today:"fOut", hospital_today:"fHosp", info:"fInfo"}; // 17 Dec: doctor_today label is "Out of range", not "Show a doctor"
function draw(o, live){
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
        '<span class="rflag ' + esc(it.flag) + '">' + esc(r(FL[it.flag] || "fWatch")) + '</span>' +
        (it.range ? '<div class="src">' + esc(r("range")) + ' ' + esc(it.range) + '</div>' : '') +
        '<div>' + esc(it.local || it.en) + '</div>' + (it.sure ? '' : '<p class="runsure">' + esc(r("unsure")) + '</p>') + '</div>';
    }).join("") + '</div>';
  }
  if (o.medicines && o.medicines.length){
    h += '<p class="qhead">' + esc(r("meds")) + '</p>' + o.medicines.map(function(m, i){
      return '<div class="ritem"><span class="nm">' + esc(m.name) + '</span>' + (m.generic ? ' <span class="src">(' + esc(m.generic) + ')</span>' : '') +
        (m.written ? '<div><b>' + esc(r("written")) + '</b> ' + esc(m.written) + '</div>' : '') +
        '<div>' + esc(m.for_local || m.for_en) + '</div>' + (m.sure ? '' : '<p class="runsure">' + esc(rxUnsure()) + '</p>') +
        /* 18 Dec 2026 (Krish's yes): name readable but dose or days doubtful gets its own line. */
        (m.sure && m.dose_sure === false ? '<p class="runsure">' + esc(r("unsureDose") || rxUnsure()) + '</p>' : '') +
        /* 17 Dec 2026: tablets written and days written don't add up (worked out by BAPU's code, not the AI). */
        (m.mismatch ? '<p class="runsure">' + esc(r("mismatch")) + '</p>' : '') +
        /* Thyroid, anti-epileptic and warfarin-type medicines: same brand always, so no cheaper-price button (Krish's rule). */
        (m.keep_brand ? '<p class="rkeep">' + esc(r("keepBrand")) + '</p>' :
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
  if (o.kind === "rx") h += '<p class="action">' + esc(r("endRx")) + '</p>';
  h += '<p class="rdisc">' + esc(r("disc")) + '</p></div>';
  var vn = $("rVoiceNote"), vnText = vn && !vn.hidden ? vn.textContent : "";
  h += '<button type="button" class="go" id="rListen" aria-pressed="' + (talking ? 'true' : 'false') + '">' + esc(r(talking ? "listenStop" : "listen")) + '</button><p class="note voicenote" id="rVoiceNote"' + (vnText ? '' : ' hidden') + '>' + esc(vnText) + '</p>';
  if (!live) h += '<button type="button" class="go" id="rAgain">' + esc(r("again")) + '</button>';
  $("rOut").innerHTML = h;
  $("rListen").onclick = function(){ if (talking) return stopVoice(); readAloud(last, streaming); };
  if (!live) voiceFeed(o, true); // a voice already running from the line-by-line reading carries on to the end
  if (live) return;
  $("rAgain").onclick = function(){ stopVoice(); last = null; lastMsg = ""; photos = []; $("rOut").innerHTML = ""; paint(); pane.scrollIntoView(); };
  [].forEach.call($("rOut").querySelectorAll(".rfind"), function(b){
    b.onclick = function(){ var m = o.medicines[+b.dataset.m]; findPrice((m.generic || m.name).replace(/\(.*?\)/g, "")); };
  });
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
  (o.medicines || []).forEach(function(m, i){ if (!m.sure){ parts.push(["m" + i, medOrd(i) + ". " + r("unsureMed")]); return; } /* 18 Dec (Krish): say which medicine by its number, never the guessed name */ parts.push(["m" + i, m.name + ". " + (m.dose_sure === false ? (r("unsureDose") || rxUnsure()) + " " : (m.written ? r("written") + " " + m.written + ". " : "")) + L(m.for_local, m.for_en) + (m.keep_brand ? " " + r("keepBrand") : "") + (m.mismatch ? " " + r("mismatch") : "")]); });
  if (o.cannot_local || o.cannot_en) parts.push(["c", r("cannot") + " " + L(o.cannot_local, o.cannot_en)]);
  if (done){ if (o.kind === "rx") parts.push(["end", r("endRx")]); parts.push(["disc", r("disc")]); }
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
