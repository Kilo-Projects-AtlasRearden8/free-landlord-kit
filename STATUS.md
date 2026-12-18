# STATUS

## What was built

Free Landlord Kit — a free, printable, offline-first paperwork kit for small
landlords (1-4 rental units), built for Asdale Dynamics, LLC. The kit contains
six documents, each in Markdown (print-ready) and fillable HTML (type in the
browser, then print):

1. `kit/lease-addendum.md` / `kit/lease-addendum.html`
2. `kit/move-in-checklist.md` / `kit/move-in-checklist.html`
3. `kit/move-out-checklist.md` / `kit/move-out-checklist.html`
4. `kit/rent-ledger.md` / `kit/rent-ledger.html`
5. `kit/maintenance-log.md` / `kit/maintenance-log.html`
6. `kit/notice-templates.md` / `kit/notice-templates.html` (pay-or-quit, entry,
   non-renewal, late-rent reminder)

Also included: `README.md` with a Usage section and copy-paste commands,
`LICENSE` (MIT), `package.json` with `npm test` wired to `node --test`,
`test/kit.test.js` (7 automated offline tests), and `idea.md` (quality-gate
step 0).

## How to run it

```bash
cd free-landlord-kit
ls kit/                      # list the documents
xdg-open kit/rent-ledger.html   # Linux: open a fillable form in the browser
open kit/rent-ledger.html       # macOS
start kit/rent-ledger.html      # Windows
# Fill in the fields, then print: Ctrl+P / Cmd+P
npm test                      # run the automated test suite
```

All documents work offline. No account, no internet, and no personal data is
sent anywhere.

## Verification results

`npm test` (node --test): 7 tests, 7 pass, 0 fail:

- all required kit files exist
- LICENSE has the exact copyright line (`Copyright (c) 2026 Asdale Dynamics, LLC`)
- README credits Asdale Dynamics, LLC
- README has a Usage section with copy-paste commands (including `npm test`)
- no placeholder, TODO, or stub content in kit files
- every Markdown document has fillable blanks, an education-only notice, and Asdale Dynamics, LLC credit
- every HTML document is valid fillable HTML with 5+ input fields

Git: initialized, all 17 files committed on `main` as commit `81b3364` using the
existing git identity (Dylan Asdale / dylanasdale@users.noreply.github.com), no
co-author trailers. Not pushed, no remote repo created.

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