import { MetadataRoute } from "next";

import { HabitatData, ItemData, PokemonData } from "@/data";
import walkthroughData from "@/data/walkthrough.json";
import { SITE_URL, getPokemonFullId } from "@/utils";

export const dynamic = "force-static";

const sitemap = (): MetadataRoute.Sitemap => {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/pokemon-list`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/habitat-list`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/item-list`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/cooking`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/dream-islands`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/ditto-moves`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/shop-list`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/event-list`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/walkthrough`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/community`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/about`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const walkthroughRoutes: MetadataRoute.Sitemap = (walkthroughData as { id: string }[]).map((ch) => ({
    url: `${SITE_URL}/walkthrough/${ch.id}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const pokemonRoutes: MetadataRoute.Sitemap = PokemonData.map((p) => ({
    url: `${SITE_URL}/p/${getPokemonFullId(p)}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const habitatRoutes: MetadataRoute.Sitemap = HabitatData.map((h) => ({
    url: `${SITE_URL}/h/${h.index.toString().padStart(3, "0")}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const itemRoutes: MetadataRoute.Sitemap = ItemData.map((i) => ({
    url: `${SITE_URL}/i/${i.hash}`,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...walkthroughRoutes, ...pokemonRoutes, ...habitatRoutes, ...itemRoutes];
};

export default sitemap;
