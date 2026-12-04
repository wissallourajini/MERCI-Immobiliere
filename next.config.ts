import type { NextConfig } from "next";

// Demo mode (playbook §5.1): static export, no server.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
