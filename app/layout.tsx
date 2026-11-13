import type { Metadata, Viewport } from "next";
import ReduxProvider from "@/components/ReduxProvider";
import PrefsSync from "@/components/PrefsSync";
import AppShell from "@/components/shell/AppShell";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "SkyCast — Weather & Air Quality",
  description: "Global weather, air quality and outdoor lifestyle guidance.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#101827" },
  ],
};

// Runs before first paint so the saved theme never flashes. Must stay in sync with PrefsSync.
const themeScript = `(function(){try{var p=JSON.parse(localStorage.getItem('skycast:prefs')||'{}');var dark=matchMedia('(prefers-color-scheme: dark)').matches;var t=p.theme==='dark'||(p.theme!=='light'&&dark)?'dark':'light';document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ReduxProvider>
          <PrefsSync />
          <AppShell>{children}</AppShell>
        </ReduxProvider>
      </body>
    </html>
  );
}
