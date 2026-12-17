/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/studio-halden",
  trailingSlash: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false
  },
  images: {
    unoptimized: true
  }
};

export default nextConfig;
