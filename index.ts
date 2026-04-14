import { transform } from "@svgr/core";
import type { BunPlugin } from "bun";

const FILTER = /\.svg\?react$/;

const cache = new Map<string, { mtime: number; contents: string }>();

const plugin: BunPlugin = {
  name: "bun-svg",
  setup(build) {
    build
      .onResolve({ filter: FILTER }, ({ path, resolveDir }) => {
        try {
          const cleanPath = path.replace("?react", "");
          const resolvedPath = Bun.resolveSync(cleanPath, resolveDir);

          return {
            path: `${resolvedPath}?react`,
            namespace: "svg",
          };
        } catch (e) {
          if (e instanceof ResolveMessage) {
            throw new Error(`[bun-svgr] Could not find SVG file: "${e.specifier}" imported from "${e.referrer}". Please check the path.`);
          }
          throw e;
        }
      })
      .onLoad({ filter: FILTER, namespace: "svg" }, async ({ path }) => {
        const realPath = path.replace("?react", "");
        const file = Bun.file(realPath);

        const mtime = file.lastModified;
        const cached = cache.get(realPath);
        if (cached && cached.mtime === mtime) {
          return { contents: cached.contents, loader: "tsx" };
        }

        const content = await file.text();
        const transformed = await transform(content, {
          plugins: ["@svgr/plugin-jsx"],
        });

        cache.set(realPath, { mtime, contents: transformed });

        return {
          contents: transformed,
          loader: "tsx",
        };
      });
  },
};

export default plugin;
