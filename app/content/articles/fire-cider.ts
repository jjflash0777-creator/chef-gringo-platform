import type { Article } from "../../lib/articles.ts";

export const fireCider: Article = {
  slug: "fire-cider",
  title: "Fire Cider: The Folk Tonic With a Kick",
  dek: "Garlic, onion, horseradish, ginger, and hot peppers drowned in raw apple cider vinegar for a month. No cooking — the vinegar does the work.",
  category: "The Home Apothecary",
  heroImage: "/images/editorial/articles/fire-cider.webp",
  heroImageAlt: "Garlic, onion, horseradish, fresh ginger, hot peppers, turmeric, and lemon laid out on the bench for fire cider",
  publishDate: "2027-01-02",
  body: [
    {
      type: "paragraph",
      text: "Cold season shows up and the whole house slows down. Pros reach for mise en place. Old-school herbalists reach for fire cider — and honestly, it's the same move: get your sharp stuff ready before you need it.",
    },
    {
      type: "paragraph",
      text: "Fire cider is a folk tonic that's been passed around farm kitchens for decades. Garlic, onion, horseradish, ginger, hot peppers, turmeric, and lemon, chopped rough and covered in raw apple cider vinegar for 3–4 weeks. No cooking. The vinegar does all the work — it pulls the heat and bite out of everything in that jar.",
    },
    { type: "heading", text: "The method" },
    {
      type: "list",
      ordered: true,
      items: [
        "Chop everything rough — garlic, onion, horseradish root, fresh ginger, hot peppers, turmeric, lemon, and herbs if you have them.",
        "Pack it into a jar and cover it completely with raw apple cider vinegar.",
        "Cap it with a plastic lid, or put a piece of parchment under a metal one — vinegar eats metal lids.",
        "Shake the jar every day or so. That infusion doesn't stir itself.",
        "After 3–4 weeks, strain it and stir in honey to taste.",
      ],
    },
    {
      type: "paragraph",
      text: "Traditionally used as a daily spoonful or a shot glass through cold season — or skip the shot and use it where a cook would: dressings, slaws, a splash to wake up a soup. It keeps in the fridge for months. Make a batch now and thank yourself later in the season.",
    },
    {
      type: "note",
      title: "Safety, plain and simple",
      text: "Never give honey to a baby under 12 months. This is traditional-use education, not medical advice. Herbs interact with medications — check with your clinician or pharmacist, especially if pregnant, nursing, or on prescriptions.",
    },
  ],
};
