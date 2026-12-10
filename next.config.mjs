/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "ahsansuny.com" }],
        destination: "https://www.ahsansuny.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
