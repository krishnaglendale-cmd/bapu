# BAPU voice test (19 Dec 2026) — TEST ONLY, not the live BAPU

What it adds to a copy of the live page:
- BAPU's own screens (voice mode, screen help, oxygen questions and advice, the chemist line, How to use) speak in
  Sarvam AI's Kavitha voice, in all 7 languages, from recordings made once (`voice-sentences.json` lists every sentence).
  Playing a recording uses none of the 200 Sarvam plays a day and sends nothing anywhere.
- "How to use" gets a Read aloud button.
- Sentences that change (a price, your oxygen number) stay with the phone's own voice, unless the switch on the red
  test banner is ticked; then Kavitha reads them live (sends those words to Sarvam; counts in the 200/20 limits).
- The report and strip scanner are unchanged: they already speak in Kavitha's voice.

Recordings: Supabase project cfrvjmbeqebqtfnchvqg, public storage bucket `bapu-voice`, folder `v1/<lang>/<fingerprint>.ogg`.
A sentence is found by a fingerprint of its exact words, so editing a translation never plays an old recording.
`voice-clips-list.js` says which sentences have a recording.
