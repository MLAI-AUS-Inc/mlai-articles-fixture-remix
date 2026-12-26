import { vitePlugin as remix } from "@remix-run/dev";
import { createRequestHandler } from "@remix-run/node";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { articles } from "./articles/index.js";

const basename = process.env.PAGES_BASE_PATH || "/";
const base = basename.endsWith("/") ? basename : basename + "/";

// GitHub Pages has no route fallback. Render each URL with Remix at build
// time so deep links and link previews work without a running server.
async function prerender({ remixConfig }) {
  const { buildDirectory, serverBuildFile } = remixConfig;
  const server = join(buildDirectory, "server", serverBuildFile);
  const handle = createRequestHandler(await import(pathToFileURL(server).href), "production");
  const paths = ["", "blog/", ...articles.map(post => `blog/${post.slug}/`)];
  for (const path of paths) {
    const response = await handle(new Request(`http://localhost${base}${path}`));
    if (!response.ok) throw new Error(`Rendering ${path} failed: ${response.status}`);
    const directory = join(buildDirectory, "client", path);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "index.html"), await response.text());
  }
}

export default { base, plugins: [remix({ basename, buildEnd: prerender })] };
