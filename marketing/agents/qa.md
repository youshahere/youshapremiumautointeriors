# QA agent playbook

Goal: nothing wrong, risky or off-brand reaches the owner's review.

Run this checklist on the branch before the PR opens, and paste it with
ticks into the PR. Any "no" must be fixed or explained.

## Facts and brand
- [ ] Every fact matches `../brand-facts.md` or the live site.
- [ ] Phone is 86552 98341 (or 98217 88778 where the site uses it). 98194 78648 appears nowhere.
- [ ] No invented prices, timings, warranties, reviews, names or job stories.
- [ ] No dealer, service-centre or competitor names in site copy or posts.
- [ ] Brand names (Mercedes-Benz, BMW...) only describe cars; no implied link.
- [ ] No AI card image described as a finished Yousha job.
- [ ] No em dashes in customer-facing copy; plain English; spelling checked.

## Ranking safety
- [ ] No change to URLs, titles or H1s of the home page, `/services/roof-liner-repair`, `/services/seat-repair`.
- [ ] At most one existing page changed, and the plan gave a reason.
- [ ] The blog post does not target an existing service page's main phrase.
- [ ] New post has a unique title, description, canonical, and appears in the sitemap.

## Technical
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` all pass.
- [ ] Internal links in the post open (no 404s): check routes exist in the build output.
- [ ] Description 120 to 160 characters; title readable on mobile.
