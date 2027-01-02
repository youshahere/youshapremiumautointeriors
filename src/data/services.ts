import type { ImageKey } from "@/data/images";
import type { FAQ } from "@/data/content";
import {
  Accessibility,
  Armchair,
  CarFront,
  Crown,
  Hammer,
  Layers,
  type LucideIcon,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Truck,
  Wrench,
} from "lucide-react";

export type Service = {
  slug: string;
  image: ImageKey;
  navLabel: string;
  icon: LucideIcon;
  blurb: string;
  eyebrow: string;
  headline: string;
  intro: string[];
  itemsHeading: string;
  items: string[];
  closing?: string;
  badge?: string;
  disclaimer?: string;
  faqQuestions: string[];
  waMessage: string;
  seo: { title: string; description: string; keyword: string };
  /** Optional extra content blocks, shown after the main list. */
  sections?: ServiceSection[];
  /** Optional page-specific FAQs, added after the shared ones. */
  extraFaqs?: FAQ[];
};

export type ServiceSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  table?: { head: string[]; rows: string[][] };
  note?: string;
  /** Optional internal links shown under the section. */
  links?: { href: string; label: string }[];
};

export const services: Service[] = [
  {
    slug: "car-upholstery",
    image: "leather-interior",
    navLabel: "Premium Car Upholstery",
    icon: Armchair,
    blurb: "Seats, door pads, armrests and steering wheels, cut and stitched around your vehicle.",
    eyebrow: "Premium Car Upholstery",
    headline: "Car Upholstery in Mumbai, Customised Around Your Vehicle",
    intro: [
      "Yousha is a three-generation family upholstery workshop at Worli Naka, Mumbai. We re-upholster car seats, door pads, roof linings, armrests and steering wheels, and we build complete custom car interiors.",
      "Every car has its own seat geometry, its own bolsters, its own wear. We do not fit a generic cover and call it done. Each panel is measured, patterned and stitched around the vehicle it goes into.",
      "Most interiors wear out in more than one place at once: a torn driver's seat, a sagging roof, a peeling door pad. We handle all of it in the same workshop, so the colours, grain and stitching match across the cabin.",
    ],
    itemsHeading: "What we upholster",
    items: [
      "Premium seat upholstery",
      "Custom seat-cover manufacturing",
      "Leather and leatherette interiors",
      "Fabric upholstery",
      "Perforated and quilted patterns",
      "Dual-tone designs",
      "Seat cushioning and foam restoration",
      "Seat reshaping",
      "Door-pad upholstery",
      "Armrest upholstery",
      "Centre-console finishing",
      "Steering-wheel wrapping",
      "Gear-knob and trim finishing",
    ],
    closing: "Comfort you can feel. Finish you can see.",
    sections: [
      {
        heading: "Complete car interior work under one roof",
        bullets: [
          { label: "Seat upholstery", text: "leatherette or fabric, plain, quilted, perforated or dual-tone." },
          { label: "Custom seat covers", text: "made-to-fit covers in 17 designs and 55 colours." },
          { label: "Seat foam and cushion restoration", text: "collapsed foam rebuilt and seats reshaped." },
          { label: "Door pad upholstery", text: "door panels, door walls, handles and armrests." },
          { label: "Roof lining (headliner)", text: "sagging roof liners replaced, with pillars and sunroof surrounds." },
          { label: "Finishing", text: "centre console, armrest, gear-knob and steering-wheel wrapping." },
        ],
        links: [
          { href: "/services/car-seat-covers", label: "Car seat covers" },
          { href: "/services/roof-liner-repair", label: "Roof liner repair" },
        ],
      },
      {
        heading: "Leatherette or fabric?",
        table: {
          head: ["Material", "Look and feel", "Good for"],
          rows: [
            ["Composite leather (leatherette)", "Leather look, easy to wipe, 0.9 to 1.2 mm", "Most family cars, SUVs, premium cars and fleets"],
            ["Fabric", "Breathable and soft, cooler in summer", "Daily drivers and cars with factory-fabric seats"],
          ],
        },
        note: "You can see and touch every material and colour at our workshop before you decide, or ask for photos on WhatsApp.",
      },
      {
        heading: "Repair, re-upholster or re-cover?",
        paragraphs: [
          "We inspect first and tell you plainly what your car needs. A single torn panel can often be repaired on its own. A seat with worn foam needs the cushion rebuilt before new upholstery goes on. If you only want a fresh look over sound seats, a custom seat cover is the most affordable option.",
        ],
        links: [
          { href: "/services/seat-repair", label: "Seat repair and restoration" },
          { href: "/services/car-seat-covers", label: "Custom seat covers" },
        ],
      },
      {
        heading: "Car upholstery prices in Mumbai",
        paragraphs: [
          "The price depends on the car, the material and how many seats and panels are done. Send us your car model and a few photos of the interior on WhatsApp and we will reply with a quote. Custom seat covers alone usually cost ₹10,000 to ₹20,000 a set, including GST.",
        ],
      },
      {
        heading: "Cars we work on",
        paragraphs: [
          "Hatchbacks, sedans, SUVs and MUVs from Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Honda and Kia, and premium cars from BMW, Mercedes-Benz, Audi, Jaguar, Land Rover and MINI. We also restore classic and vintage interiors.",
          "Planning to change the whole look of the cabin, not just repair it? See car interior modification.",
        ],
        links: [
          { href: "/services/car-interior-modification", label: "Car interior modification" },
          { href: "/services/luxury-car-interiors", label: "Luxury and premium car interiors" },
        ],
      },
      {
        heading: "Why car owners in Mumbai choose Yousha",
        bullets: [
          { text: "Family upholsterers since the 1950s: Noor Bhai “Seatwale”, then Sajid Akhter, now Yousha." },
          { text: "Everything is cut and stitched in our own Worli workshop." },
          { text: "Honest advice: we repair where repair is enough." },
          { text: "Private cars as well as dealers, travel companies and fleets." },
        ],
      },
      {
        heading: "Visit our workshop in Worli",
        paragraphs: [
          "Ground Floor, G/9, Plot CS-109/2, Parel Sahyadri CHS, Dainik Shivneri Marg, near Phoenix Palladium, Worli Naka, Mumbai 400018. A short drive from Lower Parel, Prabhadevi, Dadar, Mahalaxmi, Byculla, Bandra and South Mumbai.",
        ],
      },
    ],
    disclaimer:
      "Yousha Premium Auto Interiors is an independent workshop. It is not an authorised dealer, service centre or affiliate of any vehicle manufacturer. Brand names are used only to describe the vehicles we work on.",
    faqQuestions: [
      "Can you customise a seat design based on my requirement?",
      "Can you repair only one damaged section?",
    ],
    extraFaqs: [
      { q: "Do you do the full car interior in one go?", a: "Yes. Seats, door pads, roof lining and trims can be done together, so everything matches." },
      { q: "Can I see materials before choosing?", a: "Yes. Visit our Worli workshop to see the swatches, or ask for photos on WhatsApp." },
      { q: "How much does car upholstery cost in Mumbai?", a: "It depends on the car, the material and how much of the interior is done. Send your car model and photos on WhatsApp for a quote. Custom seat covers usually cost ₹10,000 to ₹20,000 a set, including GST." },
      { q: "Do you work with dealers and fleets?", a: "Yes. Besides private owners, we work for dealers, travel companies and fleet owners. See our commercial and fleet solutions page." },
    ],
    waMessage: "Hi Yousha, I'm interested in premium car upholstery.",
    seo: {
      title: "Car Upholstery in Mumbai: Premium Seats & Door Pads | Yousha",
      description:
        "Car upholstery and car interior work in Mumbai: seats, door pads, roof lining, armrests and steering wraps, made in our Worli workshop since the 1950s.",
      keyword: "Car upholstery Mumbai",
    },
  },
  {
    slug: "car-seat-covers",
    image: "leather-interior",
    navLabel: "Custom Car Seat Covers",
    icon: CarFront,
    blurb: "Made-to-fit seat covers in 17 designs and 55 colours, cut to your car's own seats.",
    eyebrow: "Custom Car Seat Covers",
    headline: "Car Seat Covers in Mumbai, Made for Your Car",
    intro: [
      "Every Yousha seat cover is cut to the pattern of your own car's seats and stitched in our workshop at Worli Naka, Mumbai. No universal covers, no loose fit. Choose a design, a material and your colours, and we measure, make and fit the set for you.",
      "A universal cover is made to roughly fit thousands of cars, so it bunches at the bolsters and slides when you get in. Our covers are patterned on your car's make, model and year, with proper cut-outs for headrests, seat belts, levers and airbag seams, so the seats look and work as they should.",
      "Three generations of upholstery work stand behind every set. Our family has been making car seats in Mumbai since the 1950s.",
    ],
    itemsHeading: "Custom-fit seat covers, not universal covers",
    items: [
      "Cut to your car's own seat pattern",
      "17 designs, from classic to sport",
      "55 colours, single or multi-tone",
      "Three premium leatherette grades",
      "Bonded foam padding, 8 to 15 mm",
      "Imported nylon thread, machine stitched",
      "Cut-outs for headrests, belts and levers",
      "Openings around side-airbag seams",
      "Front and rear seats, row by row for 7-seaters",
      "Measured and fitted at our Worli workshop",
    ],
    closing: "Seats that look like they came from the factory.",
    sections: [
      {
        heading: "Choose your design",
        paragraphs: [
          "Our seat cover book has 17 designs, from quiet single-colour seats to bold two-tone and sport styles. Every design can be made in any of our materials and colours.",
        ],
        bullets: [
          { label: "Simple and classic (YS-01 to YS-06)", text: "single-colour seats with gathered or pleated panels, or a light touch of contrast piping. Best for a clean, factory-fresh cabin." },
          { label: "Two-tone (YS-07 to YS-12)", text: "contrast wings, stripes, H-bands and pleated inserts that add depth without looking loud." },
          { label: "Bold and sport (YS-13 to YS-17)", text: "strong contrast frames, centre channels and sport piping." },
          { label: "Your own design", text: "share a photo or an idea and we will make it for your car." },
        ],
      },
      {
        heading: "Choose your material",
        table: {
          head: ["Material", "Thickness and finish", "Colours", "Best for"],
          rows: [
            ["Napa Soft", "1.1 to 1.2 mm, smooth soft-touch finish", "15", "Sedans and SUVs where you want a factory-leather look"],
            ["Luxe Grain", "1.1 to 1.2 mm, deep grain, cotton-felt backing", "20", "Mumbai summers and long drives: the felt backing helps keep the seat cooler"],
            ["Daily Tuff", "0.9 to 1.0 mm, firm tight grain", "20", "Daily drivers, family cars, taxis and fleets that need the most wear resistance"],
          ],
        },
        note: "All three are composite leather (premium leatherette) with a printed grain. Colours on screen are a guide, so see the physical swatches at our workshop before you order.",
      },
      {
        heading: "How ordering works",
        bullets: [
          { label: "Design", text: "pick a style code from our book, or bring your own idea." },
          { label: "Material", text: "choose Napa Soft, Luxe Grain or Daily Tuff." },
          { label: "Colours", text: "one colour, or two or three for the body, centre and accents." },
          { label: "Measure and fit", text: "we measure your car, make the set and fit it at our workshop." },
        ],
      },
      {
        heading: "Seat cover prices in Mumbai",
        paragraphs: [
          "A full set of Yousha custom seat covers usually costs between ₹10,000 and ₹20,000, including GST. For 7-seaters it is ₹2,000 more: ₹12,000 to ₹22,000, including GST. The exact price depends on the car, the design and the material. Send us your car model and a photo of your seats on WhatsApp and we will reply with an exact quote.",
        ],
      },
      {
        heading: "Cars we make seat covers for",
        paragraphs: [
          "Hatchbacks, sedans, SUVs, MUVs and luxury cars, including Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Honda, Kia, MG, Skoda, Volkswagen, BMW, Mercedes-Benz and Audi. Seven-seaters and vans are measured row by row.",
          "If the seat foam has collapsed or the original upholstery is torn, a cover alone will not fix it. See seat repair and restoration, or full car upholstery, where we re-cover the seat itself.",
        ],
      },
      {
        heading: "Visit our Worli workshop",
        paragraphs: [
          "Ground Floor, G/9, Plot CS-109/2, Parel Sahyadri CHS, Dainik Shivneri Marg, near Phoenix Palladium, Worli Naka, Mumbai 400018. Easy to reach from Lower Parel, Prabhadevi, Dadar, Mahalaxmi, Byculla, Bandra and South Mumbai.",
        ],
      },
    ],
    disclaimer:
      "Yousha Premium Auto Interiors is an independent workshop. It is not an authorised dealer, service centre or affiliate of any vehicle manufacturer. Brand names are used only to describe the vehicles we make seat covers for.",
    faqQuestions: [],
    extraFaqs: [
      { q: "How much do custom car seat covers cost in Mumbai?", a: "A full set usually costs between ₹10,000 and ₹20,000 including GST, depending on the car, the design and the material. 7-seaters cost ₹2,000 more (₹12,000 to ₹22,000 incl. GST). Send us your car model on WhatsApp for an exact quote." },
      { q: "Are your seat covers custom-made or universal?", a: "Custom-made. Every set is cut to the seat pattern of your car's make, model and year." },
      { q: "Which seat cover material is best for Mumbai weather?", a: "Luxe Grain has a cotton-felt backing that helps keep the seat cooler on hot days. Daily Tuff is the toughest for heavy daily use." },
      { q: "Will seat covers affect my side airbags?", a: "Our covers have cut-outs and openings around airbag seams so the cover does not block them. Tell us if your seats have side airbags when you book." },
      { q: "Can I mix colours?", a: "Yes. Every design can be made in one, two or three colours from our 55 shades." },
      { q: "How do I clean them?", a: "Wipe weekly with a soft damp cloth and mild soap. Avoid petrol, thinners and strong solvents." },
      { q: "Do you fit the covers?", a: "Yes. We measure and fit every set at our workshop in Worli." },
    ],
    waMessage: "Hi Yousha, I'd like custom seat covers for my car.",
    seo: {
      title: "Custom Car Seat Covers in Mumbai, Made to Fit | Yousha",
      description:
        "Custom-fit car seat covers made in our Worli, Mumbai workshop, ₹10,000 to ₹20,000 a set incl. GST. 17 designs, 55 colours, cut to your car's seats.",
      keyword: "Car seat covers Mumbai",
    },
  },
  {
    slug: "custom-interiors",
    image: "vintage-tufted",
    navLabel: "Custom Car Interiors",
    icon: Scissors,
    blurb: "Materials, stitching, quilting and colour, chosen by you and built to order.",
    eyebrow: "Custom Car Interiors",
    headline: "Designed Around You.",
    intro: [
      "A custom interior starts with a conversation, not a catalogue. We look at how you use the car, what you want to feel when you sit in it, and what the vehicle can carry off.",
      "From there, materials, textures, stitching and cushioning are specified for you alone.",
    ],
    itemsHeading: "What you can customise",
    items: [
      "Materials",
      "Custom stitching",
      "Diamond quilting",
      "Perforated finishes",
      "Contrast piping",
      "Embossed designs",
      "Comfort padding",
      "Colour combinations",
      "Factory-style restoration",
      "Personalised design concepts",
    ],
    closing: "Tell us the feeling you want. We will build the interior around it.",
    faqQuestions: ["Can you customise a seat design based on my requirement?"],
    waMessage: "Hi Yousha, I'd like a custom car interior. Can we talk?",
    seo: {
      title: "Custom Leather Car Seats & Interiors Mumbai | Yousha",
      description:
        "Custom car interiors in Mumbai: choose materials, diamond quilting, perforation, contrast piping and colour combinations. Custom leather car seats made to order.",
      keyword: "Custom leather car seats Mumbai",
    },
  },
  {
    slug: "car-interior-modification",
    image: "vintage-tufted",
    navLabel: "Car Interior Modification",
    icon: Sparkles,
    blurb: "A new look for the whole cabin: seats, door pads, roof lining and trims in one matching design.",
    eyebrow: "Car Interior Modification",
    headline: "Car Interior Modification in Mumbai",
    intro: [
      "Turn a standard cabin into the interior you actually want. At our Worli Naka workshop we redesign and re-trim car interiors: seats, door pads, roof lining, steering wheel, armrests and console, in one matching design.",
      "If you drive a premium car abroad or in the family and want the same look and comfort in the car you keep in Mumbai, we can help. We bring those details to family SUVs, MUVs and sedans, not only to luxury cars.",
      "Three generations of upholstery work stand behind every interior. Our family has been making car seats in Mumbai since the 1950s.",
    ],
    itemsHeading: "What an interior modification can include",
    items: [
      "Seats re-upholstered in a new design",
      "Diamond and quilted stitching",
      "Perforated inserts",
      "Dual-tone colours and contrast piping",
      "Door pads and armrests re-trimmed to match",
      "Roof lining in a new colour or fabric",
      "Steering-wheel wrapping",
      "Console and gear-knob finishing",
      "Seat foam rebuilt for comfort",
      "Made-to-fit seat covers as a lighter option",
    ],
    closing: "One design, carried through the whole cabin.",
    sections: [
      {
        heading: "Custom car interiors, designed with you",
        paragraphs: [
          "Every modification starts with a conversation, not a catalogue. Tell us how you use the car and the look you want, or show us a photo of an interior you like. We suggest what suits the car and its seats.",
          "You choose the materials, colours, stitching and quilting. See the physical swatches at our workshop, or ask for photos on WhatsApp, before anything is cut.",
        ],
        links: [
          { href: "/services/custom-interiors", label: "Custom interior design options" },
          { href: "/services/car-upholstery", label: "Car upholstery" },
        ],
      },
      {
        heading: "A luxury interior feel, in the car you drive here",
        paragraphs: [
          "Premium cars set the standard: tight, even stitching, panels that line up, padding that feels soft but holds its shape. We bring those details to hatchbacks, sedans, SUVs and MUVs such as the Tata Hexa and Safari, Toyota Innova Crysta and Fortuner, and Mahindra XUV700.",
          "For Mercedes-Benz, BMW, Audi and other premium cars, see our luxury and premium vehicle interiors page.",
        ],
        links: [{ href: "/services/luxury-car-interiors", label: "Luxury and premium car interiors" }],
      },
      {
        heading: "Restoration first, where the car needs it",
        paragraphs: [
          "In an older car, modification often starts with restoration: collapsed foam rebuilt, torn upholstery replaced, a sagging roof lining renewed and worn trims refinished. Classic and vintage cars are restored with respect for the original design.",
        ],
        links: [
          { href: "/services/seat-repair", label: "Seat repair" },
          { href: "/services/roof-liner-repair", label: "Roof liner repair" },
          { href: "/services/vintage-car-restoration", label: "Classic and vintage restoration" },
        ],
      },
      {
        heading: "Living outside India? Plan it on WhatsApp",
        paragraphs: [
          "If you work in the Gulf or elsewhere and keep a car in Mumbai, you can plan the whole interior from where you are.",
        ],
        bullets: [
          { label: "Share", text: "send photos of your car's interior and the look you want on WhatsApp at +91 86552 98341." },
          { label: "Design and quote", text: "we reply with design suggestions, material and colour photos, and a written quote." },
          { label: "Timing", text: "tell us your travel dates and we plan the work around your visit home." },
        ],
      },
      {
        heading: "Car interior modification prices",
        paragraphs: [
          "The price depends on the car and how much of the cabin changes. Send us your car model and a few photos on WhatsApp for a quote. Custom seat covers alone usually cost ₹10,000 to ₹20,000 a set, including GST.",
        ],
      },
      {
        heading: "Visit our Worli workshop",
        paragraphs: [
          "Ground Floor, G/9, Plot CS-109/2, Parel Sahyadri CHS, Dainik Shivneri Marg, near Phoenix Palladium, Worli Naka, Mumbai 400018. Easy to reach from Lower Parel, Prabhadevi, Dadar, Mahalaxmi, Byculla, Bandra and South Mumbai.",
        ],
      },
    ],
    disclaimer:
      "Yousha Premium Auto Interiors is an independent workshop. It is not an authorised dealer, service centre or affiliate of any vehicle manufacturer. Brand and model names are used only to describe the vehicles we work on.",
    faqQuestions: ["Can you customise a seat design based on my requirement?"],
    extraFaqs: [
      { q: "What does car interior modification include?", a: "Anything from new seat upholstery to a full cabin: seats, door pads, roof lining, steering wheel, armrests and console, done in one matching design." },
      { q: "Can you make a family SUV feel like a luxury car inside?", a: "We can give it luxury-style details: quilted or perforated seats, dual-tone colours, contrast stitching, matching door pads and a fresh roof lining. Show us an interior you like as a reference." },
      { q: "I live outside India. Can I plan the work remotely?", a: "Yes. Send photos and your ideas on WhatsApp at +91 86552 98341. We reply with design suggestions and a quote, and plan the work around your travel dates." },
      { q: "Do I have to change everything at once?", a: "No. You can start with the seats and add door pads, roof lining or the steering wheel later in the same design." },
    ],
    waMessage: "Hi Yousha, I'd like to modify my car's interior. Can we talk?",
    seo: {
      title: "Car Interior Modification in Mumbai | Custom Interiors | Yousha",
      description:
        "Car interior modification in Mumbai: seats, door pads, roof lining and trims in one matching design, made in our Worli workshop. Planned on WhatsApp from abroad.",
      keyword: "Car interior modification Mumbai",
    },
  },
  {
    slug: "luxury-car-interiors",
    image: "jaguar-etype",
    navLabel: "Luxury & Premium Vehicle Interiors",
    icon: Crown,
    blurb: "Specialised care for premium cars, from leather restoration to full upholstery replacement.",
    eyebrow: "Luxury & Premium Vehicle Interiors",
    headline: "Specialised Care for Premium Cars.",
    intro: [
      "Premium cars are unforgiving. Leather grades, stitch patterns and panel fitment are all judged by eye and by hand every time you get in.",
      "Our workshop has experience working on interiors across models from brands such as Mercedes-Benz, BMW, Audi, Jaguar, Land Rover, Volvo, Lexus, Toyota, Škoda and Volkswagen.",
    ],
    itemsHeading: "Luxury interior services",
    items: [
      "Seat leather restoration",
      "Upholstery replacement",
      "Roof-liner replacement",
      "Sagging roof repair",
      "Door-panel upholstery",
      "Interior leather repair",
      "Seat cushioning restoration",
      "Interior trim refurbishment",
      "Steering and console upholstery",
      "Custom comfort enhancement",
    ],
    closing: "We restore comfort without losing the character the car left the factory with.",
    badge: "Experience with premium marques",
    disclaimer:
      "Yousha Premium Auto Interiors is an independent workshop. It is not an authorised dealer, service centre or affiliate of any vehicle manufacturer. Brand names are used only to describe the vehicles we have worked on. All trademarks belong to their respective owners.",
    faqQuestions: ["Do you work on luxury cars?", "Can you repair only one damaged section?"],
    waMessage: "Hi Yousha, I have a premium car that needs interior work.",
    seo: {
      title: "Luxury Car Upholstery Mumbai | BMW, Mercedes Interior Repair | Yousha",
      description:
        "Luxury car upholstery and interior repair in Mumbai. Experience with Mercedes-Benz, BMW, Audi, Jaguar, Land Rover, Volvo and Lexus interiors: leather restoration, roof-liner and trim work.",
      keyword: "Luxury car upholstery Mumbai",
    },
  },
  {
    slug: "vintage-car-restoration",
    image: "vintage-sedan",
    navLabel: "Classic & Vintage Restoration",
    icon: Hammer,
    blurb: "Period-correct interiors rebuilt with respect for the original.",
    eyebrow: "Classic & Vintage Car Restoration",
    headline: "Respecting the Original Character.",
    intro: [
      "A vintage interior is not a problem to be modernised. It is a period document. The pattern of the pleats, the weight of the cloth, the shape of the seat all belong to the car.",
      "This is heritage work, not mass-production. It is the trade our family has practised since the 1950s, applied to cars that deserve it.",
    ],
    itemsHeading: "Restoration work",
    items: [
      "Vintage seat restoration",
      "Classic upholstery recreation",
      "Foam and cushioning rebuild",
      "Roof-liner restoration",
      "Door-panel restoration",
      "Carpet and trim work",
      "Custom material matching",
      "Interior refurbishment",
    ],
    closing: "Bespoke automotive interiors since the 1950s.",
    faqQuestions: ["Do you restore vintage-car interiors?"],
    waMessage: "Hi Yousha, I have a classic car that needs interior restoration.",
    seo: {
      title: "Vintage & Classic Car Interior Restoration Mumbai | Yousha",
      description:
        "Classic and vintage car upholstery restoration in Mumbai: seat restoration, period upholstery recreation, foam rebuild, roof-liner and trim work by a heritage family workshop.",
      keyword: "Classic car interior restoration Mumbai",
    },
  },
  {
    slug: "seat-repair",
    image: "vintage-tan-sunlit",
    navLabel: "Seat Repair & Restoration",
    icon: Wrench,
    blurb: "Repair before you replace. Honest advice on what your seat actually needs.",
    eyebrow: "Seat Repair & Restoration",
    headline: "Repair Before You Replace.",
    intro: [
      "Not every worn seat needs a new one. We inspect first, then tell you plainly whether repair, restoration or replacement makes sense.",
      "Where it is technically practical, we repair only the section that is damaged and leave the rest as it is.",
    ],
    itemsHeading: "Damage we repair",
    items: [
      "Torn upholstery",
      "Cracked leather",
      "Damaged stitching",
      "Worn surfaces",
      "Collapsed cushioning",
      "Uneven foam",
      "Damaged bolsters",
      "Seat base restoration",
      "Headrest upholstery",
      "Armrest repair",
      "Interior trim damage",
    ],
    closing: "Send us a photo on WhatsApp and we will tell you what we see.",
    faqQuestions: ["Can you repair only one damaged section?"],
    waMessage: "Hi Yousha, my car seat needs repair. Can I send photos?",
    seo: {
      title: "Car Seat Repair Mumbai | Leather & Foam Restoration | Yousha",
      description:
        "Car seat repair in Mumbai: torn upholstery, cracked leather, collapsed cushioning, damaged bolsters and stitching. Inspection first, repair before replace.",
      keyword: "Car seat repair Mumbai",
    },
  },
  {
    slug: "roof-liner-repair",
    image: "mercedes-dash",
    navLabel: "Roof Liner & Fabric Repair",
    icon: Layers,
    blurb: "Sagging roof liners, pillar fabric and door fabric brought back to factory-fresh.",
    eyebrow: "Roof Liner & Interior Fabric Repair",
    headline: "Bring Back the Factory-Fresh Interior.",
    intro: [
      "A sagging roof liner is one of the most common and most visible signs of an ageing interior. The adhesive fails, the foam backing perishes and the fabric drops.",
      "We replace the liner and the fabric around it properly, so it stays where it should.",
    ],
    itemsHeading: "Roof and fabric work",
    items: [
      "Sagging roof-liner replacement",
      "Roof-fabric replacement",
      "Pillar upholstery",
      "Sunroof surrounding fabric work",
      "Door-fabric replacement",
      "Interior fabric restoration",
    ],
    closing: "Look up again without wincing.",
    sections: [
      {
        heading: "Roof lining, top fabric or headliner: the same job",
        paragraphs: [
          "Car owners call it many names: roof lining, roof liner, headliner, top fabric or ceiling cloth. It is the fabric-covered board above your head. When its glue gives up in Mumbai's heat and humidity, the fabric loosens, bubbles and finally sags onto your head.",
          "Many people simply search for \"car ki chhat ka kapda\", \"gaadi ki chhat ka kapda latak gaya\", \"car ka upar ka kapda\" or \"car ceiling kapda repair\". In Hindi that is कार की छत का कपड़ा, or गाड़ी की छत का कपड़ा बदलना. Whatever you call it, if the cloth above your head is loose, bubbling or hanging down, this is the job we do.",
          "Re-gluing the old fabric or pinning it up does not last. We take the roof board out, scrape off the perished foam, and fit fresh fabric with heat-resistant adhesive, so the finish is smooth and close to showroom condition again.",
        ],
      },
      {
        heading: "Roof lining for luxury and premium cars",
        paragraphs: [
          "Premium cars need extra care: grab handles, reading lights, sunroof frames, airbag pillars and roof sensors all have to come out and go back exactly as they were. We work on roof linings of Mercedes-Benz, BMW, Audi, Volkswagen, Skoda, Jaguar, Land Rover and Range Rover, MINI, Volvo, Lexus, Porsche, Toyota Land Cruiser and Jeep cars, as well as everyday hatchbacks, sedans and SUVs.",
          "Sunroof and panoramic-roof cars are a common request, because the fabric around the opening is usually the first part to sag. We match the fabric colour and texture to the rest of the cabin.",
        ],
        bullets: [
          { label: "Mercedes-Benz", text: "roof lining for sedans and SUVs such as the C-Class, E-Class, S-Class, GLA, GLC and GLE, including sunroof surrounds." },
          { label: "BMW and Audi", text: "headliner replacement for models such as the 3, 5 and 7 Series, X1, X3 and X5, and Audi A4, A6, Q3, Q5 and Q7." },
          { label: "Jeep Compass and SUVs", text: "sagging top fabric replacement for the Jeep Compass, Meridian and Wrangler, and similar SUVs." },
          { label: "Jaguar, Land Rover and Volvo", text: "roof liner work for cars such as the Jaguar XE and XF, Range Rover Evoque, Discovery Sport and Volvo XC60." },
          { label: "Skoda and Volkswagen", text: "roof lining for the Skoda Octavia, Superb, Kodiaq, Kushaq and Slavia, and Volkswagen cars such as the Passat, Tiguan, Virtus and Taigun." },
          { label: "Toyota Land Cruiser and big SUVs", text: "large-roof headliner replacement for the Land Cruiser, Land Cruiser Prado, Fortuner and similar SUVs, where the wide fabric panel needs careful fitting." },
        ],
        links: [
          { href: "/services/luxury-car-interiors", label: "Luxury and premium car interiors" },
        ],
      },
      {
        heading: "How long it takes and what it costs",
        paragraphs: [
          "A roof lining replacement usually takes about 2 days at our Worli workshop. Pickup and drop can be arranged.",
          "The cost depends on the car, the roof size, whether it has a sunroof, and the fabric you choose. Send your car model and a photo of the roof on WhatsApp and we will reply with a quote.",
        ],
      },
    ],
    disclaimer:
      "Yousha Premium Auto Interiors is an independent workshop. It is not an authorised dealer, service centre or affiliate of any vehicle manufacturer. Brand names are used only to describe the vehicles we work on.",
    faqQuestions: ["Do you work on luxury cars?"],
    extraFaqs: [
      { q: "Is top fabric replacement the same as roof lining repair?", a: "Yes. Top fabric, ceiling cloth, roof liner and headliner all mean the fabric on the inside of your car's roof. We replace it with new fabric and adhesive." },
      { q: "Car ki chhat ka kapda latak gaya hai. Kya aap theek karte hain?", a: "Haan. Car ki chhat ka kapda (roof lining) hum naye kapde aur garmi sehne wale glue ke saath badalte hain, Worli workshop par. Roof ki photo WhatsApp par bhejiye, hum quote de denge." },
      { q: "Do you do Mercedes-Benz roof lining in Mumbai?", a: "Yes. We replace sagging roof linings in Mercedes-Benz, BMW, Audi, Jaguar, Land Rover, Skoda, Toyota Land Cruiser and other premium cars, including cars with sunroofs, at our Worli workshop." },
      { q: "Can you replace the sagging roof fabric in a Jeep Compass?", a: "Yes. Send a photo of the roof on WhatsApp and we will tell you what it needs and give you a quote." },
      { q: "How long does roof lining replacement take?", a: "Usually about 2 days. Pickup and drop can be arranged." },
      { q: "How much does car roof lining replacement cost?", a: "It depends on the car, roof size, sunroof and fabric. Send your car model and a roof photo on WhatsApp for a quote." },
    ],
    waMessage: "Hi Yousha, my car's roof liner is sagging. Can you help?",
    seo: {
      title: "Car Roof Liner Repair & Replacement Mumbai | Yousha",
      description:
        "Sagging car roof liner repair and replacement in Mumbai: roof fabric, pillar upholstery, sunroof surround and door-fabric replacement for all vehicles.",
      keyword: "Car roof liner repair Mumbai",
    },
  },
  {
    slug: "interior-cleaning",
    image: "daytime-dash",
    navLabel: "Car Interior Cleaning",
    icon: Sparkles,
    blurb: "Professional interior care, at our workshop or at your doorstep where available.",
    eyebrow: "Car Interior Cleaning",
    headline: "Professional Interior Care at Your Doorstep.",
    intro: [
      "Seats, carpets, roof, door pads and dashboard: cleaned properly, with the right method for each material.",
      "Doorstep service is available for selected services, subject to service availability in your area. Ask us on WhatsApp to confirm.",
    ],
    itemsHeading: "What we clean",
    items: [
      "Seat cleaning",
      "Vacuuming",
      "Carpet cleaning",
      "Roof cleaning",
      "Door-pad cleaning",
      "Dashboard cleaning",
      "Interior detailing",
      "Leather cleaning and conditioning",
    ],
    closing: "Convenient. Professional. Delivered to your doorstep.",
    badge: "Doorstep — subject to availability",
    faqQuestions: ["Do you provide doorstep services?"],
    waMessage: "Hi Yousha, I'd like to know about interior cleaning at my doorstep.",
    seo: {
      title: "Car Interior Cleaning Mumbai | Doorstep Service | Yousha",
      description:
        "Professional car interior cleaning in Mumbai: seat, carpet, roof, door-pad and dashboard cleaning, leather conditioning. Doorstep service for selected work, subject to availability.",
      keyword: "Car interior cleaning Mumbai",
    },
  },
  {
    slug: "detailing",
    image: "bmw-wheel",
    navLabel: "Vehicle Detailing & Protection",
    icon: ShieldCheck,
    blurb: "Planned complementary service: coatings, polishing and protection packages.",
    eyebrow: "Vehicle Detailing & Protection",
    headline: "Finishing Touches, Protected.",
    intro: [
      "Yousha also plans to provide selected detailing and protection services alongside interior work, so a finished interior can stay that way.",
      "Availability may vary by vehicle condition and location. Ask us before you plan around it.",
    ],
    itemsHeading: "Planned detailing services",
    items: [
      "Teflon coating",
      "Exterior polishing",
      "Interior detailing",
      "Leather conditioning",
      "Plastic and trim restoration",
      "Paint enhancement",
      "Basic protection packages",
    ],
    closing: "Ask us about availability for your vehicle.",
    badge: "Ask us about availability",
    faqQuestions: ["Do you provide doorstep services?"],
    waMessage: "Hi Yousha, I'd like to ask about detailing and protection availability.",
    seo: {
      title: "Car Detailing & Protection | Yousha Premium Auto Interiors Mumbai",
      description:
        "Planned complementary detailing and protection services from Yousha, Mumbai: Teflon coating, polishing, leather conditioning and trim restoration. Availability varies.",
      keyword: "Car detailing Mumbai",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export type SpecialistLink = {
  href: string;
  navLabel: string;
  blurb: string;
  icon: LucideIcon;
};

export const specialistLinks: SpecialistLink[] = [
  {
    href: "/accessible-seating",
    navLabel: "Accessible Mobility Solutions",
    blurb: "Swivel seats, transfer-friendly seating and custom mobility projects, evaluated per person.",
    icon: Accessibility,
  },
  {
    href: "/commercial-solutions",
    navLabel: "Commercial & Fleet Solutions",
    blurb: "Premium interiors for travel companies, hotels, chauffeur services and corporate fleets.",
    icon: Truck,
  },
  {
    href: "/medical-upholstery",
    navLabel: "Medical & Special-Purpose Upholstery",
    blurb: "Examination tables, therapy couches and patient seating, upholstered to your dimensions.",
    icon: Stethoscope,
  },
];
