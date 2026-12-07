/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/reviews",
        destination: "/loja/mercado-livre",
        permanent: true,
      },
      {
        source: "/reviews/:slug",
        destination: "/loja/mercado-livre/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
