import type { NextConfig } from "next";
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.3.32"],
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  images: {
    remotePatterns: [new URL("https://i.imgur.com/**")]
  }
};

const withMDX = createMDX({
  // Add markdown plugins here, as desired
})
 

// export default nextConfig;
export default withMDX(nextConfig)
