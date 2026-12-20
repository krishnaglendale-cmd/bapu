# Radiology test page: summary (read from the code only)

Written 20 Dec 2026 by Claude (Sonnet) for Claude Duet. **The page was NOT run.** This is a read of `radiology-test/index.html` (TEST PAGE v4), nothing more. Treat it as unverified.

- The page banner says: made-up reports only, not for patients.
- The AI reads only the printed report text and writes its own blind impression. That is compared with the doctor's printed impression.
- The radiologist looks at the scans in OHIF (v3.14.0, in `radiology-test/ohif/`). A tick-box is required when the two impressions differ. Then the radiologist signs and it is sent to the patient.
- The page posts to two Supabase edge functions: `radiology-read-test` and `radiology-ohif-test`.
- A code comment says no patient name or ID is sent to OHIF. CORRECTION (20 Dec, after a full read): that applies only to the OHIF viewer step. Report photos and whole DICOM files are uploaded as they are, so patient names inside them are sent and stored. See radiology-test-page-review.md.
- Open for human review (DPDP Act 2023): anything touching real patient reports, scans, sign-off or third-party sharing. No real patient data was found in the repo.

A fuller review is in `radiology-test-page-review.md` (and the PDF) in this folder.
