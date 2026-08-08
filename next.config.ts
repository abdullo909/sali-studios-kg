import type { NextConfig } from "next";

const isRenderStaticExport = process.env.RENDER_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isRenderStaticExport
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
