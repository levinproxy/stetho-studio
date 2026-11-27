import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Our poster/backdrop artwork is first-party SVG in /public.
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "inline",
  },
};

export default nextConfig;
