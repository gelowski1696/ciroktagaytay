import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        moss: "var(--moss)",
        "moss-light": "var(--moss-light)",
        "moss-pale": "var(--moss-pale)",
        stone: "var(--stone)",
        "stone-light": "var(--stone-light)",
        "stone-pale": "var(--stone-pale)",
        earth: "var(--earth)",
        "earth-light": "var(--earth-light)",
        cream: "var(--cream)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
      },
      fontFamily: {
        display: ["var(--font-cormorant)"],
        body: ["var(--font-jost)"],
      },
      maxWidth: {
        "content": "80rem",
      },
    },
  },
};

export default config;
