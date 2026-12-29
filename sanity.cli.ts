import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: "ppo5s5uj",
    dataset: "production",
  },
  vite: {
    plugins: [
      {
        name: "allow-studio-zoom",
        generateBundle(_, bundle) {
          // Sanity emits the viewport with the HTML asset after Vite's HTML transforms.
          const page = bundle["index.html"];
          if (page?.type === "asset" && typeof page.source === "string") {
            page.source = page.source.replace("initial-scale=1, maximum-scale=1,", "initial-scale=1,");
          }
        },
      },
    ],
  },
});
