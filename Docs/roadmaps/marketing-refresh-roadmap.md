# foodismymuse.com — Marketing refresh (home, services, Ember OS pages, Muse Kitchen welcome page)

Planned 2026-11-18 with Rob. Nothing here is built yet; each step is built on Rob's go-ahead. The copy
is Rob's: `src/content/*.ts` stays the authority, and drafts below are proposals for him to rewrite.

## Timeline

- **Start: 2026-11-10 20:46**, the last push of the site (`f3eb77e`). The Ember OS section's Muse Kitchen,
  Cotyledon and CompTable pages replaced the Tool Kit pages; the CompTable copy was read from
  getcomptable.com that day.
- **2026-11-16**, `Muse Kitchen/docs/muse-kitchen-platform-overview.md`: Part 1 is the executive
  summary, Part 9 the internal cross-reference of the build against these pages.
- **2026-11-17**, after the overview: the Sales CRM in every kitchen (part of Batch Kitchen mode), one
  ledger a business with statements by location and unit, the Muse Kitchen onboarding guide
  (`Muse Kitchen/docs/training/muse-kitchen-onboarding-guide.html`, PDF 16 Nov).
- **CompTable, 2026-11-12 to 17**: Model Generator Phases 13–19 (Hybrid Tipping Model removed), two more
  Austin businesses in the Live Demo, take-home pay with local income tax in nine states, filing
  status per roster row, Dictate on roster import and goals, the Local Pulse sharing checklist, the
  five-part beta guide (`Comptable/docs/beta/beta-onboarding-guide.md`).

## Built since the site and not named on it

**Muse Kitchen**
- Two modes, each with its own pages. Restaurant mode: Menu, Beverages, Resale Items, par and count
  sheets, prep list, order guide, line checks, unit economics by channel (dine-in, takeout, delivery,
  catering).
- The onboarding wizard (voice or typed); last month's reports imported from any POS, accounting or
  payroll software as a baseline month; a go-live date per location.
- Receipt and bill capture by camera (AI reading, a person reviews, approval into the books); the bill
  register.
- Every location its own books, now rolled into one ledger a business.
- Reports: 35 (27 for a restaurant owner, 32 for a batch kitchen), five lenses (Performance, Loss &
  leakage, Alerts & compliance, Utilization & staffing, Sustainability), workbook export. The page says
  "exports across every module".
- Local Pulse for kitchens: 19 metrics against a Local Group, the introduction network. Today only in
  the closing band, whose primary link is `tbd`.
- Libraries that ship: 700 suppliers, an equipment catalog by mode, 43 food emission factors.
- Sustainability per portion, the evidence pack, the organics compliance pack.
- The Sales CRM (2026-11-17).

**Wording that predates the build (Muse Kitchen page)**
- Cotyledon terms: "sowings", "grow units", "the Produce Safety Rule", the broccoli tray spotlight.
- "Recipe & Roster Assistant": the recipe assistant is the one assistant.
- "subscriptions billed through Stripe": payments are not built (Phase 5).

**CompTable**
- The Live Demo: eight businesses and a CPA firm view.
- Take-home pay with filing status and local tax; roster, schedule and staff schedule links; Dictate;
  the Working Model and Under Consideration; member invites; the OT Analysis tool; trust badges
  (Maintained, Default — editable, Your input).
- Template names: the beta guide's demo table uses names such as "Service Charge with Tips" that differ
  from the page's five templates. Check against getcomptable.com.
- Price still open: $50/month + tokens here, "Get started free" on getcomptable.com.

## Site rules this plan must meet (`Docs/CLAUDE.md`)
- Voice copy is Rob's: every draft line here is a proposal for him to rewrite, never pasted over his.
- CompTable copy states facts and math and never advises.
- Cotyledon never appears on the consulting pages.
- Every change is logged in `Docs/ROADMAP.md` → Update Log.

## Decisions for Rob first
- [x] CompTable price line (Rob, 2026-11-18): "Get started free" on every CompTable price line, as on
      getcomptable.com. Done on the home Tool Kit teaser and the Services card and terms.
- [x] CompTable template names (Rob, 2026-11-18): match getcomptable.com. Checked 2026-11-18 against
      `Comptable/apps/web/src/components/platform-inventory.tsx`: the five names on `/comptable` already
      match (Traditional, Full House Service Charge, BOH-only Service Charge, Full House Tip Pool, Tip
      Credit Elimination). The beta guide's names are the in-app wizard's labels. No change.
- [x] Software terms (Rob, 2026-11-18): both lines stand. The software is free for up to three months
      across the diagnostic and project timeline; after that, a client on retainer pays the monthly
      subscription. No change to the copy. Beta users are free today, and that never goes on the site.
- [x] Diagnostic length (Rob, 2026-11-18): How it works keeps "about two to four weeks" (it covers both
      diagnostics); the Services matrix keeps 01 at about two weeks and 02 at two to four.
- [x] The copper "Begin onboarding" button stays upper right of the header bar (Rob, 2026-11-18); the
      welcome page points to it.

## 1. Home page (`src/content/consulting-home.ts`)
- [x] Hero eyebrow: "Indy Food businesses" to "Independent food businesses" (Rob's call). Keep the
      traced-order card.
- [x] "Every input is wired to the books": add receipts and bills by camera, every location's books in
      one ledger, plate cost by channel.
- [x] A short new band, "Start from where you are": last month's reports from your POS and QuickBooks
      become the starting point; a go-live date keeps practice off the books.
- [x] Tool Kit teaser: Muse Kitchen line names both modes; CompTable line names take-home pay and the
      Live Demo, with a "Try the Live Demo" link.

## 2. Services page polish (`src/content/services.ts`)
- [x] Header lede: one fuller line on who Rob serves and how (today: "works with owner operators onsite
      and in-person").
- [x] Muse Kitchen covers: the two modes, the baseline import, receipt capture, reports, Local Pulse.
- [x] CompTable covers: the Live Demo, take-home pay, scheduling.
- [x] Sustain (not Business Launch, which is before opening and has no last month): month one starts
      from the last month's POS, accounting and payroll reports, imported into Muse Kitchen.
- [ ] A new Restaurant dashboard screenshot (Rob takes it in the signed-in app).

## 3. Ember OS pages
**Muse Kitchen (`src/content/muse-kitchen.ts`)**
- [x] Hero names both modes.
- [x] New sections: Two modes (the onboarding guide's comparison table, condensed); Start from where you
      are (wizard, import, go-live); Capture by camera; Reports and lenses; Local Pulse for kitchens;
      Libraries that ship.
- [x] Every-module list: Restaurant mode's pages, Bills & Payables, the CRM, locations and the
      consolidated ledger; Reports line names the 35 reports and lenses.
- [x] Remove the Cotyledon wording; replace the broccoli spotlight with a restaurant plate.
- [ ] Screens: Restaurant dashboard, Reports, Receipt Capture, Local Pulse (Rob takes them).

**CompTable (`src/content/comptable.ts`)**
- [x] A Live Demo section: the eight businesses and the firm view, with a button.
- [x] Add take-home pay (filing status, local tax in nine states), roster and schedule with staff
      links, Dictate, the OT Analysis tool.
- [x] A band, "How CompTable and Muse Kitchen work together": the four flows from Part 5 of the beta
      guide, with its note that the connection is being built.
- [x] Apply the price decision.

**Closing band (`src/content/app-page.ts`)**
- [x] Muse Kitchen's Local Pulse button points at the new Local Pulse section, not `tbd`.

## 4. Muse Kitchen welcome page (Muse Kitchen repo)
`src/app/(musekitchen)/(front)/kitchen/page.tsx` and its styles. An app page, not the marketing site.
Keep the sky background and the brand stack; the copy sits on a translucent card over the sky.

Draft copy:

> **Welcome to Muse Kitchen**
> The operating system for independent restaurants and batch kitchens: production, purchasing, your
> books, your people and sustainability, in one place.
>
> **Once you're signed in**
> - **Look around.** Every page is open to explore before you set anything up.
> - **Begin onboarding when you're ready.** Press the copper **Begin onboarding** button in the header
>   bar, upper right. Describe your business by voice or type it in, and the wizard sets up your
>   locations, your mode and your starting month.
>
> [ **Login** ]  [ Create account ]
> *New here? Read the onboarding guide · See Muse Kitchen on foodismymuse.com*

- [ ] Rob rewrites the copy.
- [x] Build the card, the two buttons and the footer links.
- [x] The title drops "regenerative, scratch kitchens" in favor of naming restaurants and batch
      kitchens.

## 5. Scenario Lab and the wider Deep Dive (planned, built and pushed 2026-12-27)

Scenario Lab is sold here. getcomptable.com explains it and publishes the Texas 2027 reports; that plan is Phase 8 of `Comptable/docs/roadmaps/marketing-site-roadmap.md`. Copy is Rob's; nothing below is draft copy.

**Decided (Rob, 2026-12-27)**
- **Scenario Lab is its own offer:** discovery, processing and analysis, ending in a report set for the client. Rob's own analysis time may or may not be included, so it is priced as a separate level.
- **Pricing form:** "starting at", with a fixed quote after discovery. Never "sliding scale" on the site. The quote follows number of locations, condition of the data, number of questions, and whether Rob does the analysis. CPA firms are quoted per client roster for now.
- **Deep Dive Diagnostic** moves from a fixed $2,500 to "starting at $2,500". It widens to the whole business: operations, marketing, menu development and more. It keeps the basic compensation model review. Scenario Lab is an add-on.
- **Where:** Scenario Lab is national and remote. In person in the Austin metro area. In-person sessions elsewhere are arranged by contacting Rob directly.

**Internal starting prices** are kept in `Admin/Docs/TODO.md`, outside this repo, because this repo is public.

**Decided since (Rob, 2026-12-27)**
- Two kinds of client: one business, on its own roster; or an organization that picks the area and the group, up to a whole state.
- **Scenario Lab is a section on Services,** not a page of its own.
- **By quote,** for operators and organizations. No price on the site for now.
- Scenario Lab has its own logo, honeycomb symbol, "by CompTable". It leads on this site, because here it is a service. Files come from CompTable Phase 8, Step 1.

**Steps: one build, alongside CompTable Phase 8 (Rob, 2026-12-27: all at the same time)**
- [x] **Copy approved by Rob** (2026-12-27). Claude Doc [Scenario Lab web copy](https://claude.ai/artifact/4Wtgk2e46mZVLzY1bn19sF): Services and Home are the last section of the first tab; the other pages are the last section of the second tab.
- [x] **Scenario Lab section on Services,** with its own anchor, `/services#scenario-lab`, where getcomptable.com sends people. This goes live before or with getcomptable.com.
- [x] **Services** (`src/content/services.ts`): Scenario Lab as an offer; the Deep Dive's price, scope and included list; Scenario Lab as its add-on; the "What each service comes with" table; the terms. The offers are looked up by number (`offer('03')`) in this file and in `consulting-home.ts`, so a new number in the middle means updating those. *The Deep Dive row in the table reads "Starting at $2,500, two to four weeks". Scenario Lab stays out of the table and the terms: it is its own offer, by quote (Rob, 2026-12-27). It is unnumbered, after 05, so no number changed.*
- [x] **Services header:** it says Rob works onsite with Austin owners. Add that Scenario Lab is remote, nationwide.
- [x] **Home** (`src/content/consulting-home.ts`): Scenario Lab introduced with its logo; the pain point on wages and staffing leads to it; the How it works steps read right with the new Deep Dive. *Step 2 names each price: the Basic Diagnostic a fixed fee, the Deep Dive starting at $2,500 (Rob, 2026-12-27).*
- [ ] **Texas 2027:** one link to the project page on getcomptable.com, once that page is live. The reports stay there. *Built on Home, under the Tool Kit, and switched off: `TEXAS_PAGE_LIVE` in `consulting-home.ts` turns it on.*
- [ ] **CompTable page** (`src/content/comptable.ts`): proposed as a short page; waits for Rob's yes, below.
- [x] **Ember OS page** (`src/content/ember-os.ts`): Scenario Lab in the CompTable card.
- [x] **The Local Pulse lines** in `ember-os.ts`, `app-page.ts`, `muse-kitchen.ts`, `services.ts`, `consulting-home.ts` and `config/apps.ts`: match what getcomptable.com says. A comparison opens once ten operators like you are sharing. *Built with the line in the approved doc, "Comparisons open as local groups form." The shared closing band (`app-page.ts`) also carries it onto the CompTable and Cotyledon pages. The Ember OS headline "Local Pulse connects you with operators who are performing well" is Rob's to reword.*
- [x] **Checks:** typecheck, lint, build, phone width, every link followed. *2026-12-27. `getcomptable.com/scenario-lab/texas-2027` is a 404 until CompTable Phase 8 is live. The Cotyledon page's Local Pulse button still points to `tbd`, as before.*

**Instructions for Claude Code.** Paste into a session opened in the foodismymuse repo:

> Build section 5 of `Docs/roadmaps/marketing-refresh-roadmap.md`. Read the section and `Docs/CLAUDE.md` first.
>
> The approved text is in the Claude Doc linked in the first step. Use it word for word; text in italics is a note to you. If you cannot open it, stop and ask me for an export. Do not write or smooth over any copy; it is in my voice. If something does not fit the page, show me and wait.
>
> Copy the Scenario Lab logo (`scenario-lab-horizontal-on-light.svg`) from the CompTable repo, `images/comptable/logos/`. It leads the Scenario Lab section, on the consulting look of this site. No price appears for Scenario Lab: it is "by quote". This repo is public, so no internal price goes in any file here.
>
> Leave the CompTable page alone until I have said yes to shortening it. Check that the links to getcomptable.com's new pages work before this goes live.
>
> There are uncommitted files in this repo that belong to other work (`library/README.md`, `design/business-card*`, three CompTable logo files). Do not touch or include them.
>
> Run typecheck, lint and build, look at each page at desktop and phone width, tick the steps, add an Update Log line to `Docs/ROADMAP.md`, and give me the localhost address. Do not commit or push until I say so, each time.

**Open, Rob to decide:** whether the CompTable page is cut down.

## Order
1. The decisions above.
2. Muse Kitchen page (the largest gap).
3. Home page.
4. Services polish.
5. The welcome page, any time.

Rob reviews on `pnpm dev`; commit, push and deploy on his say-so.

## Built 2026-11-18 (not committed)
Rob said "proceed with content update plan". Every draft line is a proposal for Rob's rewrite.
- **Services** (`services.ts`): header lede, Sustain's month-one import line, six Muse Kitchen covers,
  two more CompTable covers, the dash and period fixes.
- **Home** (`consulting-home.ts`, new `components/consulting/StartBand.tsx`): eyebrow, eight ledger
  lines, the "Start from where you are" band between How it works and the Tool Kit (cream), the Tool
  Kit lines, and a Live Demo link on the CompTable tile (`ToolKitApp.extra`).
- **Muse Kitchen** (`muse-kitchen.ts`; `app-page.ts` and `AppLanding.tsx` gain optional `highlights`
  and `seatPrimaryHref`): hero support names both modes; eight highlight cards after "Before you
  commit"; Restaurant mode group and new module lines; Cotyledon wording out; Recipe Assistant; the
  spotlight is a brisket plate; the closing band's Local Pulse button lands on `#local-pulse`.
  Cotyledon's page is unchanged (its closing band link is still `tbd`).
- **CompTable** (`comptable.ts`, `app/(toolkit)/comptable/page.tsx`): the Live Demo band after the hero
  with the eight businesses and a sign-up button; three outputs (take-home pay, roster and schedule,
  Dictate); the OT Analysis tool; "How CompTable and Muse Kitchen work together" before the closing band.
- **Welcome page** (Muse Kitchen repo, `(front)/kitchen/page.tsx` and `muse.css`): the welcome card
  with the two steps, Login and Create account, and a link to foodismymuse.com/muse-kitchen. No link to
  the onboarding guide: it lives in `docs/`, which the app does not serve.
- Checks: site typecheck, lint and build pass; Muse Kitchen typecheck passes. Not viewed in a browser.
- Still open: new screenshots (Restaurant dashboard, Reports, Receipt Capture, Local Pulse), which Rob
  takes in the signed-in app.

