import type { Article } from "../../lib/articles.ts";

export const gingerTea: Article = {
  slug: "ginger-tea-done-right",
  title: "Ginger Tea, Done Right: Simmer, Don't Steep",
  dek: "Most people make ginger tea wrong — a tea bag in hot water gives you ginger-flavored water. Ginger is a root, and roots get simmered.",
  category: "The Home Apothecary",
  heroImage: "/images/editorial/articles/ginger-tea.webp",
  heroImageAlt: "Golden ginger tea being poured into a mug, lemon and honey beside it",
  publishDate: "2027-01-04",
  body: [
    {
      type: "paragraph",
      text: "Queasy stomach. Chills you can't shake. Head full of wet cement. Before you reach for the medicine cabinet, reach for the ginger.",
    },
    {
      type: "paragraph",
      text: "Most people make ginger tea wrong. They dunk a tea bag, wait three minutes, and wonder why nothing happened. Here's where everybody blows it: ginger is a root, and roots don't steep, they simmer. A tea bag in hot water gives you ginger-flavored water. A 15–20 minute simmer gives you the good stuff. Fresh ginger root — not the powder, not the tea bag. The real knobby root, sliced thin.",
    },
    {
      type: "card",
      title: "Ginger Tea, Done Right — the method",
      items: [
        "1 oz fresh ginger, sliced thin",
        "2 cups water",
        "Simmer 15–20 minutes — don't steep",
        "Off the heat: lemon + raw honey to taste",
      ],
    },
    {
      type: "paragraph",
      text: "Honey goes in off the boil so it stays raw — boil it and you just cooked the good out of it. Ginger has been traditionally used for nausea, chills, and congestion support for a long, long time. Old herbalists also reached for it for motion sickness and for cold hands and feet — it's a warming root, and you feel that warmth work its way out. First sip hits warm, second sip hits warmer. That's the real stuff.",
    },
    {
      type: "note",
      title: "Safety, plain and simple",
      text: "Never give honey to a baby under 12 months. This is traditional-use education, not medical advice. Herbs interact with medications — check with your clinician or pharmacist, especially if pregnant, nursing, or on prescriptions.",
    },
  ],
};
