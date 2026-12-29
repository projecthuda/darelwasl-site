import type { NextConfig } from "next";

// Production: waslarabia.com, served from the domain root.
// Preview (GitHub Pages): BASE_PATH=/<repo-name> PREVIEW=1 npm run build
const basePath = process.env.BASE_PATH ?? "";
const preview = process.env.PREVIEW === "1";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // GitHub Pages cannot serve /saudi when both saudi.html and saudi/ exist, so previews use folder URLs.
  trailingSlash: preview,
  images: { unoptimized: true },
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_PREVIEW: preview ? "1" : "",
  },
};

export default nextConfig;
