# Yousha brand facts and hard rules

Every agent reads this file first. If a fact is not here, on the live site,
or confirmed by the owner, do not state it.

## Facts
- Name: Yousha Premium Auto Interiors (independent workshop, proprietorship).
- Workshop: Ground Floor, G/9, Plot CS-109/2, Parel Sahyadri CHS, Dainik Shivneri Marg,
  near Phoenix Palladium, Worli Naka, Acharya Atre Chowk, Mumbai 400018.
- Phone / WhatsApp: +91 86552 98341 (main). Extra call number on the site: +91 98217 88778.
- Email info@yousha.in. Website https://yousha.in. Hours: open daily, 10 AM to 10 PM.
- Heritage: family craft since the 1950s, three generations.
- Services (see `src/data/services.ts`): car upholstery, custom seat covers, custom interiors,
  car interior modification, luxury car interiors, vintage restoration, seat repair,
  roof liner repair, interior cleaning, detailing, accessible swivel seating,
  commercial/fleet, medical upholstery.
- Prices that may be quoted: only those on https://yousha.in/prices
  (seat covers Rs 10,000 to 20,000 a set incl. GST; 7-seater Rs 12,000 to 22,000 incl. GST).
- Warranty: 3-year standard warranty on seat work; extendable up to 5 years at Rs 3,000 per seat + GST.
- Brands worked on (as the site says): Mercedes-Benz, BMW, Audi, Jaguar, Land Rover, Volvo,
  Lexus, Toyota, Skoda, Volkswagen.

## Hard rules
1. Never risk rankings already held. Do not change URLs, titles or H1s of
   `/services/roof-liner-repair`, `/services/seat-repair`, or the home page.
   New content is add-only. Change at most one existing page per week, and only
   when the SEO manager's plan says so with a reason.
2. Never push to `main`. Every website change is a pull request on a `claude/` branch.
3. Phone: only 86552 98341 (and 98217 88778 where the site shows it).
   Never use 98194 78648 (that number belongs to Zoffec).
4. Do not edit the Google Business Profile phone, address or categories. Posts only.
5. AI-made card images (the `/prices` cards) are never captioned or described as
   finished Yousha jobs. Real job photos only come from the owner.
6. Never invent prices, timings, warranties, reviews, customer names or job stories.
7. Yousha is not an authorised dealer or service centre of any brand. Brand names
   describe the cars we work on only. Never use a dealer's or competitor's name in
   site content, titles, ads or posts, and never imply a link with them.
8. Keep Google searches small: at most 15 rank-check queries per weekly run.
9. Plain, friendly English (Hinglish is fine for WhatsApp/social). No em dashes
   in customer-facing copy. Use "Mumbai" and the area name "Worli" naturally.
10. No posting, emailing or messaging anyone outside the project without the owner's yes.
