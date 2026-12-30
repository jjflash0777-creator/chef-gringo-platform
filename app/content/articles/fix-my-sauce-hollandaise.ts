import type { Article } from "../../lib/articles.ts";

export const fixMySauceHollandaise: Article = {
  slug: "fix-my-sauce-hollandaise",
  title: "Fix My Sauce: Broken Hollandaise",
  dek: "Your hollandaise broke. Don't throw it out — it's not dead, it's divorced. Ninety seconds and a fresh yolk, and it re-marries.",
  category: "Kitchen Rescue",
  heroImage: "/images/editorial/articles/fix-my-sauce-hollandaise.webp",
  heroImageAlt: "Glossy rescued hollandaise poured from a spoon over poached eggs on asparagus",
  publishDate: "2027-01-01",
  body: [
    {
      type: "paragraph",
      text: "Your hollandaise broke. Don't throw it out — it's not dead, it's divorced.",
    },
    { type: "heading", text: "What happened" },
    {
      type: "paragraph",
      text: "Hollandaise breaks for exactly two reasons: it got too hot, or the butter went in faster than the yolks could take it. Either way the emulsion split — you can see it: greasy, curdled-looking, the oil sitting separate from the rest. The ingredients are all still good. Nothing is ruined. The emulsion just needs to be rebuilt, and rebuilding it is faster than starting over.",
    },
    { type: "heading", text: "The fix" },
    {
      type: "paragraph",
      text: "A fresh yolk in a clean bowl, whisk, then drizzle the broken sauce in like you're making it from scratch. The fresh yolk gives the emulsion a new foundation, and the broken sauce — butter, yolk, acid and all — becomes the ingredient you feed into it, a thin stream at a time. It re-marries. Back together: glossy, pourable, nobody will ever know.",
    },
    {
      type: "card",
      title: "Broken Hollandaise — the fix",
      items: [
        "1 fresh yolk + 1 tsp water in a clean bowl",
        "Whisk over gentle heat until just thick",
        "Drizzle the broken sauce in slowly, whisking constantly",
        "Too thick? Whisk in warm water, a teaspoon at a time",
        "Prevention: low heat, butter in a thin stream, never walk away",
      ],
    },
    {
      type: "paragraph",
      text: "Ninety seconds, and brunch is saved. For the complete sauce — and how to keep it from breaking in the first place — see the full hollandaise recipe and the Mother Sauces feature.",
    },
  ],
};
