import type { Article } from "../../lib/articles.ts";

export const fireCider: Article = {
  slug: "fire-cider",
  title: "Fire Cider: The Folk Tonic With a Kick",
  dek: "Garlic, ginger, horseradish, hot peppers and apple cider vinegar make a punchy kitchen condiment. Here is what to know before making an infusion.",
  category: "The Home Apothecary",
  heroImage: "/images/editorial/articles/fire-cider.webp",
  heroImageAlt: "Garlic, onion, horseradish, fresh ginger, hot peppers, turmeric, and lemon laid out on the bench for fire cider",
  publishDate: "2027-01-02",
  body: [
    {
      type: "paragraph",
      text: "Fire cider is an old-school flavored vinegar. Think sharp, spicy, bright: garlic and onion, horseradish and ginger, hot peppers, citrus and apple cider vinegar. A little goes a long way in the kitchen.",
    },
    {
      type: "paragraph",
      text: "Fire cider is traditionally used as a folk tonic, but it is not a proven remedy for preventing or shortening a cold. I use its flavor as the inspiration for dressings, slaws and sauces.",
    },
    { type: "heading", text: "Make it safely" },
    {
      type: "paragraph",
      text: "Vinegar alone is acidic, but fresh produce can introduce pathogens and change the acidity of the mixture. Covering raw ingredients with vinegar is not, by itself, a validated preservation process.",
    },
    {
      type: "note",
      title: "Use an established method",
      text: "University of Minnesota Extension's fire cider guidance specifies a hot-vinegar process, measured ingredient proportions and temperature checks, followed by straining and appropriate bottling. Follow its complete instructions, including storage; do not substitute a cold infusion or assume a homemade batch keeps for months. Read the method at https://extension.umn.edu/about/our-stories/news/cottage-food-connection/flavored-vinegar-fire-cider",
    },
    { type: "heading", text: "Use it like a cook" },
    {
      type: "paragraph",
      text: "Try a small splash of properly prepared flavored vinegar in a vinaigrette, a slaw or a bowl of soup just before serving. You can also use plain pasteurized apple cider vinegar with freshly grated ginger or chile in a dressing made for immediate use, rather than preparing a storage infusion.",
    },
    {
      type: "note",
      title: "Safety, plain and simple",
      text: "Never give honey to a baby under 12 months. This is traditional-use education, not medical advice. Herbs and spices may interact with medications or aggravate certain conditions; check with your clinician or pharmacist, especially if pregnant, nursing, or on prescriptions.",
    },
  ],
};
