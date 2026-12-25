import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
};

module.exports = {
  images: {
    remotePatterns: [
      new URL('https://static.wikia.nocookie.net/gensin-impact/images/**'),
      new URL('https://enka.network/ui/**'),
      new URL('https://upload-os-bbs.mihoyo.com/**'),
      new URL('https://api.lunaris.moe/data/assets/**/**'),
      new URL('https://genshin-impact.fandom.com/wiki/Special:FilePath/**/**'),
    ],
  },
}

export default nextConfig;
