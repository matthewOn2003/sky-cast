type SpinnerProps = {
  label?: string;
  className?: string;
};

export function Spinner({ label = "Loading", className = "" }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-block h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-primary border-t-transparent ${className}`.trim()}
    />
  );
}
