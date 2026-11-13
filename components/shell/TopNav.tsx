"use client";

import { Link } from "@/i18n/navigation";
import { menu } from "@/config/menu";
import { Icon } from "@/components/ui";
import { useLocale } from "@/i18n";

export default function TopNav({ activeKey }: { activeKey: string }) {
  const { t } = useLocale();
  return (
    <nav aria-label="Primary" className="border-b border-line bg-scene">
      <ul className="mx-auto flex max-w-[40rem] gap-1 overflow-x-auto px-3 [scrollbar-width:none]">
        {menu.map((item) => {
          const active = item.key === activeKey;
          return (
            <li key={item.key} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-1.5 border-b-2 px-3 py-3 text-sm font-medium transition-colors ${
                  active ? "border-primary text-primary" : "border-transparent text-subtle hover:text-scene-content"
                }`}
              >
                <Icon name={item.icon} className="text-[18px]" />
                {t(item.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
