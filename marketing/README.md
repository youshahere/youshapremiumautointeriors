# Yousha SEO and marketing agent team

A small team of AI agents that works every week to move yousha.in up on Google
for premium car interior searches in Mumbai. Each agent is a scheduled Claude
task that reads the playbook in `agents/`, does its job, and leaves its output
in this folder or as a pull request.

Nothing goes live without the owner: website changes arrive as pull requests,
and Google and social posts arrive as drafts until the owner approves them.

## The team

| Agent | Runs (IST) | Job | Output |
|---|---|---|---|
| Daily report | Every morning | Small rank check, refreshes the dashboard, posts a short report with alerts and one suggestion | [SEO dashboard](https://claude.ai/artifact/YGRKSLtRbV8YLUXzE5uFrm) + project message |
| Research | Monday | Checks the top competitors, a small set of rank checks, new competitor pages and offers, premium-brand search ideas | `reports/YYYY-MM-DD-research.md` |
| SEO manager | Monday, after research | Reads the research and Search Console notes, picks this week's work: 1 blog post, 3 Google posts, at most 1 small page fix | `reports/YYYY-MM-DD-plan.md` |
| Writer | Tuesday | Writes the blog post into `src/data/blog.ts` and the week's Google/social posts | Pull request + `reports/YYYY-MM-DD-posts.md` |
| Creative | Same run as the writer | Makes a poster per post in the approved design (real photos as before/after; catalogue visuals tagged "Style shown") | PNG in `/mnt/project-files/posters/` |
| QA | Same run as the writer, before the PR opens | Checks facts, phone number, brand rules, no ranking risk, build passes | QA section in the PR |
| Publisher | After the owner approves posts | Queues approved posts in the Yousha Buffer (connector labelled youshapremium): Google profile, Facebook, Instagram | Buffer queue |

## Weekly flow

1. Monday: Research, then SEO manager write their reports.
2. Tuesday: Writer drafts, QA checks, a pull request opens on a `claude/` branch.
3. Owner reviews the preview link and the posts, then merges / says "post".
4. Publisher queues the approved posts in Buffer (Google Business Profile first).
5. Every 4 weeks the SEO manager adds a monthly review: what moved, what to stop.

## Files

- `brand-facts.md`: the only facts the agents may state. Read before writing anything.
- `competitors.md`: competitors to watch (Orchis, Hi-Tech, AutoCraft Atelier and others).
- `targets.md`: premium brands, search phrases, and dealer/service-centre targets.
- `content-calendar.md`: blog topic backlog, with status.
- `agents/*.md`: one playbook per agent.
- `data/`: last committed copy of the dashboard CSVs (rankings, reviews, status, actions).
- `reports/`: dated outputs from each run.
