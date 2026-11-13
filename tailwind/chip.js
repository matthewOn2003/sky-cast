import plugin from "tailwindcss/plugin";

export default plugin(function ({ addComponents }) {
  addComponents({
    ".chip": {
      display: "inline-flex",
      alignItems: "center",
      gap: "0.375rem",
      height: "32px",
      padding: "0 12px",
      borderRadius: "9999px",
      border: "var(--border-width) solid var(--line)",
      backgroundColor: "var(--accent)",
      color: "var(--scene-content)",
      fontSize: "0.8125rem",
      fontWeight: "500",
      whiteSpace: "nowrap",
      transitionProperty: "background-color, color, border-color",
      transitionDuration: "var(--transition-duration)",
      "&:hover": {
        borderColor: "var(--primary)",
      },
    },
    ".chip-active": {
      backgroundColor: "color-mix(in srgb, var(--primary) 12%, var(--accent))",
      borderColor: "var(--primary)",
      color: "var(--primary)",
    },
  });
});
