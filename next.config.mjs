import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  // This folder only: the parent holds other, separate projects.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
