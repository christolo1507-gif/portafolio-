import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las imágenes del portafolio son locales (en /public), por lo que no hace
    // falta permitir hosts externos. Si más adelante añades imágenes remotas,
    // usa `remotePatterns` — `domains` está deprecado desde Next 14.
    remotePatterns: [],
  },
};

export default nextConfig;
