import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // ✅ Declare the allowed qualities
    qualities: [80], // Add more if you use quality={60} or quality={90} anywhere
  },
};

export default nextConfig;
