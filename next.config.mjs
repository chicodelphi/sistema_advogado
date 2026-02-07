/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ["bcryptjs", "jsonwebtoken", "nodemailer"]
  }
};

export default nextConfig;
