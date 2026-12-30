import type { MetadataRoute } from "next";
import { marketplaceCatalog } from "./marketplace/catalog";
import { editorialRoutes } from "./lib/editorial-registry";
import { publishedArticles } from "./lib/articles";

const routes = [
  "",
  "/knowledge/dishes/carbonara",
  "/knowledge/dishes/carbonara/why-carbonara-scrambles",
  "/marketplace",
  "/marketplace/kitchen-workhorses",
  "/marketplace/thermometer-types",
  "/marketplace?view=problems",
  "/marketplace?all=1",
  "/about",
  "/partners",
  "/links",
  "/downloads",
  "/early-access",
  "/newsletter",
  "/privacy",
  "/terms",
  "/affiliate-disclosure",
  "/go/thermoworks",
  "/go/bluetti",
  "/go/toast",
  "/go/kitchen-os",
  "/go/crazy-good-buy",
  "/favorite-food-makeovers",
  "/favorite-food-makeovers/big-mac-style-burger",
  "/senior-caregiver-kitchen",
  "/learn",
  "/learn/mother-sauces-family-tree",
  "/learn/foundations-of-flavor",
  "/learn/techniques",
  "/learn/food-safety",
  "/learn/ingredients",
  "/learn/careers",
  "/tools/recipe-scaler",
  "/recipes",
  "/recipes/bechamel",
  "/recipes/veloute",
  "/recipes/espagnole",
  "/recipes/sauce-tomate",
  "/recipes/hollandaise",
  "/services/repair-or-replace",
  "/medical-and-nutrition-disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const staticRoutes = [...new Set([...routes, ...editorialRoutes])].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: (route === "" ? "weekly" : "monthly") as "weekly" | "monthly",
  }));
  const productRoutes = marketplaceCatalog.products.map((product) => ({
    url: `${base}/marketplace/products/${product.id}`,
    changeFrequency: "monthly" as const,
  }));
  // Articles are date-gated (app/lib/articles.ts): only the ones
  // whose publishDate has arrived in America/New_York are listed,
  // so the sitemap grows on its own as the daily drops land.
  const articleRoutes = [
    { url: `${base}/articles`, changeFrequency: "daily" as const },
    ...publishedArticles(new Date()).map((article) => ({
      url: `${base}/articles/${article.slug}`,
      lastModified: new Date(`${article.publishDate}T12:00:00Z`),
      changeFrequency: "monthly" as const,
    })),
  ];
  return [...staticRoutes, ...productRoutes, ...articleRoutes];
}
