import type { Article } from "../../lib/articles.ts";

export const primeRib: Article = {
  slug: "prime-rib-step-by-step",
  title: "Holiday Prime Rib, Step by Step",
  dek: "Prime rib that eats like a steakhouse — and the only special equipment is a thermometer. Dry brine, low oven, rest, blast. Five moves.",
  category: "Recipes",
  heroImage: "/images/editorial/articles/prime-rib.webp",
  heroImageAlt: "Sliced medium-rare prime rib fanned on a dark board, dark crust, flaky salt, rosemary",
  publishDate: "2027-01-09",
  body: [
    {
      type: "paragraph",
      text: "Prime rib is the most expensive thing most home cooks make all year, and most of them cook it by vibes and a minutes-per-pound chart from 1974. Don't. Dry brine, low oven, thermometer, rest, blast. Five moves, steakhouse result.",
    },
    {
      type: "card",
      title: "Prime Rib — the recipe (serves 6–8)",
      items: [
        "1 standing rib roast, 3 ribs (about 7–8 lb), bones frenched or not — dealer's choice",
        "Kosher salt: 1 tsp per pound",
        "2 tbsp coarse black pepper, 1 tbsp garlic powder, 2 tsp smoked paprika",
        "4 tbsp softened butter with 2 cloves grated garlic + 1 tbsp chopped rosemary/thyme",
      ],
    },
    { type: "heading", text: "The method" },
    {
      type: "list",
      ordered: true,
      items: [
        "Salt it 24–48 hours ahead and leave it uncovered in the fridge. That's the dry brine — dry surface in, crust out.",
        "Out of the fridge 2 hours before cooking. Rub with the herb butter and spices.",
        "Roast at 250°F until 120°F internal — about 3½–4 hours. This is a patience cook; the oven does the work.",
        "Rest 30 minutes, tented.",
        "Blast at 500°F for 8–10 minutes to crust. Reverse order, better roast.",
        "Slice thick.",
      ],
    },
    {
      type: "paragraph",
      text: "Pull temp: 120°F going into the blast finishes at about 130°F — medium-rare. The one thing that ruins it: carving without the rest, or trusting minutes-per-pound instead of a thermometer. Rest before you carve. The juices you save are the difference.",
    },
  ],
};
