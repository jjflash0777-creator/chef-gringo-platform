import type { Article } from "../../lib/articles.ts";

export const milkThistle: Article = {
  slug: "milk-thistle",
  title: "Milk Thistle, Without the Hype",
  dek: "Every January, somebody tries to sell you a liver cleanse. Here's the herb they put on the label — and what we actually know.",
  category: "The Home Apothecary",
  heroImage: "/images/editorial/articles/milk-thistle.webp",
  heroImageAlt: "A milk thistle flower in bloom",
  publishDate: "2027-01-11",
  body: [
    {
      type: "paragraph",
      text: "Milk thistle has been traditionally used for liver support for centuries, and I respect the tradition. The compound everybody studies is silymarin, from the seeds. So what does the research say? Honestly: the trials are conflicting or too limited to draw firm conclusions. That's the National Center for Complementary and Integrative Health's read, not my opinion — there isn't enough high-quality evidence to say it works for liver conditions, and I'm not going to pretend otherwise to sell you a January reset.",
    },
    { type: "heading", text: "The second problem: the bottles" },
    {
      type: "paragraph",
      text: "Supplements have been tested with silymarin amounts far from what the label claims, and contamination findings on top of that. If you choose to buy it anyway, buy quality — reputable brands, third-party tested. Or skip it and spend the money on actual food.",
    },
    {
      type: "paragraph",
      text: "So there's no dose in this post, on purpose. The evidence doesn't support me giving you one, and putting a number here anyway is exactly the move this series exists to not make. Tradition respected, evidence stated straight, no flush.",
    },
    {
      type: "card",
      title: "Milk Thistle — the honest card",
      items: [
        "Seeds — the compound studied is silymarin",
        "Evidence: conflicting, too limited to conclude",
        "Labels have misstated amounts before",
        "Buy third-party tested — or skip it",
        "Traditionally used for liver support for centuries.",
      ],
    },
    {
      type: "note",
      title: "Safety, plain and simple",
      text: "No dose recommended here — the evidence doesn't support one. Daisy-family allergy? Skip it. Little is known in pregnancy or nursing. This is traditional-use education, not medical advice. Herbs interact with medications — check with your clinician or pharmacist, especially if pregnant, nursing, or on prescriptions.",
    },
  ],
};
