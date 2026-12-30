import type { Article } from "../../lib/articles.ts";

export const holidayRoastTemps: Article = {
  slug: "holiday-roast-temps",
  title: "Holiday Roast Temps: Pull Temps, Not Serving Temps",
  dek: "The only chart you need between now and New Year's. Every holiday roast disaster is a temperature problem wearing a timing costume.",
  category: "Reference Chart",
  heroImage: "/images/editorial/articles/holiday-roast-temps.webp",
  heroImageAlt: "Sliced medium-rare standing rib roast fanned on a dark board with flaky salt",
  publishDate: "2027-01-03",
  body: [
    {
      type: "paragraph",
      text: "Every holiday roast disaster I've ever seen was a temperature problem wearing a timing costume. “Twenty minutes per pound” is a guess. The pull temps below are the whole game — pull early, rest long, slice happy.",
    },
    {
      type: "paragraph",
      text: "These are pull temps, not serving temps: the temperature at which the roast comes out of the oven. A big roast climbs about 10°F while it rests on the counter — carryover is real, and that climb is not a detail. It's the difference between rosy and gray.",
    },
    {
      type: "card",
      title: "Holiday Roast Temps — pull temps, not serving temps",
      items: [
        "Beef rib roast — rare pull 115°F / medium-rare pull 125°F / medium pull 135°F",
        "Beef tenderloin — pull 125°F for medium-rare",
        "Pork loin — pull 140°F, rest to 145°F",
        "Leg of lamb — pull 130°F for medium-rare",
        "Turkey — 155°F in the thigh, rest to 165°F",
        "Ham (pre-cooked) — warm to 140°F",
        "Rest every roast at least 20 minutes. Carryover is real — a big roast climbs 10°F sitting on the counter.",
        "A thermometer is cheaper than a ruined roast.",
      ],
    },
    {
      type: "paragraph",
      text: "Save the chart. Cook to the number, rest without apology, and let the minutes-per-pound chart retire.",
    },
  ],
};
