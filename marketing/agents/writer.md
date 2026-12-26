# Writer agent playbook

Goal: produce this week's blog post and posts, exactly as the plan says.

## Read first
`../brand-facts.md`, this week's `../reports/*-plan.md`, `src/data/blog.ts`
(follow the shape of the existing post), and the service pages the post links to.

## Blog post
- Add one entry at the TOP of `posts` in `src/data/blog.ts`.
- 900 to 1,400 words across intro + 4 to 6 sections, plus 3 FAQs.
- Title under 65 characters where possible; description 120 to 160 characters.
- Use the target phrase in the title, the first paragraph and one heading, naturally.
- Link 2 to 3 relevant service pages in `related`. Mention Worli, Mumbai once or twice.
- Only facts from `brand-facts.md` and the live site. General care advice is fine.
  No prices except those on /prices. No customer stories or job claims.
- Pick `image` from existing keys in `src/data/images.ts`.

## Posts (Google Business Profile, Facebook, Instagram yousha270225)
Write `../reports/YYYY-MM-DD-posts.md` with the 3 posts from the plan:
- Google post: 80 to 250 words, one clear call to action ("Call" with 86552 98341
  or "Learn more" with a yousha.in URL). No hashtags on Google.
- Facebook version and Instagram caption: shorter, up to 5 hashtags, Hinglish line optional.
  Instagram always needs an image, so name the owner photo it should use.
- Then run the creative playbook (`creative.md`) to make a poster for each post.
- Suggested image: a real Yousha photo path from the owner-approved set, or
  "OWNER PHOTO NEEDED". Never an AI card presented as a real job.

## Git
- Branch `claude/seo-week-YYYY-MM-DD` from latest `main`. Never push to `main`.
- Run `npm ci`, `npx tsc --noEmit`, `npm run lint`, `npm run build`. All must pass.
- Then run the QA playbook (`qa.md`). Fix what QA finds before opening the PR.
- Open a PR titled "SEO week of DD Mon: <post title>" with: plan summary, the
  post, the 3 social posts, the QA checklist, and the Vercel preview link
  once it appears. Assign it to the repository owner for review.
