import type { Article } from "../../lib/articles.ts";

export const searingMyth: Article = {
  slug: "searing-myth",
  title: "Myth: “Searing Seals In the Juices”",
  dek: "It's the most repeated lie in cooking. A crust is not a lid — searing builds flavor, and juiciness lives somewhere else entirely.",
  category: "Technique",
  heroImage: "/images/editorial/articles/searing-myth.webp",
  heroImageAlt: "A steak hitting a ripping-hot pan, hard sear, crust forming",
  publishDate: "2027-01-05",
  body: [
    {
      type: "paragraph",
      text: "Searing does NOT seal in the juices. It's the most repeated lie in cooking.",
    },
    { type: "heading", text: "The proof: weigh it" },
    {
      type: "paragraph",
      text: "A seared steak and an unseared steak cooked to the same temp lose almost the same moisture. A crust is not a lid. If searing sealed anything, a seared steak would stay plump and a pale one would shrivel — put both on a scale and the myth falls apart in one weighing.",
    },
    { type: "heading", text: "What searing actually does" },
    {
      type: "paragraph",
      text: "Flavor. The Maillard reaction builds the crust your mouth wants — hundreds of new flavor compounds that no other step in cooking produces. That's reason enough to sear, and to sear hard. Just credit it for the right thing.",
    },
    { type: "heading", text: "What actually keeps a steak juicy" },
    {
      type: "paragraph",
      text: "Two things: don't overcook it, and rest it. That's the whole list. Pull the steak about 5°F early, let it rest 10 minutes so the juices redistribute instead of flooding the board, and slice. Your grandfather was wrong about this one, and so was his favorite cookbook. Cook it right and nobody misses the myth.",
    },
    {
      type: "card",
      title: "Sear for flavor, not for sealing",
      items: [
        "Sear = crust = Maillard flavor",
        "Juiciness = final temp + rest",
        "Pull 5°F early, rest 10 minutes",
      ],
    },
  ],
};
