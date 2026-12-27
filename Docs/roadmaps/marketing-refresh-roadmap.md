# foodismymuse.com — Marketing refresh (home, services, Ember OS pages, Muse Kitchen welcome page)

Sections 1 to 4 were built 2026-11-18 and section 5 on 2026-12-27; all are live. `src/content/*.ts` is the authority on copy.

## Open (2026-12-27)

- [ ] **Texas 2027 line on Home.** Built and off (`TEXAS_PAGE_LIVE` in `consulting-home.ts`). The project page on getcomptable.com is live, but its reports are not on it yet. Turn the line on when the statewide report is there.
- [ ] **CompTable page:** whether it is cut down to a short page. Waits for Rob's yes.
- [ ] **Screenshots,** which Rob takes in the signed-in app: Restaurant dashboard, Reports, Receipt Capture, Local Pulse.
- [ ] **Muse Kitchen welcome page:** Rob rewrites the copy (in that repo).
- [ ] **Ember OS headline** "Local Pulse connects you with operators who are performing well" is Rob's to reword.
- [ ] **Cotyledon page:** its Local Pulse button still points to `tbd`.

## Site rules this plan must meet (`Docs/CLAUDE.md`)
- Voice copy is Rob's: every draft line here is a proposal for him to rewrite, never pasted over his.
- CompTable copy states facts and math and never advises.
- Cotyledon never appears on the consulting pages.
- Every change is logged in `Docs/ROADMAP.md` → Update Log.

## Decided (Rob, 2026-11-18)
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

## 1 to 4. Home, Services, Ember OS pages, Muse Kitchen welcome page ✅ (2026-11-18)

What was built is in `Docs/ROADMAP.md`, Update Log, 2026-11-18 and 2026-11-19.

## 5. Scenario Lab and the wider Deep Dive ✅ (2026-12-27)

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

**As built**
- The section is at `/services#scenario-lab`, unnumbered after offer 05. The offers are looked up by number (`offer('03')`) in `services.ts` and `consulting-home.ts`, so a new number in the middle means updating both.
- Scenario Lab stays out of the "What each service comes with" table and the terms: it is its own offer, by quote.
- Every Local Pulse description carries "Comparisons open as local groups form."
- Approved copy: Claude Doc [Scenario Lab web copy](https://claude.ai/artifact/4Wtgk2e46mZVLzY1bn19sF).
