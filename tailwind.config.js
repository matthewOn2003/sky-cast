import componentPlugins from "./tailwind/index.js";

const withOpacity = (name) => ({ opacityValue }) =>
  opacityValue === undefined
    ? `var(--${name})`
    : `color-mix(in srgb, var(--${name}) calc(${opacityValue} * 100%), transparent)`;

const config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        scene: withOpacity("scene"),
        "scene-content": withOpacity("scene-content"),
        subtle: withOpacity("subtle"),
        primary: withOpacity("primary"),
        "primary-dark": withOpacity("primary-dark"),
        "primary-content": withOpacity("primary-content"),
        accent: withOpacity("accent"),
        "accent-content": withOpacity("accent-content"),
        line: withOpacity("line"),
        success: withOpacity("success"),
        warning: withOpacity("warning"),
        danger: withOpacity("danger"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [...componentPlugins],
};

export default config;
