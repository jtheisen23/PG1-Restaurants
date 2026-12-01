import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /**
     * Next 16 only honours quality values listed here. Team headshots are
     * small circles cut from already-compressed source files, so re-encoding
     * them at the default 75 compounds the artifacts visibly.
     */
    qualities: [75, 90],
  },
};

export default nextConfig;
