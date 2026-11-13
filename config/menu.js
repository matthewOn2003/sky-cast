// The top navigation has five tabs. Each tab owns the routes listed in `paths`.
export const menu = [
  {
    key: "weather",
    labelKey: "menu_home",
    href: "/",
    icon: "wb_sunny",
    paths: ["/", "/details"],
  },
  {
    key: "forecast",
    labelKey: "menu_forecast",
    href: "/forecast",
    icon: "calendar_month",
    paths: ["/forecast", "/hourly"],
  },
  {
    key: "air",
    labelKey: "menu_air",
    href: "/air-quality",
    icon: "air",
    paths: ["/air-quality"],
  },
  {
    key: "explore",
    labelKey: "menu_explore",
    href: "/map",
    icon: "explore",
    paths: ["/map", "/compare", "/activities", "/travel", "/alerts"],
  },
  {
    key: "settings",
    labelKey: "menu_settings",
    href: "/settings",
    icon: "settings",
    paths: ["/settings"],
  },
];

/** The tab whose routes contain the given pathname (without locale prefix). */
export function activeTabFor(pathname) {
  return (
    menu.find((item) => item.paths.some((p) => pathname === p || pathname.startsWith(`${p}/`))) ?? menu[0]
  );
}
