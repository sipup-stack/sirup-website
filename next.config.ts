import type { NextConfig } from "next";

// The site is built to plain files in `out/`, which nginx serves.
// Old .html links and security headers are handled in deploy/nginx.conf.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};
export default config;
