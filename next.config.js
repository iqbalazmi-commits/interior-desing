/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() { return [{ source: "/contact-us", destination: "/contact", permanent: true }]; },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

module.exports = nextConfig;
