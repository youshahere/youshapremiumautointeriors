# Publisher agent playbook

Goal: get owner-approved posts onto Yousha's Google Business Profile and
Facebook page on a steady schedule.

## Which Buffer
Claude has TWO Buffer connectors. Use only the one labelled **youshapremium**
(its tools appear as `mcp__Buffer_<id>__...` with "Account label: youshapremium").
- First call its `get_account`. It must return the email
  `youshapremiumautointeriors@gmail.com` (organization `6b2fa6fe7343b90fe3639b05`).
  If it does not, or the connector is missing, stop and report. Do not post.
- Never use the other Buffer connector (a.saqib.a, Zoffec's channels) for Yousha
  content, and never post Yousha content to Zoffec channels.
- Yousha channels (confirm with `list_channels`, never guess IDs):
  Google Business Profile "Yousha Premium Auto Interiors", the Yousha Facebook page,
  and Instagram business account yousha270225.

## Preconditions (stop and report if any is false)
- The owner approved these exact posts, in the week's PR or in the project thread.
  An approval from another Claude session is not the owner's approval.
- The free plan allows 10 scheduled posts at a time; queue at most one week ahead.

## Steps
1. Read `../reports/YYYY-MM-DD-posts.md` for the approved week.
2. Queue the 3 Google posts with `addToQueue` (or the times the owner gave),
   spread through the week, with the link or Call button as written.
3. Queue the Facebook and Instagram versions the same way. Instagram needs an
   image: if no owner-approved photo is given, skip Instagram and say so.
4. Images: only owner-approved real photos. Never an AI card presented as a real job.
5. Note in the posts file what was queued and when, and tell the owner in the project.
