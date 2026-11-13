import plugin from "tailwindcss/plugin";

export default plugin(function ({ addComponents }) {
  addComponents({
    ".skeleton": {
      borderRadius: "var(--tile-radius)",
      backgroundColor: "var(--line)",
      opacity: "0.5",
      animation: "pulse 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
    },
  });
});
