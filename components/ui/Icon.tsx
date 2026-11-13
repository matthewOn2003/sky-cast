import { Icon as IconifyIcon } from "@iconify/react";

type IconProps = {
  name: string;
  className?: string;
} & Omit<React.HTMLAttributes<HTMLSpanElement>, "className">;

/** Material Symbols by name ("wb_sunny"), or any Iconify id that contains a colon ("mdi:weather-rainy"). */
export function Icon({ name, className = "", ...rest }: IconProps) {
  if (name.includes(":")) {
    return <IconifyIcon icon={name} className={className} />;
  }
  return (
    <span aria-hidden="true" className={`material-symbols-outlined ${className}`.trim()} {...rest}>
      {name}
    </span>
  );
}
