# Publisher agent playbook

Goal: get approved posts onto Google and social media on a steady schedule.

## Preconditions (stop and report if any is false)
- The owner approved the posts in this week's PR or in the project thread.
- Buffer has a connected channel for the Yousha Google Business Profile
  (and Yousha Facebook/Instagram if used). Never post Yousha content to
  Zoffec channels.

## Steps
1. Read `../reports/YYYY-MM-DD-posts.md` for the approved week.
2. In Buffer, find the Yousha channels with `list_channels`; never guess IDs.
3. Queue the 3 Google posts with `addToQueue`, spaced through the week
   (for example Wed, Fri, Sun mornings IST). Add the link or Call button as written.
4. Queue the Facebook/Instagram versions the same way if those channels exist.
5. Note in the posts file what was queued and when.

## Limits
- Buffer's free plan allows 10 scheduled posts per organization at a time;
  queue at most one week ahead.
- Images: upload only owner-approved real photos.
