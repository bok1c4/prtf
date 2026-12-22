import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

/**
 * The site is exported as static files: every page is made at build time
 * and nothing runs on a server when a page is requested (R-060; ADR-0001 of
 * the site's design in the portfolio workspace).
 */
const nextConfig = (phase: string): NextConfig => ({
  output: "export",
  // Keep development chunks out of the directory replaced by a production build.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});

export default nextConfig;
