import plugin from "tailwindcss/plugin";

export default plugin(function ({ addComponents }) {
  addComponents({
    ".card": {
      display: "flex",
      flexDirection: "column",
      gap: "1rem",
      padding: "1.25rem",
      borderRadius: "var(--card-radius)",
      backgroundColor: "var(--accent)",
      border: "var(--border-width) solid var(--line)",
      boxShadow: "var(--card-shadow)",
      color: "var(--accent-content)",
      "@media (min-width: 640px)": {
        padding: "1.5rem",
      },
    },
    ".card-title": {
      fontSize: "0.9375rem",
      fontWeight: "600",
      color: "var(--scene-content)",
    },
    ".card-eyebrow": {
      fontSize: "0.6875rem",
      fontWeight: "600",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "var(--subtle)",
    },
    ".tile": {
      display: "flex",
      flexDirection: "column",
      gap: "0.25rem",
      padding: "0.75rem",
      borderRadius: "var(--tile-radius)",
      backgroundColor: "var(--tile)",
    },
  });
});
