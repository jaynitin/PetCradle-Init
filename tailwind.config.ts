import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "var(--cream)",
        bark: "var(--bark)",
        amber: "var(--amber)",
        sage: "var(--sage)",
        terracotta: "var(--terracotta)",
        sand: "var(--sand)",
        muted: "var(--muted)",
        white: "var(--white)",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["DM Mono", "monospace"],
      },
      boxShadow: {
        hard: "4px 4px 0 #2C1A0E",
        "hard-amber": "4px 4px 0 #D4780A",
        "hard-sand": "4px 4px 0 #E8DCC8",
        "hard-sage": "4px 4px 0 #5C7A5A",
        "hard-terra": "4px 4px 0 #C4522A",
        "hard-sm": "3px 3px 0 #2C1A0E",
      },
    },
  },
  plugins: [],
};
export default config;
