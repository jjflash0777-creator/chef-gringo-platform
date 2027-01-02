import type { Article } from "../../lib/articles.ts";

export const thymeSteam: Article = {
  slug: "thyme-steam",
  title: "Thyme: Keep the Aromatics in the Kitchen",
  dek: "Thyme brings a woodsy, savory note to winter soups and broths. Enjoy its flavor without leaning over a bowl of hot water.",
  category: "The Home Apothecary",
  heroImage: "/images/editorial/articles/ginger-tea.webp",
  heroImageAlt: "A warm drink being poured into a mug, with lemon and honey beside it",
  publishDate: "2027-01-06",
  body: [
    {
      type: "paragraph",
      text: "Thyme is one of those small ingredients that carries a big dish. A few sprigs can make a pot of chicken broth, beans or roast vegetables smell like a kitchen worth coming home to.",
    },
    {
      type: "paragraph",
      text: "Thyme is traditionally used in herbal preparations. Its aromatic compound thymol contributes to its characteristic scent. That history does not establish that inhaling steam relieves congestion or speeds recovery from a cold.",
    },
    { type: "heading", text: "Put thyme to work" },
    {
      type: "list",
      items: [
        "Add a few sprigs of thyme to a simmering soup or stock; remove the woody stems before serving.",
        "Toss fresh thyme leaves with olive oil and vegetables before roasting.",
        "Finish a warm bowl of broth with a pinch of chopped thyme and a squeeze of lemon for brightness.",
      ],
    },
    {
      type: "note",
      title: "Skip the towel tent",
      text: "Do not lean over bowls of hot water for steam inhalation. The NHS and British Burn Association warn that spills can cause severe scalds, particularly for children, and evidence for cold relief is weak. Read their safety warning at https://www.royaldevon.nhs.uk/news/nhs-and-british-burn-association-issue-public-safety-warning-steam-inhalation-causes-burns/",
    },
    {
      type: "note",
      title: "Keep it safe",
      text: "This is traditional-use education, not medical advice. Enjoy warm foods and drinks as comfort, allow them to cool before drinking, and consult a healthcare professional about persistent or worsening symptoms. Trouble breathing or chest pain requires urgent medical attention.",
    },
  ],
};
