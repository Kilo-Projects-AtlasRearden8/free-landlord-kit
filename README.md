# Free Landlord Kit

A free, printable paperwork kit for small landlords who currently keep leases,
rent payments, and move-in conditions on scraps of paper. Built by **Asdale
Dynamics, LLC** — education only, no lawyer required.

---

## Who this is for

This kit is for "mom-and-pop" landlords with 1-4 residential units. Maybe you
live upstairs and rent out the downstairs unit. Maybe you inherited a house and
rent it out while working a full-time job. You don't have a property manager,
you don't have a lawyer budget, and you don't have time to build a record-keeping
system from scratch.

Right now you might be collecting rent by Venmo, keeping the only copy of the
lease as a photo in your camera roll, and relying on text messages to remember
what was promised. That works fine until it doesn't — when a tenant moves out
and claims the place was clean, or when a security-deposit dispute turns into
he-said-she-said, and you have nothing in writing to show for it.

This kit gives you one place to write it all down, in plain English, on paper
you can print at home. No account, no internet, no subscription, and nothing is
ever sent anywhere.

---

## What's inside

Every document comes in two formats:

- **Markdown** (`.md`) — print-ready text you can print directly or open in any
  text editor.
- **Fillable HTML** (`.html`) — open in any web browser, type into the blanks,
  then print from the browser (`Ctrl+P` or `Cmd+P`).

| Document | Markdown | Fillable HTML | When to use it |
|---|---|---|---|
| [Lease Addendum](kit/lease-addendum.md) | [`.md`](kit/lease-addendum.md) | [`.html`](kit/lease-addendum.html) | Add or change terms to an existing lease (rent, late fee, deposit, pets, parking, smoking). |
| [Move-In Checklist](kit/move-in-checklist.md) | [`.md`](kit/move-in-checklist.md) | [`.html`](kit/move-in-checklist.html) | Walk through the unit with the tenant before they move in; note condition and take photos. |
| [Move-Out Checklist](kit/move-out-checklist.md) | [`.md`](kit/move-out-checklist.md) | [`.html`](kit/move-out-checklist.html) | Walk through the unit after move-out; compare to the move-in checklist and note damage. |
| [Rent Ledger](kit/rent-ledger.md) | [`.md`](kit/rent-ledger.md) | [`.html`](kit/rent-ledger.html) | Record every rent payment when it's received — your evidence in a dispute. |
| [Maintenance Log](kit/maintenance-log.md) | [`.md`](kit/maintenance-log.md) | [`.html`](kit/maintenance-log.html) | Track every repair request, who fixed it, when, and what it cost. |
| [Notice Templates](kit/notice-templates.md) | [`.md`](kit/notice-templates.md) | [`.html`](kit/notice-templates.html) | Pay-or-quit, notice to enter, non-renewal, and late-rent reminder notices. |

## Usage

Copy and paste these commands to get started:

```bash
# Open the kit folder
cd free-landlord-kit

# List the documents
ls kit/

# Open a fillable document in your default browser
# Linux:
xdg-open kit/rent-ledger.html
# macOS:
open kit/rent-ledger.html
# Windows:
start kit/rent-ledger.html

# Print from your browser: Ctrl+P (or Cmd+P on Mac)

# Run the automated tests
npm test
```

Fill in the blanks, print, and keep the completed page with your lease.

---


## How to use the kit (step by step)

You don't need to use every form at once. Start with the ones that solve your
biggest headache today.

### 1. Get the kit

Download or copy this folder to your computer. Everything works offline — there is
no repository to clone and no account to create.

```bash
# You already have the folder. Open it:
cd free-landlord-kit

# List the documents
ls kit/
```

### 2. Pick a document and open it

Open any Markdown file in a text editor to print it directly, or open any HTML
file in your web browser (Chrome, Firefox, Safari, Edge) to fill it in on
screen before printing.

```bash
# List the documents
ls kit/

# Open the rent ledger in your browser (examples)
# Linux:
xdg-open kit/rent-ledger.html
# macOS:
open kit/rent-ledger.html
# Windows:
start kit/rent-ledger.html
```

### 3. Fill in the blanks

Each document has fillable blanks marked with brackets like `[________________]`.
In the HTML versions, click into each field and type. In the Markdown versions,
print first and write by hand, or type into the file before printing.

### 4. Print and file it

Print from your browser (`Ctrl+P` / `Cmd+P`) or from your text editor. Keep the
completed paper with your lease. Even better: photograph or scan each completed
page and store it with your digital lease copy. Never rely on text messages
alone as proof of payment or agreement.

### 5. Update it as you go

- Record rent in the **Rent Ledger** every time a payment arrives.
- Use the **Maintenance Log** whenever a tenant reports a repair.
- Use the **Move-Out Checklist** when a tenant leaves, and compare it to the
  **Move-In Checklist** you signed at the start.
- Use the **Notice Templates** whenever you need to send a formal notice.

---

## Document-by-document guide

### Lease Addendum
Use this when you want to add or change terms in an existing lease without
rewriting the whole thing. Common additions: monthly rent amount, late fee, due
date, security deposit, pet policy, parking, smoking rules. Both you and the
tenant sign it, and it becomes part of the lease.

### Move-In Checklist
Walk through the unit with the tenant before they move in. Go room by room,
note the condition of each item, take photos, and both of you sign. This is your
baseline — it's what protects you later if the tenant claims damage was already
there.

### Move-Out Checklist
After a tenant moves out, walk through the unit again. Compare each item to the
move-in checklist. Note anything that's damaged beyond normal wear and tear,
take photos, and estimate repair costs. Both of you sign.

### Rent Ledger
This is the most important page for protecting your money. Record every payment:
date, period covered, amount, method (cash, check, Venmo, Zelle, bank transfer),
and balance due. If a tenant ever claims they paid when they didn't — or claims
they paid more than they did — this ledger is your evidence.

### Maintenance Log
Every time a tenant reports something broken, write it down: date, what it is,
priority, who fixed it, when, and what it cost. This protects you if a tenant
claims you ignored a repair, and it helps you spot repeat problems (the same
leak twice in one year).

### Notice Templates
Four ready-to-use notices: pay-or-quit, notice to enter, non-renewal, and late
rent reminder. Fill in the blanks, print or hand-deliver, and keep a copy with
the date you gave it. Notice rules vary by state and city — for example, Indiana
notice periods differ from other states — so check your local rules before
sending any notice.

---

## Printing tips

- Print on standard letter-size paper (8.5 × 11 in).
- Use black ink; the forms are plain text and print clearly.
- Keep one copy for yourself and give one to the tenant for anything both of
  you sign (addendum, move-in, move-out).
- Store completed forms with the lease — a folder, binder, or scanned digital
  copy all work.

---

## Disclaimer

These templates are **education only**. They are not legal advice and are not a
substitute for an attorney. Landlord-tenant law varies by state and locality —
for example, Indiana notice periods differ from other states — and these forms
may not cover every situation. Review any document with a qualified attorney or
your local housing authority before using it with a tenant. Asdale Dynamics, LLC
makes no warranty that these documents are legally sufficient for your
situation.

---

## Credits

Created and published by **Asdale Dynamics, LLC** (Indiana, formed October
2026). Dylan Asdale is a registered nurse turned AI author and founder of
Asdale Dynamics, LLC. His book *The Massive AI Manual* and hub site
dylanasdale.github.io explain AI "like a friend would": plain English, step by
step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
