/** @type {import('next').NextConfig} */
const config = {
  // Let verification builds run without replacing an active development preview.
  distDir: process.env.PORTFOLIO_BUILD_DIR || ".next",
  // Serialize local verification to avoid concurrent mkdir races on Windows.
  ...(process.env.PORTFOLIO_BUILD_DIR ? { experimental: { cpus: 1 } } : {}),
};
export default config;
