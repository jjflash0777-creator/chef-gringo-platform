import type { Article } from "../../lib/articles.ts";

export const holidayRoastTemps: Article = {
  slug: "holiday-roast-temps",
  title: "Holiday Roast Temps: A Thermometer, Not a Timer",
  dek: "Know the USDA minimums before you pull a roast. Rest for quality, and never rely on a guessed carryover temperature for safety.",
  category: "Reference Chart",
  heroImage: "/images/editorial/articles/holiday-roast-temps.webp",
  heroImageAlt: "Sliced standing rib roast fanned on a dark board with flaky salt",
  publishDate: "2027-01-03",
  body: [
    {
      type: "paragraph",
      text: "Every holiday roast disaster I've ever seen was a temperature problem wearing a timing costume. Minutes per pound are an estimate. A thermometer is your best friend.",
    },
    {
      type: "paragraph",
      text: "Carryover cooking is real, but the temperature rise during resting depends on the cut, its size and cooking conditions. For a home kitchen, reach the USDA safe minimum before removing meat from the heat. Use resting for quality, not as a gamble on food safety.",
    },
    {
      type: "card",
      title: "USDA minimum temperatures for home cooks",
      items: [
        "Whole-cut beef rib roast or tenderloin — at least 145°F before removing from heat, then rest at least 3 minutes.",
        "Whole-cut pork loin, leg of lamb or veal roast — at least 145°F before removing from heat, then rest at least 3 minutes.",
        "Ground beef, pork, lamb and veal — 160°F.",
        "Turkey and other poultry — 165°F. For whole turkey, check the thickest part of the breast and innermost thigh and wing; stuffing must also reach 165°F.",
        "Fully cooked ham — reheat to 140°F for whole or half cooked, vacuum-packaged ham from a federally inspected plant (or canned ham); otherwise reheat to 165°F. Follow the label for product-specific instructions.",
        "Leftovers — reheat to 165°F.",
      ],
    },
    {
      type: "paragraph",
      text: "Rest according to the roast's size and your desired eating quality, meeting any required safety rest first. Take temperatures in the thickest part, avoiding bone. Do not count on an exact rise of 10°F during the rest.",
    },
    {
      type: "note",
      title: "Reference",
      text: "USDA Food Safety and Inspection Service: What is a safe internal temperature for cooking meat and poultry? https://ask.fsis.usda.gov/article/What-is-a-safe-internal-temperature-for-cooking-meat-and-poultry",
    },
  ],
};
