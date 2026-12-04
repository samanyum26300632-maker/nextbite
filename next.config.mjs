/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === "production";

// Static export so the app can be hosted on GitHub Pages at /nextbite.
const nextConfig = {
  output: "export",
  basePath: isProd ? "/nextbite" : "",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
