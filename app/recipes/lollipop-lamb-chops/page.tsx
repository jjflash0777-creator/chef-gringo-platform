import type { Metadata } from "next";
import { PrintButton } from "../../components/PrintButton";

export const metadata: Metadata = {
  title: "Lollipop Lamb Chops with Sticky Glaze | Chef Gringo",
  description:
    "Frenched lamb rib chops, seared naked for the char and glazed after with a sticky soy-ginger-honey glaze. Medium-rare 130°F after rest. Step-by-step recipe post No. 1.",
};

const ingredients = [
  "2 racks of lamb (8 ribs each), frenched — or 16 single rib chops, bones cleaned",
  "Kosher salt, coarse black pepper",
  "⅓ cup soy sauce",
  "3 tablespoons honey",
  "2 tablespoons rice vinegar",
  "1 tablespoon toasted sesame oil",
  "4 garlic cloves, grated",
  "1 tablespoon fresh ginger, grated",
  "1 teaspoon chili flakes (or a squirt of sriracha)",
  "1 teaspoon cornstarch (for the glaze half only)",
  "Sliced scallion greens, cilantro leaves, sesame seeds and flaky salt, to finish",
];

const instructions = [
  "If the racks aren't frenched, french them: score, strip the fat cap between the bones, scrape each bone clean. Clean bones aren't vanity — they're the handle.",
  "Whisk the soy sauce, honey, rice vinegar, sesame oil, garlic, ginger and chili flakes. Split it in half. One half marinates the chops (30 minutes minimum, 2 hours better, in a zip bag). The other half stays clean — it's the glaze. Never glaze with used marinade.",
  "Glaze: put the clean half in a small pan with the cornstarch whisked in; simmer until it turns glossy and coats a spoon — 3–4 minutes. Set aside.",
  "Take the chops out, pat dry (a wet surface steams instead of charring), and season with salt and pepper.",
  "Ripping-hot cast iron or grill. Chops down, don't touch them for 2 minutes — the char is the whole point. Flip, 1–2 minutes more for medium-rare (pull at 125–130°F; carryover takes it up).",
  "Off the heat, brush generously with glaze and rest 5 minutes. The glaze goes on after the sear so the honey doesn't burn in the pan.",
  "Plate standing with bones crossed, more glaze, scallion, cilantro, sesame and flaky salt.",
];

export default function LollipopLambChopsPage() {
  const recipeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: "Lollipop Lamb Chops with Sticky Glaze (Chef Gringo)",
    recipeYield: "Serves 2–4 as a main, more as a starter",
    recipeIngredient: ingredients,
    recipeInstructions: instructions,
  };
  return (
    <article className="page-shell container article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }} />
      <p className="breadcrumbs"><a href="/">Home</a> / <a href="/recipes">Recipes</a> / Lollipop Lamb Chops</p>
      <header className="article-header">
        <p className="eyebrow">Step-by-step recipe post No. 1</p>
        <h1>Lollipop Lamb Chops with Sticky Glaze</h1>
        <p className="lede">Sixteen handles, one sticky glaze, zero forks required. Frenched rib chops, seared naked for the char, glazed only after — because honey in a ripping-hot pan burns bitter.</p>
        <div className="recipe-meta"><span>Serves 2–4 as a main</span><span>Marinade 30 min–2 hrs · cook ~10 min · rest 5 min</span><span>Print friendly</span></div>
      </header>
      <section className="recipe-card">
        <div className="recipe-title"><div><p className="eyebrow">The complete recipe</p><h2>Lollipop Lamb Chops with Sticky Glaze</h2></div><PrintButton label="Print recipe" /></div>
        <div className="recipe-columns">
          <div><h3>Ingredients</h3><ul>{ingredients.map((ingredient) => <li key={ingredient}>{ingredient}</li>)}</ul></div>
          <div><h3>Instructions</h3><ol>{instructions.map((step) => <li key={step}>{step}</li>)}</ol></div>
        </div>
      </section>
      <section>
        <h2>The one thing that ruins this dish</h2>
        <p>Glazing before or during the sear. Honey burns at sear temperatures — you get bitter black instead of char. Sear naked, glaze at the end.</p>
      </section>
      <section>
        <h2>Temps</h2>
        <p>Medium-rare 130°F after rest; medium 140°F. Lamb chops past medium are a waste of money.</p>
      </section>
      <section>
        <h2>Same cut, two sauces</h2>
        <p>The red-wine-reduction version of these chops — sear, then a pan reduction of wine, stock, shallot and butter, no marinade — is the follow-up in this series. It is packaged and waiting its turn; this page will link to it when it publishes.</p>
      </section>
      <section>
        <h2>The honest fine print</h2>
        <p>Chef Gringo recipe record <code>recipe:lollipop-lamb-chops</code> · review state: source-ready. Kitchen-test logs are not in this repository. The post that launched this recipe used made images under Josh&apos;s Dec 1 direction to post now rather than wait for a cook; the series standard is photos of his own cooks, and this page carries no photo until one exists. See the series launch on Instagram, Facebook and TikTok, Dec 3, 2026.</p>
      </section>
    </article>
  );
}
