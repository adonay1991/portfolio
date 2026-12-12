import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // El layout raíz está bajo [lang]: el 404 necesita su propio documento.
    globalNotFound: true,
  },
  // Rutas de la web anterior que pueden seguir indexadas o enlazadas.
  async redirects() {
    return [
      { source: "/blog/:path*", destination: "/", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/projects", destination: "/", permanent: true },
      { source: "/expertise", destination: "/about", permanent: true },
      { source: "/contact", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
