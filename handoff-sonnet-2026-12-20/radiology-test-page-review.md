# Radiology test page: review for your decision

20 December 2026. Written by Claude (Sonnet). I read the whole page, **radiology-test/index.html (TEST PAGE v4, 550 lines)**, in your GitHub backup. I did **not** run it, did not see the server functions it calls, and used no real patient data. Nothing in your repo was changed. Line numbers below are lines of that file.

> **My view:** good as a test with made-up reports, and the design idea is sound (the AI never looks at the scans; a registered radiologist must check and sign). **It is not ready for real patients.** Items 1 to 4 below need your decision first, and the server side (item 5) has not been reviewed at all.

## What is good
- The AI reads only the printed report text and never the images. The page says so (lines 98, 370). That keeps the AI in the role of translator and flagger, not diagnoser.
- The AI writes its own impression blind, from the findings only, and the page compares it with the doctor's printed one. A mismatch turns on a red tick-box that the radiologist must tick (lines 372-377, 411).
- The radiologist cannot sign without ticking that they read the report and looked at the images, or that no images came (lines 408-411). The server also returns errors for each missing tick (line 415).
- Patients get a signed result with the radiologist's name and registration number, in Kannada and English, plus a hospital-today line only if the radiologist chooses it (lines 294-296, 404-406).
- Consent is a required tick box that mentions the AI service may be outside India and the 7-day deletion (line 103). Test banner on top, and the page is hidden from search engines (lines 6, 78).
- All text from the server is escaped before it is shown on the page, which blocks the common injection attack (function esc, line 146).

## What needs your decision, most serious first

### 1. The radiologist is not really identified [HIGH]
- **What the code shows:** One shared numeric code (placeholder 12 digits) opens the radiologist side, and is sent with every request (lines 124, 328-329). The name and registration number are free text the signer types (line 412). Nothing in this file checks them.
- **Why it matters:** The patient sees 'checked and signed by Dr X, Reg. no. Y'. With a shared code, anyone who knows it can type any name and number. That is a medical and legal statement.
- **Suggested fix:** One login per radiologist, with the registration number stored and checked by you in advance, so the page fills it in and it cannot be typed. Server must also limit wrong-code attempts.
- **Whose call:** You

### 2. Patient identity travels inside the files [HIGH]
- **What the code shows:** Whole report photos and whole DICOM files are sent as they are (lines 209, 218, 247-249). The comment 'No patient name or ID is sent' (line 434) is true only for the OHIF step, where just picture fields are copied (lines 437-452).
- **Why it matters:** A written report almost always shows name, age, hospital and ID. A DICOM file carries the patient name in its tags. All of it goes to the server, the AI service and is kept 7 days. **I told you earlier the code said no name or ID is sent: that applies only to the OHIF viewer step, not to the upload.**
- **Suggested fix:** Decide whether this is acceptable with real consent, or add steps: ask the patient to cover the name before the photo, and strip DICOM patient tags on the phone before upload.
- **Whose call:** You and your lawyer

### 3. A CT, MRI or PET-CT cannot be fully reviewed here [HIGH]
- **What the code shows:** Up to 6 scan files, 8 MB each, 14 MB in total (lines 98, 156, 216). Those studies usually have hundreds of slices.
- **Why it matters:** The radiologist ticks 'I have looked at the images myself' (line 409) after seeing only a few pictures. The patient is not told that.
- **Suggested fix:** Show the radiologist how many images they were given, record it, and print 'key images only' on the signed result. Or limit the service to X-ray and ultrasound at first.
- **Whose call:** You (clinical)

### 4. Consent may not be enough under India's data protection law (DPDP Act 2023) [HIGH]
- **What the code shows:** One tick covers several things at once: sending to BAPU, to an AI service (not named), possibly abroad, and 7-day storage (line 103). There is no way for the patient to delete early or withdraw, no contact for complaints, and no handling of children's reports.
- **Why it matters:** I am not a lawyer. The Act expects a clear notice, a consent the person can withdraw as easily as they gave it, a grievance contact, and a parent's consent for under-18s. Please have counsel check this before any real use.
- **Suggested fix:** Name the AI provider and what goes to it. Add 'delete my case now' and a contact. Ask for guardian consent when the patient is a child.
- **Whose call:** You and your lawyer

### 5. The server side was not reviewed [UNKNOWN]
- **What the code shows:** This page only talks to three Supabase functions: radiology-read-test, radiology-ohif-test and bapu-voice (lines 140-142). Their code is not in the GitHub backup.
- **Why it matters:** The real safeguards live there: the consent check (this page only sends 'consent: true'), the radiologist code check, rate limits, 7-day deletion, signature rules, and what the AI is told. None of that is verified.
- **Suggested fix:** With your yes I can read those functions through the Supabase connector (read only) and add them to this review.
- **Whose call:** You (yes or no)

### 6. Results are visible to anyone holding the phone [MEDIUM]
- **What the code shows:** Case codes and keys are kept on the phone with no lock (lines 239-240). 'My result' opens them with one tap (lines 263-271).
- **Why it matters:** Family phones are shared in many homes. Anyone using that phone can open the scan result.
- **Suggested fix:** Optional PIN on the 'My result' tab, and a 'remove from this phone' button.
- **Whose call:** You

### 7. Outside code is loaded on the radiologist page [MEDIUM]
- **What the code shows:** dicomParser is fetched from a public CDN at run time (lines 144, 518). OHIF itself is your own copy.
- **Why it matters:** If that CDN were ever compromised, it could read patient images and the radiologist code on this page.
- **Suggested fix:** Keep a copy of that file on your own site, like OHIF.
- **Whose call:** Claude Duet (technical)

### 8. Bits of the report go to other companies [MEDIUM]
- **What the code shows:** The Radiopaedia and PubMed links put the body part and the first abnormal finding as written into the web address (lines 358, 385). 'Read aloud' sends the result text to Sarvam AI (lines 287, 316).
- **Why it matters:** The Sarvam use is disclosed on screen, but it is not part of the consent tick. The search links go out only when the radiologist clicks.
- **Suggested fix:** Add Sarvam to the consent text. Use a short generic search term for the links, not the finding text.
- **Whose call:** You

### 9. Needs good internet, and one big upload with no retry [MEDIUM]
- **What the code shows:** Everything goes in one request of up to about 14 MB, takes 'about a minute' (lines 246-249). A network error simply shows 'try again' (line 175).
- **Why it matters:** Works against the offline-first rule for your target users. Photos are kept in memory so the person can press Send again, but a closed tab loses them.
- **Suggested fix:** Later: save the upload on the phone and send in the background when the signal returns, using your sync queue.
- **Whose call:** Later

### 10. Wording and design questions [LOW]
- **What the code shows:** Every signed result ends with 'AI can make mistakes' (lines 148-149, 296), even though a radiologist signed it. A normal result has no line saying 'show this to your own doctor'. The hospital banner is red, while your blood-report compare page uses amber only. The AI 'Agrees' green chip is shown to the radiologist before they look (lines 343, 377).
- **Why it matters:** These can confuse a patient, or nudge a busy radiologist to agree with the AI.
- **Suggested fix:** Your call on each: reword the disclaimer, add a 'discuss with your treating doctor' line, and show the AI match chip only after the radiologist has ticked that they looked.
- **Whose call:** You

## What I could not check
I did not see the server functions or any real data. I did not test with real DICOM files, a slow phone or a compressed study. I did not read OHIF's own code (a standard free viewer). Line numbers refer to the version at your GitHub main (commit 9264ac9, 20 Dec 2026).

## Suggested next steps
- Tell me yes or no on reading the server functions (item 5). Read only, nothing changed.
- Decide items 1 to 4 yourself. They need your clinical and legal view, so I will not build fixes for them without you.
- Keep real patients and real reports out of this test page until then. The test banner already says so.
- Duet can take the technical items (7 and 9) later, one task at a time.
