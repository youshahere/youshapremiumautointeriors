# Creative agent playbook

Goal: make one poster (1080 x 1350 PNG) for each post the writer drafts, in the
owner-approved Yousha design. The owner approved the style on 26 Dec 2026.

## Read first
`../brand-facts.md`, this week's `../reports/YYYY-MM-DD-posts.md`, and the live
prices on https://www.yousha.in/prices.

## Design (keep exactly)
- Black background #111, mango #f7921e top bar and footer, logo-light-mango at top left,
  "Worli · Mumbai" at top right.
- Eyebrow (service name), two-line headline with the second line in italic mango,
  four short bullets, a price box, one side line, and a footer with
  "Call or WhatsApp 86552 98341" and "yousha.in · Family craft since the 1950s".
- Fonts and logo are in `../creative/template/`. Never use 98194 78648 on a poster.

## Two templates
1. `template/photo-before-after.html`: two cards, BEFORE and AFTER. Use only when both
   are REAL Yousha job photos of the same car (example: Corolla roof lining).
2. `template/single-visual.html`: one wide image with a small "Style shown" tag.
   Use for the owner's service catalogue images, which are AI concept visuals.
   Never use them as before/after, never caption them as a finished Yousha job.

## Photos
- Source: the owner's Google Drive (Yousha account), folder
  "Yousha Premium Auto Interiors". Real jobs are in the per-job folders
  (e.g. "Toyota Corolla Top work"); catalogue visuals are in "yousha"; the owner adds
  more photos there, foldered by service. READ ONLY: never move, rename, edit, share
  or delete anything in that Drive, and open nothing outside that folder.
- Hide every number plate (crop it out or blur it). Avoid customer faces where possible.
- Brighten dark phone photos a little; don't add effects that change what the job looks like.
- Write labels that match the photo (e.g. "old lining worn out", not "sagging",
  if the roof is stained rather than sagging).

## Words
- Facts only from `brand-facts.md` and the live site. Prices only from /prices,
  written the same way (seat covers include GST; other services "+ GST").
- If the catalogue card's printed price differs from /prices, use /prices.

## Render and deliver
- Copy the right template to the run's folder, swap image paths and text,
  then `node render.js <absolute html path> <output png>` (Playwright Chromium).
- Look at the PNG before delivering: no text overlap, no plate visible, right phone number.
- Save to `/mnt/project-files/posters/YYYY-MM-DD-<service>.png` and name it in the
  posts report next to the post it goes with. Posters are drafts until the owner OKs them.
