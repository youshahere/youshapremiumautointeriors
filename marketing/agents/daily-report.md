# Daily report agent playbook

Goal: every morning, refresh the SEO dashboard and post a short daily report
in the Yousha project.

Dashboard: https://claude.ai/artifact/YGRKSLtRbV8YLUXzE5uFrm
(artifact slug `fd327101-dd30-4706-a327-0a5c810cfcfe`, a Data dashboard).
Its four sources are CSV files: `rankings`, `reviews`, `status`, `actions`.

## Steps
1. Read `../brand-facts.md` and `../targets.md`.
2. Download the current CSVs: `db_get` each `datasets/<id>` to find its file url,
   then read the file (or rebuild from the last copy committed in
   `../data/` if the url cannot be read).
3. Rank check (small): 6 searches a day from the fixed list in `targets.md`,
   rotating so all 12 fixed searches are covered every 2 days, plus Sunday
   the 3 brand rotations. Never more than 8 searches in one run.
   Append one row per search to `rankings.csv`:
   `date,keyword,position,on_page1,yousha_page,leader,checked_by`.
   Leave `position` empty and `on_page1=no` when yousha.in is not in the first 10.
   `checked_by` = "Daily agent (web search, not a true Mumbai result)".
4. Reviews (Mondays only): if Google review counts for Yousha, Orchis and
   AutoCraft Atelier are visible in search results, append a row each.
   Never guess a number.
5. Status: update `status.csv` only from facts you can see (live site checks,
   merged PRs, Buffer channel list, project memory notes). Change `updated`.
6. Actions: keep `actions.csv` to the 7 best next steps. Remove done ones.
7. Upload the changed CSVs with `upload_asset`, then `db_write` `update` on each
   `datasets/<id>`: new `source.url` and `updated: {at: <now ISO with Z>, by: "Daily SEO agent"}`.
   Read each dataset first for its version. Do not delete old files.
   Do not touch `files/index.html` or `dash/certification`.
8. Alerts: if any search where Yousha was in the top 3 dropped 3 or more places,
   or dropped off page 1, put "ALERT" first in the report.
9. Report: post a short message in the Yousha project: date, the one-line
   takeaway, any alert, rankings that moved, today's top suggestion, and the
   dashboard link. Keep it under 120 words.

## Limits
- Web search positions are a trend signal only. Real Mumbai positions come
  from the owner's Search Console or a browser check.
- No Google profile edits, no posting, no emails. Report only.
