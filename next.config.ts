import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  output: "export",
  distDir: "out",
  experimental: {
    turbopackUseSystemTlsCerts: true,
  }
};

export default nextConfig;
