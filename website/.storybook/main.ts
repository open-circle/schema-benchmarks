import { defineMain } from "@storybook/tanstack-react/node";
import prismjs from "vite-plugin-prismjs";

export default defineMain({
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["msw-storybook-addon"],
  framework: {
    name: "@storybook/tanstack-react",
    options: {},
  },
  staticDirs: ["../public"],
  async viteFinal(config) {
    config.plugins?.push(prismjs({ languages: "all" }));
    return config;
  },
  storySorts: [{ order: ["Theme", "Components", "Features"], method: "alphabetical" }],
});
