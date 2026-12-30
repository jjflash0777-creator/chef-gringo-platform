import type { Article } from "../../lib/articles.ts";

export const pinchGrip: Article = {
  slug: "pinch-grip",
  title: "Technique: The Pinch Grip",
  dek: "You're holding your knife wrong. Not an insult — nobody teaches this. Pinch the blade, claw the other hand, and the knife becomes part of your hand.",
  category: "Technique",
  heroImage: "/images/editorial/articles/pinch-grip.webp",
  heroImageAlt: "Close-up of the pinch grip: thumb and forefinger pinching the blade of a chef's knife where it meets the handle",
  publishDate: "2027-01-07",
  body: [
    {
      type: "paragraph",
      text: "You're holding your knife wrong. Not an insult — nobody teaches this. Most home cooks grab the handle like a hammer, or point a finger down the spine, and then wonder why the blade wanders and their wrist is tired by the second onion.",
    },
    { type: "heading", text: "The grip" },
    {
      type: "paragraph",
      text: "The pinch grip: thumb and forefinger pinch the blade itself, right where it meets the handle. The other three fingers wrap the handle — relaxed, not white-knuckled. It feels strange for about a day. Then it feels like the only way a knife was ever meant to be held.",
    },
    {
      type: "paragraph",
      text: "Why: the knife becomes part of your hand. More control, less fatigue, and the blade stops wandering — because you're steering the blade directly instead of steering a handle and hoping the blade follows.",
    },
    { type: "heading", text: "The other hand matters too" },
    {
      type: "paragraph",
      text: "Claw grip. Fingertips curled in, knuckles forward. The flat of the blade rides your knuckles — fingertips stay attached. Your knuckles are the guide rail; your fingertips stay tucked behind them, out of the blade's path.",
    },
    {
      type: "card",
      title: "The Pinch Grip — the rule card",
      items: [
        "Pinch the blade, not just the handle",
        "Thumb + forefinger on the steel",
        "Three fingers wrap, relaxed",
        "Other hand: claw, knuckles forward",
        "Slow is fine. Control first, speed comes.",
      ],
    },
    {
      type: "paragraph",
      text: "Knife skills aren't speed — speed is what happens after a thousand controlled cuts. It starts here. Practice on an onion tonight.",
    },
  ],
};
