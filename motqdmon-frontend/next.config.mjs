/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: true, // اجبار Next.js يستخدم Webpack بدل Turbopack
  experimental: {
    turbo: false,
  },
  /* config options here */
  reactCompiler: true,
};

export default nextConfig;
