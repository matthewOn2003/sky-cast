import plugin from "tailwindcss/plugin";

export default plugin(function ({ addComponents }) {
  addComponents({
    ".input": {
      height: "var(--control-height)",
      width: "100%",
      padding: "0 0.875rem",
      borderRadius: "var(--input-radius)",
      border: "var(--border-width) solid var(--line)",
      backgroundColor: "var(--accent)",
      color: "var(--scene-content)",
      fontSize: "0.9375rem",
      transitionProperty: "border-color, box-shadow",
      transitionDuration: "var(--transition-duration)",
      "&::placeholder": {
        color: "var(--subtle)",
      },
      "&:focus": {
        outline: "none",
        borderColor: "var(--primary)",
        boxShadow: "0 0 0 var(--focus-ring-width) color-mix(in srgb, var(--primary) 18%, transparent)",
      },
    },
    ".field-error": {
      fontSize: "0.875rem",
      color: "var(--danger)",
    },
  });
});
