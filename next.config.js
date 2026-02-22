/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  images: {
    domains: ["tobiasfurtlehner.com"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tobiasfurtlehner.com",
        pathname: "/**"
      }
    ]
  }
}
