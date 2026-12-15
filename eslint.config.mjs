import next from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "node_modules/**", ".claude/**", "marketing/**", "scripts/generate-instagram-posts.js", "next-env.d.ts"] },
  ...next,
  { rules: { "react/no-unescaped-entities": "off" } },
];

export default config;
