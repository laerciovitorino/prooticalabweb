import { build } from "vite";
import { readFile, writeFile, rm, mkdtemp } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Build the server entry solely to generate static HTML; no SSR server is deployed.
const temp = await mkdtemp(resolve("node_modules/.prox-prerender-"));
try {
  await build({
    build: {
      ssr: "src/entry-server.tsx",
      outDir: temp,
      emptyOutDir: true,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry-server.mjs" } },
    },
    ssr: {
      // Bundle MUI/Emotion in the temporary SSR entry to normalize ESM/CJS resolution.
      noExternal: [/^@mui\//, /^@emotion\//],
    },
  });
  const { render } = await import(pathToFileURL(join(temp, "entry-server.mjs")).href);
  let markup = render();
  const htmlPath = resolve("dist/index.html");
  let html = await readFile(htmlPath, "utf8");
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error("Template root not found.");
  // React 19 emits image preloads automatically. Keep one per URL in the document head.
  const existing = new Set([...html.matchAll(/<link\b[^>]*rel="preload"[^>]*href="([^"]+)"[^>]*>/g)].map(match => match[1]));
  const preloads = [];
  markup = markup.replace(/<link\b[^>]*rel="preload"[^>]*\/>/g, tag => {
    const href = tag.match(/\bhref="([^"]+)"/)?.[1];
    if (href && !existing.has(href)) {
      existing.add(href);
      preloads.push(tag);
    }
    return "";
  });
  html = html.replace("</head>", preloads.join("\n") + "\n</head>");
  html = html.replace(root, () => '<div id="root">' + markup + "</div>");
  // Every generated /assets URL must exist in the actual client build.
  const urls = new Set([...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map(match => match[1]));
  await Promise.all([...urls].map(url => readFile(resolve("dist", url.slice(1)))));
  await writeFile(htmlPath, html);
  console.log("Pró-Ótica: static HTML generated and asset URLs verified.");
} finally {
  await rm(temp, { recursive: true, force: true });
}
