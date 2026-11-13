import plugin from "tailwindcss/plugin";

export default plugin(function ({ addComponents }) {
  addComponents({
    ".btn": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "0.5rem",
      height: "40px",
      padding: "0 14px",
      borderRadius: "var(--button-radius)",
      fontWeight: "600",
      fontSize: "14px",
      border: "var(--border-width) solid transparent",
      transitionProperty: "background-color, border-color, color, opacity",
      transitionDuration: "var(--transition-duration)",
      cursor: "pointer",

      "&:disabled": {
        cursor: "not-allowed",
        opacity: "0.45",
        pointerEvents: "none",
      },

      "&:focus-visible": {
        outline: "var(--focus-ring-width) solid var(--primary)",
        outlineOffset: "2px",
      },
    },

    ".btn-primary": {
      backgroundColor: "var(--primary)",
      color: "var(--primary-content)",
      "&:hover:not(:disabled)": {
        backgroundColor: "var(--primary-dark)",
      },
    },
    ".btn-outline": {
      backgroundColor: "var(--accent)",
      color: "var(--scene-content)",
      borderColor: "var(--line)",
      "&:hover:not(:disabled)": {
        borderColor: "var(--primary)",
        color: "var(--primary)",
      },
    },
    ".btn-ghost": {
      backgroundColor: "transparent",
      color: "var(--scene-content)",
      "&:hover:not(:disabled)": {
        backgroundColor: "color-mix(in srgb, var(--primary) 10%, transparent)",
      },
    },
    ".btn-icon": {
      width: "40px",
      padding: "0",
      borderRadius: "9999px",
    },
  });
});
