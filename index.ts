import { transform } from "@svgr/core";
import type { BunPlugin } from "bun";

const FILTER = /\.svg\?react$/;

const plugin: BunPlugin = {
  name: "bun-svg",
  setup(build) {
    build
      .onResolve({ filter: FILTER }, ({ path, resolveDir }) => {
        try {
          return {
            path: Bun.resolveSync(path, resolveDir),
            namespace: "svg",
          };
        } catch (e) {
          if (e instanceof ResolveMessage) {
            return undefined;
          }
          throw e;
        }
      })
      .onLoad({ filter: FILTER, namespace: "svg" }, async ({ path }) => {
        const content = await Bun.file(path.replace("?react", "")).text();
        const transformed = await transform(content, {
          plugins: ["@svgr/plugin-jsx"],
        });
        return {
          contents: transformed,
          loader: "tsx",
        };
      });
  },
};

export default plugin;
