import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Enlace corto y estable al CV, para no romper los que ya están compartidos.
  async redirects() {
    return [
      {
        source: "/cv.pdf",
        destination: "/CV_Alberto_Garcia_Backend_Java.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
