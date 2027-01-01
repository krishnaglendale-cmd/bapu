/* BAPU evidence with Krish-only login (25 Dec 2026, Krish's ask). LIVE on his go-ahead; whole-report mode added 25 Dec (consent v2). 27 Dec (Krish): box named "Advanced medical reports"; consent still names EvidenceMD, the company that receives the text.
   - Everyone else sees nothing. The login box shows only when the page address has ?emd=1, or on a phone already signed in.
   - Sign-in: a 6-digit code sent to the one allowed email (the server refuses any other address and sends nothing).
   - Ends by itself on 4 Jan 2027 (server date; the page also hides the box after that).
   - Before anything goes to EvidenceMD, the consent box must be ticked for that reading (DPDP).
   - Short mode: only out-of-range test names, values and ranges. Whole-report mode: the report text with personal details removed, shown to Krish to check and edit before sending. */
(function(){
  var URL_EV = window.BAPU_EVIDENCE_URL !== undefined ? window.BAPU_EVIDENCE_URL : "https://cfrvjmbeqebqtfnchvqg.supabase.co/functions/v1/bapu-evidence";
  var END = Date.parse("2027-01-04T18:30:00Z"), KEY = "bapu_emd_session";
  var T = {
    en:{welcome:"Welcome. You can get one free Advanced medical report on this phone.", used:"You have used the one free Advanced medical report on this phone.", help:"How to use: tap the 📖 guide button at the top of BAPU.", prep:"📝 Prepare the whole report (personal details removed)", preparing:"Removing personal details… about 20 seconds.",
      check:"Check this text before sending. Remove anything that still shows who the person is. Age and gender stay.",
      consent2:"I agree: BAPU will send the text of this report, with the history, findings and all test values, to EvidenceMD, a company in the USA, to look up medical research. Before sending, BAPU removes the name, phone number, address, ID numbers, hospital or lab name, doctor names and dates. Only age and gender are kept, because they matter clinically. EvidenceMD says it does not keep this information. The answer is research information for a doctor to weigh, not a diagnosis. Saying no is fine: BAPU's reading stays the same.",
      send2:"📚 Send for the Advanced medical report", wait2:"The Advanced medical report is being made… up to a minute.",
      title:"📚 Advanced medical reports", btn:"📚 Show what research says about these results",
      consent:"I agree: BAPU will send only the test names, values and normal ranges that are outside the range to EvidenceMD, a company in the USA, to look up medical research. No name, photo, phone number, age or hospital name is sent. EvidenceMD says it does not keep this information. The answer is research information for a doctor to weigh, not a diagnosis. Saying no is fine: BAPU's reading stays the same.",
      tick:"Please tick the box above first.", wait:"Looking up research… about 15 seconds.", src:"Sources (in English):",
      fail:"Research could not be fetched just now. Please try again in a little while.", nocredit:"Advanced medical reports are not available just now.", slow:"This took too long. Please try again.", busy:"Too many requests just now. Please try again in a minute.",
      signin:"Please sign in again.", ended:"This test has ended.",
      login:"Advanced medical reports sign-in (test, until 4 Jan 2027)", email:"Email", send:"Send sign-in email", code:"Code from the email (only if it shows one)", go:"Sign in", out:"Sign out",
      sent:"Email sent. Open it on this phone and tap the link in it: BAPU opens again, signed in. (Check the spam folder too.)", notallowed:"This email is not the one allowed for this test. Check the spelling.", mailfail:"The code email could not be sent.", waitcode:"Too many codes asked. Wait a few minutes.", badcode:"That code did not work. Check it and try again.", on:"Signed in. The research button shows under blood and X-ray readings with something out of range."},
    kn:{welcome:"ಸ್ವಾಗತ. ಈ ಫೋನ್‌ನಲ್ಲಿ ಒಂದು Advanced medical report ಉಚಿತವಾಗಿ ಸಿಗುತ್ತೆ.", used:"ಈ ಫೋನ್‌ನ ಒಂದು ಉಚಿತ Advanced medical report ಈಗಾಗಲೇ ಉಪಯೋಗಿಸಿದ್ದೀರಿ.", help:"ಹೇಗೆ ಉಪಯೋಗಿಸೋದು: BAPU ಮೇಲೆ ಇರೋ 📖 ಗೈಡ್ ಬಟನ್ ಒತ್ತಿ.", prep:"📝 ಪೂರ್ತಿ ರಿಪೋರ್ಟ್ ರೆಡಿ ಮಾಡಿ (ವೈಯಕ್ತಿಕ ವಿವರ ತೆಗೆದು)", preparing:"ವೈಯಕ್ತಿಕ ವಿವರ ತೆಗೀತಾ ಇದ್ದೀವಿ… ಸುಮಾರು 20 ಸೆಕೆಂಡ್.",
      check:"ಕಳುಹಿಸೋ ಮುಂಚೆ ಈ text ನೋಡಿ. ಯಾರದು ಅಂತ ಗೊತ್ತಾಗೋ ಏನಾದ್ರೂ ಇದ್ರೆ ತೆಗೆಯಿರಿ. ವಯಸ್ಸು ಮತ್ತು gender ಇರುತ್ತೆ.",
      consent2:"ನಾನು ಒಪ್ಪುತ್ತೇನೆ: ಈ ರಿಪೋರ್ಟ್‌ನ text, history, findings ಮತ್ತು ಎಲ್ಲಾ test values ಜೊತೆ, BAPU ಮೆಡಿಕಲ್ ರಿಸರ್ಚ್ ನೋಡೋಕೆ EvidenceMD ಗೆ (ಅಮೆರಿಕದ ಕಂಪನಿ) ಕಳುಹಿಸುತ್ತೆ. ಕಳುಹಿಸೋ ಮುಂಚೆ BAPU ಹೆಸರು, ಫೋನ್ ನಂಬರ್, ವಿಳಾಸ, ID ನಂಬರ್, ಆಸ್ಪತ್ರೆ ಅಥವಾ lab ಹೆಸರು, ಡಾಕ್ಟರ್ ಹೆಸರು ಮತ್ತು date ತೆಗೆಯುತ್ತೆ. ಕ್ಲಿನಿಕಲ್ ಆಗಿ ಮುಖ್ಯ ಆಗಿರೋದ್ರಿಂದ ವಯಸ್ಸು ಮತ್ತು gender ಮಾತ್ರ ಇರುತ್ತೆ. EvidenceMD ಈ ಮಾಹಿತಿ ಇಟ್ಕೊಳ್ಳಲ್ಲ ಅಂತ ಹೇಳುತ್ತೆ. ಬರೋ ಉತ್ತರ ಡಾಕ್ಟರ್ ನೋಡೋಕೆ ರಿಸರ್ಚ್ ಮಾಹಿತಿ, diagnosis ಅಲ್ಲ. ಬೇಡ ಅಂದ್ರೂ ಪರವಾಗಿಲ್ಲ, BAPU reading ಹಾಗೇ ಇರುತ್ತೆ.",
      send2:"📚 Advanced medical report ಗೆ ಕಳುಹಿಸಿ", wait2:"Advanced medical report ರೆಡಿ ಆಗ್ತಾ ಇದೆ… ಒಂದು ನಿಮಿಷದವರೆಗೆ.",
      title:"📚 Advanced medical reports", btn:"📚 ಈ results ಬಗ್ಗೆ ರಿಸರ್ಚ್ ಏನು ಹೇಳುತ್ತೆ ನೋಡಿ",
      consent:"ನಾನು ಒಪ್ಪುತ್ತೇನೆ: range ಹೊರಗೆ ಇರೋ test ಹೆಸರು, values ಮತ್ತು normal range ಮಾತ್ರ BAPU, ಮೆಡಿಕಲ್ ರಿಸರ್ಚ್ ನೋಡೋಕೆ EvidenceMD ಗೆ (ಅಮೆರಿಕದ ಕಂಪನಿ) ಕಳುಹಿಸುತ್ತೆ. ಹೆಸರು, ಫೋಟೋ, ಫೋನ್ ನಂಬರ್, ವಯಸ್ಸು, ಆಸ್ಪತ್ರೆ ಹೆಸರು ಕಳುಹಿಸಲ್ಲ. EvidenceMD ಈ ಮಾಹಿತಿ ಇಟ್ಕೊಳ್ಳಲ್ಲ ಅಂತ ಹೇಳುತ್ತೆ. ಬರೋ ಉತ್ತರ ಡಾಕ್ಟರ್ ನೋಡೋಕೆ ರಿಸರ್ಚ್ ಮಾಹಿತಿ, diagnosis ಅಲ್ಲ. ಬೇಡ ಅಂದ್ರೂ ಪರವಾಗಿಲ್ಲ, BAPU reading ಹಾಗೇ ಇರುತ್ತೆ.",
      tick:"ಮೊದಲು ಮೇಲಿನ box ಟಿಕ್ ಮಾಡಿ.", wait:"ರಿಸರ್ಚ್ ನೋಡ್ತಾ ಇದ್ದೀವಿ… ಸುಮಾರು 15 ಸೆಕೆಂಡ್.", src:"ಆಧಾರ (English ನಲ್ಲಿ):",
      fail:"ಈಗ ರಿಸರ್ಚ್ ತರೋಕೆ ಆಗಲಿಲ್ಲ. ಸ್ವಲ್ಪ ಹೊತ್ತು ಬಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", nocredit:"Advanced medical reports ಈಗ ಸಿಗ್ತಾ ಇಲ್ಲ.", slow:"ತುಂಬಾ ಹೊತ್ತು ಆಯ್ತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.", busy:"ಈಗ ತುಂಬಾ requests ಇದೆ. ಒಂದು ನಿಮಿಷ ಬಿಟ್ಟು ಪ್ರಯತ್ನಿಸಿ.",
      signin:"ಮತ್ತೆ sign in ಮಾಡಿ.", ended:"ಈ test ಮುಗಿದಿದೆ."},
    ta:{welcome:"வரவேற்கிறோம். இந்த phone-இல் ஒரு Advanced medical report இலவசமாக கிடைக்கும்.", used:"இந்த phone-இன் ஒரு இலவச Advanced medical report-ஐ ஏற்கனவே பயன்படுத்திவிட்டீர்கள்.", help:"எப்படி பயன்படுத்துவது: BAPU மேலே உள்ள 📖 guide button-ஐ அழுத்துங்கள்."},
    te:{welcome:"స్వాగతం. ఈ phone లో ఒక Advanced medical report ఉచితంగా వస్తుంది.", used:"ఈ phone లోని ఒక ఉచిత Advanced medical report ను ఇప్పటికే వాడేశారు.", help:"ఎలా వాడాలి: BAPU పైన ఉన్న 📖 guide button నొక్కండి."},
    ml:{welcome:"സ്വാഗതം. ഈ phone-ൽ ഒരു Advanced medical report സൗജന്യമായി കിട്ടും.", used:"ഈ phone-ലെ ഒരു സൗജന്യ Advanced medical report ഇതിനകം ഉപയോഗിച്ചു.", help:"എങ്ങനെ ഉപയോഗിക്കാം: BAPU-യുടെ മുകളിലുള്ള 📖 guide button അമർത്തൂ."},
    mr:{welcome:"स्वागत आहे. या फोनवर एक Advanced medical report मोफत मिळेल.", used:"या फोनवरचा एक मोफत Advanced medical report तुम्ही आधीच वापरला आहे.", help:"कसे वापरायचे: BAPU मध्ये वर असलेले 📖 guide बटण दाबा."},
    hi:{welcome:"स्वागत है। इस फोन पर एक Advanced medical report मुफ़्त मिलेगी।", used:"इस फोन की एक मुफ़्त Advanced medical report आप ले चुके हैं।", help:"कैसे इस्तेमाल करें: BAPU में ऊपर 📖 वाला guide बटन दबाएँ।", prep:"📝 पूरी रिपोर्ट तैयार करें (निजी जानकारी हटाकर)", preparing:"निजी जानकारी हटा रहे हैं… लगभग 20 सेकंड।",
      check:"भेजने से पहले यह text देख लें। जिससे पता चले कि यह किसकी रिपोर्ट है, ऐसा कुछ बचा हो तो हटा दें। उम्र और gender रहेंगे।",
      consent2:"मैं सहमत हूँ: इस रिपोर्ट का text, history, findings और सभी test values के साथ, BAPU मेडिकल रिसर्च देखने के लिए EvidenceMD (अमेरिका की कंपनी) को भेजेगा। भेजने से पहले BAPU नाम, फोन नंबर, पता, ID नंबर, अस्पताल या lab का नाम, डॉक्टर के नाम और तारीखें हटा देता है। सिर्फ़ उम्र और gender रखे जाते हैं, क्योंकि क्लिनिकल रूप से ये ज़रूरी हैं। EvidenceMD कहता है कि वह यह जानकारी नहीं रखता। जवाब डॉक्टर के देखने के लिए रिसर्च की जानकारी है, diagnosis नहीं। मना करना भी ठीक है, BAPU की reading वैसी ही रहेगी।",
      send2:"📚 Advanced medical report के लिए भेजें", wait2:"Advanced medical report बन रही है… एक मिनट तक।",
      title:"📚 Advanced medical reports", btn:"📚 इन results के बारे में रिसर्च क्या कहती है, देखें",
      consent:"मैं सहमत हूँ: range से बाहर वाले test के नाम, values और normal range ही BAPU, मेडिकल रिसर्च देखने के लिए EvidenceMD (अमेरिका की कंपनी) को भेजेगा। नाम, फोटो, फोन नंबर, उम्र या अस्पताल का नाम नहीं भेजा जाता। EvidenceMD कहता है कि वह यह जानकारी नहीं रखता। जवाब डॉक्टर के देखने के लिए रिसर्च की जानकारी है, diagnosis नहीं। मना करना भी ठीक है, BAPU की reading वैसी ही रहेगी।",
      tick:"पहले ऊपर वाला box टिक करें।", wait:"रिसर्च देख रहे हैं… लगभग 15 सेकंड।", src:"स्रोत (English में):",
      fail:"अभी रिसर्च नहीं मिल पाई। थोड़ी देर बाद फिर से कोशिश करें।", nocredit:"Advanced medical reports अभी उपलब्ध नहीं हैं।", slow:"बहुत देर हो गई। फिर से कोशिश करें।", busy:"अभी बहुत requests हैं। एक मिनट बाद कोशिश करें।",
      signin:"फिर से sign in करें।", ended:"यह test खत्म हो गया है।"}
  };
  function t(l, k){ return (T[l] || T.en)[k] || T.en[k]; }
  function lg(){ return (window.BAPU_LANG && window.BAPU_LANG()) || (localStorage.getItem("bapu_lang") || "en"); }
  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function getS(){ try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch(e){ return null; } }
  function setS(s){ if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); }
  function post(body, token){
    var h = { "Content-Type": "application/json" }; if (token) h.Authorization = "Bearer " + token;
    return fetch(URL_EV, { method: "POST", headers: h, body: JSON.stringify(body) }).then(function(r){ return r.json(); });
  }
  /* a fresh sign-in token; refreshes when it is about to run out */
  function dev(){ try { return localStorage.getItem("bapu-reader-id") || ""; } catch(e){ return ""; } }
  var USED = "bapu_amr_used";   /* 27 Dec: one free use per phone (the server counts too) */
  function tester(){ try { return localStorage.getItem("bapu-tester") || ""; } catch(e){ return ""; } }   /* 1 Jan 2027: tester phone, the server checks the code */
  function usedHere(){ try { return !getS() && !tester() && localStorage.getItem(USED) === "1"; } catch(e){ return false; } }
  function markUsed(){ try { if (!getS()) localStorage.setItem(USED, "1"); } catch(e){} }
  function token(){
    var s = getS(); if (!s) return Promise.resolve(null);
    if (s.expires_at && s.expires_at * 1000 > Date.now() + 60000) return Promise.resolve(s.access_token);
    return post({ action: "refresh", refresh_token: s.refresh_token }).then(function(j){
      if (j.code === "ok"){ setS(j.session); return j.session.access_token; } setS(null); return null;
    }).catch(function(){ return null; });
  }
  var open = Date.now() < END;
  var OUT = ["watch", "doctor_today", "hospital_today"], cache = {};
  function worthFull(o, ph){ return !!(o && o.readable && (o.kind === "blood" || o.kind === "xray") && ph && ph.length); }
  function worth(o){
    if (!o || !o.readable) return false;
    var off = (o.items || []).some(function(i){ return OUT.indexOf(i.flag) >= 0; });
    return (o.kind === "blood" && off) || (o.kind === "xray" && (off || (o.imaging_terms || []).length > 0));
  }
  function keyOf(o){ return JSON.stringify([o.kind, (o.items || []).map(function(i){ return [i.name, i.value, i.flag]; }), o.imaging_terms]); }
  function paintBox(box, o, l){
    var st = cache[keyOf(o)] || {};
    var disc = (window.BAPU_RT && (window.BAPU_RT[l] || window.BAPU_RT.en).disc) || "AI can make mistakes.";
    var h = '<p class="qhead">' + esc(st.ans ? "📚 AI based second opinion report, backed by medical research" : t(l, "title")) + '</p>';   /* 27 Dec (Krish): answer heading in his words, English in every language */
    if (!st.ans && usedHere()){ box.innerHTML = h + '<p>' + esc(t(l, "used")) + '</p><p class="note">' + esc(t(l, "help")) + '</p>'; return; }
    if (!st.ans && !getS()) h += '<p class="note">' + esc(t(l, "welcome")) + ' ' + esc(t(l, "help")) + '</p>';
    if (st.full && !st.ans){
      if (!st.text){
        h += '<button type="button" class="go" data-prep="1"' + (st.busy ? " disabled" : "") + '>' + esc(t(l, "prep")) + '</button>';
        if (st.busy) h += '<p class="action">' + esc(t(l, "preparing")) + '</p>';
      } else {
        h += '<p class="note">' + esc(t(l, "check")) + '</p><textarea data-evtext rows="12" style="width:100%;font:inherit;font-size:14px">' + esc(st.text) + '</textarea>' +
          '<label class="consent" style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" data-evok style="width:28px;height:28px;flex:none;margin-top:2px"' + (st.ok ? " checked" : "") + '><span>' + esc(t(l, "consent2")) + '</span></label>' +
          '<button type="button" class="go" data-ev="1"' + (st.busy ? " disabled" : "") + '>' + esc(t(l, "send2")) + '</button>';
        if (st.busy) h += '<p class="action">' + esc(t(l, "wait2")) + '</p>';
      }
      if (st.err) h += '<p class="action">' + esc(t(l, st.err)) + '</p>';
      box.innerHTML = h;
      var pb = box.querySelector("[data-prep]"); if (pb) pb.onclick = function(){ prep(box, o, l); };
      var ta = box.querySelector("[data-evtext]"); if (ta) ta.oninput = function(){ st.text = ta.value; };
      var c2 = box.querySelector("[data-evok]"); if (c2) c2.onchange = function(){ st.ok = c2.checked; };
      var b2 = box.querySelector("[data-ev]"); if (b2) b2.onclick = function(){ ask(box, o, l); };
      return;
    }
    if (st.ans){
      h += '<div style="white-space:pre-wrap">' + esc(st.ans.text) + '</div>';
      if (st.ans.sources && st.ans.sources.length) h += '<p class="src">' + esc(t(l, "src")) + '</p><ol style="padding-left:1.2em">' +
        st.ans.sources.map(function(s){ return /^https:\/\//.test(s.url) ? '<li value="' + esc(s.n) + '"><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.url.replace(/^https:\/\//, "").slice(0, 60)) + '</a></li>' : ""; }).join("") + '</ol>';
      h += '<p class="src">' + esc(disc) + '</p>';
    } else {
      h += '<label class="consent" style="display:flex;gap:10px;align-items:flex-start"><input type="checkbox" data-evok style="width:28px;height:28px;flex:none;margin-top:2px"' + (st.ok ? " checked" : "") + '><span>' + esc(t(l, "consent")) + '</span></label>' +
        '<button type="button" class="go" data-ev="1"' + (st.busy ? " disabled" : "") + '>' + esc(t(l, "btn")) + '</button>';
      if (st.busy) h += '<p class="action">' + esc(t(l, "wait")) + '</p>';
      if (st.err) h += '<p class="action">' + esc(t(l, st.err)) + '</p>';
    }
    box.innerHTML = h;
    var c = box.querySelector("[data-evok]"); if (c) c.onchange = function(){ st.ok = c.checked; cache[keyOf(o)] = st; };
    var b = box.querySelector("[data-ev]");
    if (b) b.onclick = function(){ ask(box, o, l); };
  }
  function prep(box, o, l){
    var st = cache[keyOf(o)]; if (st.busy) return;
    st.busy = true; st.err = null; paintBox(box, o, l);
    token().then(function(tk){
      return post({ action: "prepare", kind: o.kind, images: st.photos, device: dev(), tester: tester() || undefined }, tk).then(function(j){
        st.busy = false; if (j.code === "ok" && j.text) st.text = j.text; else { if (j.code === "signin") setS(null); if (j.code === "used") markUsed(); st.err = { slow: "slow", busy: "busy", signin: "signin", ended: "ended", used: "used" }[j.code] || "fail"; } });
    }).catch(function(){ st.busy = false; st.err = "fail"; })
      .then(function(){ var b2 = document.getElementById("rEvidence"); if (b2) paintBox(b2, o, l); });
  }
  function ask(box, o, l){
    var k = keyOf(o), st = cache[k] = cache[k] || {};
    if (st.busy || st.ans) return;
    var c = box.querySelector("[data-evok]");
    if (!c || !c.checked){ st.err = "tick"; return paintBox(box, o, l); }   /* nothing is sent without the tick */
    st.busy = true; st.err = null; st.ok = true; paintBox(box, o, l);
    var body = st.full ? { consent: "emd-dpdp-v2", lang: l, report_text: String(st.text || ""), result: { kind: o.kind } } : { consent: "emd-dpdp-v1", lang: l, result: { kind: o.kind, items: (o.items || []).filter(function(i){ return OUT.indexOf(i.flag) >= 0; }).map(function(i){ return { name: i.name, value: i.value, range: i.range, flag: i.flag }; }), imaging_terms: o.imaging_terms || [] } };
    token().then(function(tk){
      body.device = dev(); if (tester()) body.tester = tester();
      return post(body, tk).then(function(j){ st.busy = false; if (j.code === "ok"){ st.ans = j; markUsed(); } else { if (j.code === "signin") setS(null); if (j.code === "used") markUsed(); st.err = { nocredit: "nocredit", slow: "slow", busy: "busy", signin: "signin", ended: "ended", used: "used" }[j.code] || "fail"; } });
    }).catch(function(){ st.busy = false; st.err = "fail"; })
      .then(function(){ var b2 = document.getElementById("rEvidence"); if (b2) paintBox(b2, o, l); });
  }
  window.BAPU_EVIDENCE = function(o, live, demo, kind, l, ph){
    var full = worthFull(o, ph);
    if (!open || live || demo || !(full || worth(o))) return;   /* 27 Dec (Krish): open to anyone, one use per phone */
    var k0 = keyOf(o); cache[k0] = cache[k0] || {}; if (full){ cache[k0].full = true; cache[k0].photos = ph; }
    var out = document.getElementById("rOut"); if (!out || document.getElementById("rEvidence")) return;
    var box = document.createElement("div"); box.id = "rEvidence"; box.className = "result plain"; box.style.marginTop = "12px";
    var card = out.querySelector(".card"); if (card && card.nextSibling) out.insertBefore(box, card.nextSibling); else out.appendChild(box);
    paintBox(box, o, l);
  };
  /* The sign-in box: only with ?emd=1 in the address, or when this phone is already signed in. English only (one user). */
  /* Coming back from the sign-in link in the email: Supabase puts the sign-in in the address after #. Keep it on this
     phone, then clean the address. The server still checks every request is from the one allowed email. */
  (function fromLink(){
    var h = location.hash || ""; if (!/access_token=/.test(h)) return;
    var q = {}; h.replace(/^#/, "").split("&").forEach(function(kv){ var i = kv.indexOf("="); if (i > 0) q[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1)); });
    if (q.access_token && q.refresh_token) setS({ access_token: q.access_token, refresh_token: q.refresh_token, expires_at: +q.expires_at || (Date.now() / 1000 + 3000) });
    try { history.replaceState(null, "", location.pathname + location.search); } catch(e){}
  })();
  function loginBox(){
    if (!open || !(/[?&]emd=1\b/.test(location.search) || getS())) return;
    var p = document.createElement("div"); p.id = "emdLogin"; p.className = "card"; p.style.cssText = "max-width:520px;margin:24px auto;padding:12px";
    document.body.appendChild(p);
    function paint(msg){
      var s = getS(), h = '<p class="qhead">' + esc(T.en.login) + '</p>';
      if (s) h += '<p>' + esc(T.en.on) + '</p><button type="button" id="emdOut">' + esc(T.en.out) + '</button>';
      else h += '<label>' + esc(T.en.email) + ' <input id="emdEmail" type="email" autocomplete="email" style="width:100%"></label>' +
        '<button type="button" class="go" id="emdSend">' + esc(T.en.send) + '</button>';
      /* 25 Dec: one button only. The sign-in is the link in the email (Supabase's free email can't show a number). */
      if (msg) h += '<p class="action">' + esc(msg) + '</p>';
      p.innerHTML = h;
      if (s) return void (document.getElementById("emdOut").onclick = function(){ setS(null); paint(); });
      var em = function(){ return document.getElementById("emdEmail").value.trim(); };
      document.getElementById("emdSend").onclick = function(){
        var e = em(); post({ action: "code", email: e, back: location.origin + location.pathname + "?emd=1" }).then(function(j){ paint(T.en[j.code === "sent" ? "sent" : j.code === "notallowed" ? "notallowed" : j.code === "wait" ? "waitcode" : j.code === "ended" ? "ended" : "mailfail"]); document.getElementById("emdEmail").value = e; })
          .catch(function(){ paint(T.en.mailfail); });
      };
      if (document.getElementById("emdGo")) document.getElementById("emdGo").onclick = function(){
        var e = em(), c = document.getElementById("emdCode").value;
        post({ action: "verify", email: e, token: c }).then(function(j){ if (j.code === "ok"){ setS(j.session); paint(); } else { paint(T.en[j.code === "notallowed" ? "notallowed" : "badcode"]); document.getElementById("emdEmail").value = e; } })
          .catch(function(){ paint(T.en.badcode); });
      };
    }
    paint();
  }
  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", loginBox); else loginBox();
})();
