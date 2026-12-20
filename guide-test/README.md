# BAPU full guide (20 Dec 2026) — TEST ONLY, not the live BAPU

A copy of the live page with a new "📖 Full guide" button (next to How to use, and inside the How to use panel).
The guide opens with a welcome (what BAPU is), then explains every screen: language, voice, Medicine,
Read report, Check strip, Oxygen check, and use without internet. 7 languages, text in `guide-text.js`.

Each section has a Read aloud button and there is one for the whole guide. Every sentence is recorded once in
Kavitha's voice (Sarvam AI, same storage as the live recordings), so playing it uses none of the 200 daily plays.
`guide-sentences.json` lists every spoken sentence and its fingerprint; `guide-new.json` the ones recorded for this guide.
`voice-clips-list.js` here = the live list plus the guide's recordings.

Nothing here changes the live page. Going live (only on Krish's yes) = the same additions in the root index.html,
guide-text.js and the larger voice-clips-list.js at the root, sw.js version bump with guide-text.js in FILES.
