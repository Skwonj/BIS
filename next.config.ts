import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: "/BIS",
  assetPrefix: "/BIS/",
};

export default nextConfig;
