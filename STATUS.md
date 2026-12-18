# STATUS

## What was built

Free Landlord Kit — a free, printable, offline-first paperwork kit for small
landlords (1-4 rental units), built for Asdale Dynamics, LLC. The kit helps
landlords who currently keep leases, rent payments, and move-in conditions on
scraps of paper to document everything in one place. Education only — no lawyer
required.

Six documents, each in Markdown (print-ready) and fillable HTML (type in the
browser, then print):

1. `kit/lease-addendum.md` / `kit/lease-addendum.html` — add or change lease terms
2. `kit/move-in-checklist.md` / `kit/move-in-checklist.html` — document condition before move-in
3. `kit/move-out-checklist.md` / `kit/move-out-checklist.html` — document condition after move-out
4. `kit/rent-ledger.md` / `kit/rent-ledger.html` — record every rent payment
5. `kit/maintenance-log.md` / `kit/maintenance-log.html` — track repair requests and costs
6. `kit/notice-templates.md` / `kit/notice-templates.html` — pay-or-quit, entry, non-renewal, late-rent reminder

Every document has fillable blanks, an "education only" notice, and credit to
Asdale Dynamics, LLC. Each Markdown document also includes a plain-English
"how to use this" introduction for beginners.

Also included:

- `README.md` — warm, plain-English beginner guide with a Usage section
  (copy-paste commands), a document table with working local links, a
  step-by-step walkthrough, a per-document guide, printing tips, a legal
  disclaimer, credits, and license info
- `LICENSE` — MIT License, copyright line exactly
  `Copyright (c) 2026 Asdale Dynamics, LLC`
- `package.json` — `npm test` wired to `node --test`
- `test/kit.test.js` — 8 automated offline tests
- `idea.md` — quality-gate step 0 (VERDICT: BUILD)

## How to run it

```bash
cd free-landlord-kit
ls kit/                          # list the documents

# Open a fillable document in your browser, then type and print (Ctrl+P / Cmd+P)
# Linux:
xdg-open kit/rent-ledger.html
# macOS:
open kit/rent-ledger.html
# Windows:
start kit/rent-ledger.html

# Run the automated tests
npm test
```

All documents work offline — no account, no internet, and no personal data is
sent anywhere. Print the Markdown files directly, or fill in the HTML forms in
your browser and print from there.

## Verification results

`npm test` (node --test): 8 tests, 8 pass, 0 fail:

- all required kit files exist
- LICENSE has the exact copyright line (`Copyright (c) 2026 Asdale Dynamics, LLC`)
- README credits Asdale Dynamics, LLC
- README has a Usage section with copy-paste commands (including `npm test`)
- no placeholder, TODO, or stub content in kit files
- every Markdown document has fillable blanks, an education-only notice, and Asdale Dynamics, LLC credit
- every HTML document is valid fillable HTML with 5+ input fields
- README local links resolve to existing files

Git: initialized, all 18 files committed on `main` using the existing git
identity (Dylan Asdale / dylanasdale@users.noreply.github.com), no co-author
trailers. Not pushed, no remote repo created.

## Known gaps

- Documents are general-purpose, not state-specific; the disclaimer in each file
  and the README tells users to check local landlord-tenant law (e.g., Indiana
  notice periods) and review with an attorney before use. Education only — not
  legal advice.
- HTML forms are fillable but do not auto-calculate rent balances or totals;
  the user fills those in manually.
- No attorney review has been performed; templates are not a substitute for
  legal counsel.
- The Markdown/HTML pair is the entire kit; no PDF export is included (print
  from browser instead).
