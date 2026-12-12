import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { ShellGuard } from "@/components/shell-guard";
import appCss from "../styles.css?url";

const APP_NAME = "PakFund Screener";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Pakistan mutual fund screener. Top open-end funds, cash versus sovereign, and keep or move signals from MUFAP data.",
      },
      { name: "theme-color", content: "#0e6b45" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", href: "/icons/icon-192.png" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.getItem('pakfund-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}" +
              "try{var q=new URLSearchParams(location.search);var s=(q.get('source')||'').toLowerCase();var shell=s==='app'||s==='twa'||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true||document.referrer.indexOf('android-app://')===0||sessionStorage.getItem('pakfund-shell')==='1';if(shell){sessionStorage.setItem('pakfund-shell','1');document.documentElement.dataset.appShell='app'}}catch(e){}" +
              "try{if(window.top===window.self&&'serviceWorker'in navigator&&location.hostname!=='localhost'&&location.hostname!=='127.0.0.1')navigator.serviceWorker.register('/sw.js')}catch(e){}",
          }}
        />
      </head>
      <body>
        <PreviewHostBridge />
        <ShellGuard />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
