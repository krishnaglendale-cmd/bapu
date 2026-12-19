/* BAPU recorded voice (Sarvam AI, Kavitha). 19 Dec 2026, TEST.
   Fixed sentences (screen help, how to use, oxygen advice, the chemist line) are recorded once per language and
   kept as small sound files. Playing them costs nothing and uses none of the 200 Sarvam plays a day.
   A sentence is found by a fingerprint of its exact words: if a sentence's wording ever changes, its old recording
   is simply not used (the phone's voice reads it) until it is recorded again. Nothing is sent anywhere to play a clip. */
var BAPUClips = (function(){
  var BASE = "https://cfrvjmbeqebqtfnchvqg.supabase.co/storage/v1/object/public/bapu-voice/v1/";
  var M = window.BAPU_CLIPS || {};          /* filled by voice-clips-list.js: { kn: "fingerprint fingerprint ...", ... } */
  var sets = {};
  /* The recordings are small Ogg Opus files (about 40% of the size of mp3). A phone that cannot play them
     simply uses its own voice instead, exactly as before. */
  var CAN = (function(){ try { var a = document.createElement("audio"); return !!(a.canPlayType && a.canPlayType('audio/ogg; codecs="opus"')); } catch(e){ return false; } })();
  function set(l){ if (!sets[l]) { sets[l] = {}; String(M[l] || "").split(" ").forEach(function(h){ if (h) sets[l][h] = 1; }); } return sets[l]; }
  /* Emoji and symbols are dropped before speaking; spaces are tidied. */
  function clean(t){ return String(t).replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u200D\u2753]/gu, " ").replace(/\s+/g, " ").trim(); }
  /* Sentences, split the same way the phone voice splits them. */
  function sentences(t){ return clean(t).split(/(?<=[.?!\u0964])\s+/).map(function(s){ return s.trim(); }).filter(Boolean); }
  function fnv(s, h){ for (var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  function key(s){ return fnv(s, 2166136261) + fnv(s, 84696351); }
  return {
    clean: clean, sentences: sentences, key: key,
    has: function(l, s){ return CAN && !!set(l)[key(s)]; },
    url: function(l, s){ return BASE + l + "/" + key(s) + ".ogg"; }
  };
})();
