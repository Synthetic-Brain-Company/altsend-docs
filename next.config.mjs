import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  reactStrictMode: true,
  turbopack: {
    rules: {
      // Swaps the Lucide icons inside Fumadocs for Phosphor ones.
      "**/vendor/lucide-react/dist/esm/icons/*.js": {
        loaders: ["./scripts/phosphor-loader.cjs"],
        as: "*.js",
      },
    },
  },
};

export default withMDX(config);
