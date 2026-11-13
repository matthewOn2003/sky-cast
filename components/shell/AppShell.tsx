"use client";

import { usePathname } from "@/i18n/navigation";
import { activeTabFor } from "@/config/menu";
import Header from "./Header";
import TopNav from "./TopNav";
import Footer from "./Footer";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const tab = activeTabFor(pathname);

  return (
    <div className="min-h-screen bg-scene text-scene-content antialiased">
      <Header />
      <TopNav activeKey={tab.key} />
      {/* Keyed by path so every navigation replays the page entrance. */}
      <main key={pathname} className="page-container animate-fade-up">
        {children}
      </main>
      <Footer />
    </div>
  );
}
