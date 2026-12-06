import type { NextConfig } from "next";

/**
 * The site is exported as static files: every page is made at build time
 * and nothing runs on a server when a page is requested (R-060; ADR-0001 of
 * the site's design in the portfolio workspace).
 */
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
