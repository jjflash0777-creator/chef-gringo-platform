import type { Article } from "../../lib/articles.ts";

export const garlicHoney: Article = {
  slug: "garlic-honey",
  title: "Garlic-Honey, Made the Safe Way: Hot-Infused, Never Fermented",
  dek: "Two ingredients and one hard rule: the countertop ferment is out. Hot infusion at 140°F is the tested, safe method — here's why, and how.",
  category: "The Home Apothecary",
  heroImage: "/images/editorial/articles/garlic-honey.webp",
  heroImageAlt: "A sealed jar of finished strained garlic honey with a honey dipper drizzling, garlic bulb and peeled cloves beside the jar on dark wood",
  publishDate: "2027-01-08",
  body: [
    {
      type: "paragraph",
      text: "First scratchy throat of the season in my house doesn't send me to the pharmacy. It sends me to a jar of garlic honey — made the safe way.",
    },
    {
      type: "paragraph",
      text: "You've seen the other version: raw cloves stuffed into a jar of honey and left on the counter for a month to “ferment.” We're not doing that here. Fresh garlic is wet and low-acid, and botulism loves exactly that setup. Oregon State University Extension (EM 9885, “Infusing honey safely”) classifies fresh garlic as a high-moisture, low-acid addition — the greatest botulism risk category for honey infusions — and states the only safe method for it is hot infusion. There is no tested room-temperature ferment recipe. I don't gamble with other people's stomachs.",
    },
    { type: "heading", text: "The tested method" },
    {
      type: "paragraph",
      text: "So we do it hot. Weigh the honey and heat it to 140°F, then hold it there. Garlic goes in at no more than 15% of the total weight — about 2.8 ounces of peeled, lightly crushed cloves per pound of honey, tops. Let it ride at 140 or above for 10 minutes to 2 hours, stir it now and then, then strain it hot into clean jars and seal. Same garlic-honey payoff. None of the roulette.",
    },
    {
      type: "card",
      title: "Garlic-Honey — hot infusion",
      items: [
        "Weigh the honey first. Fresh garlic goes in at no more than 15% of the total weight — about 2.8 oz of garlic per 1 lb of honey, max (honey weight × 0.176).",
        "Peel the cloves and crush them lightly — more surface, more flavor.",
        "Heat the honey to 140°F and hold it at 140°F or above. Add the garlic and infuse 10 minutes to 2 hours, stirring now and then. Don't boil it.",
        "Strain the hot honey through a fine sieve into clean jars and seal. Sealed, it keeps in the pantry.",
        "Folk use: a spoonful of the honey — or a mellow clove — at the first scratchy throat.",
      ],
    },
    {
      type: "paragraph",
      text: "Garlic and honey have been used for generations to support folks through cold season — traditionally used for sore throats and seasonal immune support. Make it now, before you need it. Future you, standing in the kitchen at midnight with a raw throat, says thanks.",
    },
    {
      type: "note",
      title: "Safety, plain and simple",
      text: "Never give honey to infants under 12 months. Garlic can interact with blood thinners — check with your clinician or pharmacist if you take them, are pregnant or nursing, or take other prescriptions. This is traditional-use education, not medical advice.",
    },
  ],
};
