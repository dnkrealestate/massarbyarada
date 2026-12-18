/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d1k91sbs9n9dpy.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "dnkserver.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.dnkre.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/masaar",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
