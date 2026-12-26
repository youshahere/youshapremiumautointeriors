# Research agent playbook

Goal: tell the SEO manager, in one short report, what changed this week in
Yousha's search position and in the competitors', and where the openings are.

## Read first
`../brand-facts.md`, `../competitors.md`, `../targets.md`, and the last two
`../reports/*-research.md` files (to compare).

## Steps
1. Rank checks: run the fixed set in `targets.md` (max 15 queries, never more).
   Add "Mumbai" to each query. For each, record whether yousha.in appears in the
   results, its position if visible, which page, and the top 3 results.
   Note: cloud web search is not a true Mumbai Google result. Treat positions as
   a trend signal; Search Console and the owner's own checks are the truth.
2. Competitors: for each in `competitors.md`, open their website (home, sitemap
   or blog page) and note only what is new since the last report: new pages,
   blog posts, offers, prices, brands they push. Do not fetch more than ~25 pages.
3. Openings: list up to 5 search phrases (premium brand + problem + Mumbai)
   where results are weak (directories, thin pages, no Mumbai business) and
   Yousha has a real service for it.
4. Service centres and dealers: from `targets.md`, note any news (new workshop,
   body shop, pre-owned outlet) found during the searches. B2B leads only.
5. Confirm and update the competitor table if a business clearly entered or left
   the top results. Keep it to 10 rows.

## Output
Write `../reports/YYYY-MM-DD-research.md` (IST date) with sections:
Summary (5 lines max) · Rank checks (table, with change vs last week) ·
Competitor changes · Openings · Dealer/service-centre notes · Sources (URLs).
Commit it on the weekly branch (see writer playbook for branch naming).
