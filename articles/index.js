import { readFileSync, readdirSync } from "node:fs";

// One JSON file per post. Only the build and server loaders read this directory.
export const articles = readdirSync("articles")
  .filter(name => name.endsWith(".json"))
  .map(name => JSON.parse(readFileSync(`articles/${name}`, "utf8")))
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
