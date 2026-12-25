/* BAPU evidence TEST (25 Dec 2026, Krish's ask). Only on this test page; the live BAPU page does not load this file.
   After a blood or X-ray report is read, and only when something is outside the normal range, a button asks EvidenceMD
   what research says. Pressing it is the person's consent: only the out-of-range test names, values and printed ranges
   (or X-ray finding words) are sent, never a name or the photo. Each press costs one EvidenceMD request (4 credits). */
(function(){
  var URL_EV = window.BAPU_EVIDENCE_URL !== undefined ? window.BAPU_EVIDENCE_URL : "https://cfrvjmbeqebqtfnchvqg.supabase.co/functions/v1/bapu-evidence-test";
  var T = {
    en:{title:"📚 What research says", btn:"📚 Show what research says about these results", note:"This sends only the test names and values that are out of range to EvidenceMD, a company in the USA. No name and no photo are sent.", wait:"Looking up research… about 15 seconds.", src:"Sources (in English):", fail:"Research could not be fetched just now. Please try again in a little while.", nocredit:"EvidenceMD credits are used up.", slow:"This took too long. Please try again.", busy:"Too many requests just now. Please try again in a minute.", testTag:"Test page"},
    kn:{title:"📚 ರಿಸರ್ಚ್ ಏನು ಹೇಳುತ್ತೆ", btn:"📚 ಈ results ಬಗ್ಗೆ ರಿಸರ್ಚ್ ಏನು ಹೇಳುತ್ತೆ ನೋಡಿ", note:"ಇದು range ಹೊರಗೆ ಇರೋ test ಹೆಸರು ಮತ್ತು values ಮಾತ್ರ EvidenceMD ಗೆ (ಅಮೆರಿಕದ ಕಂಪನಿ) ಕಳುಹಿಸುತ್ತೆ. ನಿಮ್ಮ ಹೆಸರು, ಫೋಟೋ ಕಳುಹಿಸಲ್ಲ.", wait:"ರಿಸರ್ಚ್ ನೋಡ್ತಾ ಇದ್ದೀವಿ… ಸುಮಾರು 15 ಸೆಕೆಂಡ್.", src:"ಆಧಾರ (English ನಲ್ಲಿ):", fail:"ಈಗ ರಿಸರ್ಚ್ ತರೋಕೆ ಆಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಹೊತ್ತು ಬಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", nocredit:"EvidenceMD credits ಮುಗಿದಿದೆ.", slow:"ತುಂಬಾ ಹೊತ್ತು ಆಯ್ತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", busy:"ಈಗ ತುಂಬಾ requests ಇದೆ. ಒಂದು ನಿಮಿಷ ಬಿಟ್ಟು ಪ್ರಯತ್ನಿಸಿ.", testTag:"Test page"},
    hi:{title:"📚 रिसर्च क्या कहती है", btn:"📚 इन results के बारे में रिसर्च क्या कहती है, देखें", note:"इसमें सिर्फ़ range से बाहर वाले test के नाम और values EvidenceMD (अमेरिका की कंपनी) को भेजे जाते हैं। आपका नाम और फोटो नहीं भेजे जाते।", wait:"रिसर्च देख रहे हैं… लगभग 15 सेकंड।", src:"स्रोत (English में):", fail:"अभी रिसर्च नहीं मिल पाई। थोड़ी देर बाद फिर से कोशिश करें।", nocredit:"EvidenceMD credits खत्म हो गए हैं।", slow:"बहुत देर हो गई। फिर से कोशिश करें।", busy:"अभी बहुत requests हैं। एक मिनट बाद कोशिश करें।", testTag:"Test page"}
  };
  function t(l, k){ return (T[l] || T.en)[k] || T.en[k]; }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  var OUT = ["watch", "doctor_today", "hospital_today"], cache = {};
  function worth(o){
    if (!o || !o.readable) return false;
    var off = (o.items || []).some(function(i){ return OUT.indexOf(i.flag) >= 0; });
    return (o.kind === "blood" && off) || (o.kind === "xray" && (off || (o.imaging_terms || []).length > 0));
  }
  function keyOf(o){ return JSON.stringify([o.kind, (o.items || []).map(function(i){ return [i.name, i.value, i.flag]; }), o.imaging_terms]); }
  function paintBox(box, o, l){
    var st = cache[keyOf(o)] || {};
    var disc = (window.BAPU_RT && (window.BAPU_RT[l] || window.BAPU_RT.en).disc) || "AI can make mistakes.";
    var h = '<p class="qhead">' + esc(t(l, "title")) + ' <small>(' + esc(t(l, "testTag")) + ')</small></p>';
    if (st.ans){
      h += '<div style="white-space:pre-wrap">' + esc(st.ans.text) + '</div>';
      if (st.ans.sources && st.ans.sources.length) h += '<p class="src">' + esc(t(l, "src")) + '</p><ol style="padding-left:1.2em">' +
        st.ans.sources.map(function(s){ return /^https:\/\//.test(s.url) ? '<li value="' + esc(s.n) + '"><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.url.replace(/^https:\/\//, "").slice(0, 60)) + '</a></li>' : ""; }).join("") + '</ol>';
      h += '<p class="src">' + esc(disc) + '</p>';
    } else {
      h += '<p class="note">' + esc(t(l, "note")) + '</p><button type="button" class="go" data-ev="1"' + (st.busy ? " disabled" : "") + '>' + esc(t(l, "btn")) + '</button>';
      if (st.busy) h += '<p class="action">' + esc(t(l, "wait")) + '</p>';
      if (st.err) h += '<p class="action">' + esc(t(l, st.err)) + '</p>';
    }
    box.innerHTML = h;
    var b = box.querySelector("[data-ev]");
    if (b) b.onclick = function(){ ask(box, o, l); };
  }
  function ask(box, o, l){
    var k = keyOf(o), st = cache[k] = cache[k] || {};
    if (st.busy || st.ans) return;
    st.busy = true; st.err = null; paintBox(box, o, l);
    var body = { consent: true, lang: l, result: { kind: o.kind, items: (o.items || []).filter(function(i){ return OUT.indexOf(i.flag) >= 0; }).map(function(i){ return { name: i.name, value: i.value, range: i.range, flag: i.flag }; }), imaging_terms: o.imaging_terms || [] } };
    fetch(URL_EV, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); })
      .then(function(j){ st.busy = false; if (j.code === "ok") st.ans = j; else st.err = { nocredit: "nocredit", slow: "slow", busy: "busy" }[j.code] || "fail"; })
      .catch(function(){ st.busy = false; st.err = "fail"; })
      .then(function(){ var b2 = document.getElementById("rEvidence"); if (b2) paintBox(b2, o, l); });
  }
  window.BAPU_EVIDENCE = function(o, live, demo, kind, l){
    if (live || demo || !worth(o)) return;
    var out = document.getElementById("rOut"); if (!out || document.getElementById("rEvidence")) return;
    var box = document.createElement("div"); box.id = "rEvidence"; box.className = "result plain"; box.style.marginTop = "12px";
    var res = out.querySelector(".result"); if (res && res.nextSibling) out.insertBefore(box, res.nextSibling); else out.appendChild(box);
    paintBox(box, o, l);
  };
  /* For testing only: checks that the server can see the saved EvidenceMD key. Uses no credit. */
  window.addEventListener("load", function(){
    var p = document.createElement("p"); p.style.cssText = "text-align:center;margin:24px 0";
    p.innerHTML = '<button type="button" id="evCheck" style="font:inherit">Check EvidenceMD key (uses no credit)</button> <span id="evCheckOut"></span>';
    document.body.appendChild(p);
    document.getElementById("evCheck").onclick = function(){
      var s = document.getElementById("evCheckOut"); s.textContent = "Checking…";
      fetch(URL_EV, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ check: true }) })
        .then(function(r){ return r.json(); }).then(function(j){ s.textContent = "Key: " + j.key + (j.saved ? " (saved key answer: " + j.saved + "; wrong key answer: " + j.wrong + ")" : ""); })
        .catch(function(){ s.textContent = "Check failed (no connection)."; });
    };
  });
})();
