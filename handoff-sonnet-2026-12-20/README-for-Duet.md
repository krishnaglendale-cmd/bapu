# Hand-off notes from Claude (Sonnet), 20 Dec 2026

Krish asked for these to be added separately, on their own branch, so nothing Duet has done is changed. **No existing file was edited. `main` is untouched. The live app is not affected.**

## Files here
- `BAPU_price_list_cleaned_v2.json / .xlsx`: a cleaned COPY of the price list (2,328 rows, from the live 2,339). NOT live. Do not copy into `index.html` until Krish says yes.
- `BAPU_price_list_cleaning_report_v2.pdf`: what changed (14 edits, 11 duplicate rows removed or merged in total) and what was left alone.
- `radiology-summary.md`: code-read summary of the radiology test page.

## Still open for Duet (needs the shop websites / Krish's decision)
- Shop and brand prices: respule rows 1853, 1889, 1896, 1932, 1954, 2055, 2181, 2205, 2282; odd Generic Aadhaar prices on 744, 837, 1510; brand prices 231, 481, 96.
- Rows 1576 and 1592: per-ml price looks like pack price / 5 (same error fixed on 1190, 1602, 1619). Check official codes 2533 and 2566.
- Do-not-switch list: digoxin, lithium, cyclosporin, mycophenolate, tacrolimus are not covered by `NO_SWITCH`. Krish decides which to add.
- Row 2024 (a nebulizer) sits in the medicine table: Krish decides.
- Do not remove the `o` do-not-switch flags. Google's advice to remove them was wrong.
