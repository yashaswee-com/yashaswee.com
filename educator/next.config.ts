import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: "dmkku8emk",
  },
  images: {
    domains: [
      "api.microlink.io", // Microlink Image Preview
      "res.cloudinary.com", // Cloudinary images
    ],
    qualities: [25, 50, 75, 85, 90, 95, 100], // Add supported qualities
  },
};

export default nextConfig;
