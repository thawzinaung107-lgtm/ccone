import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { prepareIdentityCache } from "@/lib/auth-cache";
import logo from '@/assets/academy-logo.svg.asset.json';
import { isProgressivePublicPath } from '@/lib/public-academy-query';
import { PublicPagePending } from '@/components/academy/PublicLoading';
import { InitialDocumentBoundary } from '@/components/academy/InitialDocumentBoundary';
const NotificationProvider = lazy(() => import('@/components/academy/NotificationCenter').then(m => ({ default: m.NotificationProvider })));

function OptionalNotifications({ children, popupEnabled }: { children: ReactNode; popupEnabled: boolean }) {
  const { user } = useAuth();
  if (!user) return children;
  return <Suspense fallback={children}><NotificationProvider popupEnabled={popupEnabled}>{children}</NotificationProvider></Suspense>;
}

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">စာမျက်နှာ မတွေ့ပါ</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          သင်ရှာသော စာမျက်နှာ မရှိတော့ပါ သို့မဟုတ် နေရာပြောင်းထားပါသည်။
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            ပင်မစာမျက်နှာသို့
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          စာမျက်နှာ ဖွင့်၍မရပါ
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          ချို့ယွင်းချက်တစ်ခု ဖြစ်ပေါ်ခဲ့သည်။ ပြန်စမ်းကြည့်ပါ သို့မဟုတ် ပင်မစာမျက်နှာသို့ သွားပါ။
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            ပြန်စမ်းကြည့်ရန်
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            ပင်မစာမျက်နှာသို့
          </a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient; initialClientOnly: boolean }>()({
  beforeLoad: async ({ context, location }) => {
    if (location.pathname.startsWith('/lovable/')) return;
    // Browser-only: establish ownership before any child loader starts fetching.
    // SSR keeps its request-local client and never reads a browser session.
    if (typeof window === "undefined") return;
    // Public pages are identity-independent. Do not delay their route on a
    // session refresh; AuthProvider still establishes ownership in background.
    if (isProgressivePublicPath(location.pathname) || location.pathname === '/auth' || location.pathname === '/reset-password') return;
    const { supabase } = await import('@/integrations/supabase/client');
    const { data, error } = await supabase.auth.getSession();
    await prepareIdentityCache(context.queryClient, error ? null : data.session?.user.id ?? null);
  },
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Collin AI Marketing Academy" },
      { name: "description", content: "AI Marketing သင်တန်းများကို မှတ်တမ်းတင်ထားသော သင်ခန်းစာများဖြင့် ကိုယ်ပိုင်အချိန်အတိုင်း လေ့လာပါ။" },
      { property: "og:title", content: "Collin AI Marketing Academy" },
      { property: "og:description", content: "AI Marketing သင်တန်းများကို မှတ်တမ်းတင်ထားသော သင်ခန်းစာများဖြင့် ကိုယ်ပိုင်အချိန်အတိုင်း လေ့လာပါ။" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
          ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
  pendingComponent: PublicPagePending,
  pendingMs: 0,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <html lang={isProgressivePublicPath(pathname) ? 'my' : 'en'}>
      <head>
        <HeadContent />
        <style>{`.academy-boot{min-height:100vh;padding:32px 24px;font-family:Arial,sans-serif}.academy-boot-brand{display:flex;align-items:center;gap:12px;font-size:20px;font-weight:600}.academy-boot-block{margin-top:32px;max-width:960px;height:240px;background:var(--surface);border:1px solid var(--border)}body:has(main)>.academy-boot,body:has([data-app-screen])>.academy-boot{display:none}`}</style>
      </head>
      <body>
        <div className="academy-boot" role="status" aria-label="Collin AI Marketing Academy ဖွင့်နေသည်"><div className="academy-boot-brand"><img src={logo.url} width="32" height="32" alt=""/>Collin AI Marketing Academy</div><p>ဖွင့်နေသည်…</p><div aria-hidden="true" className="academy-boot-block"/></div>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const initialClientOnly = router.isServer
    ? router.state.matches.some(match => match.ssr === false)
    : router.options.context.initialClientOnly;
  // Replace the exiting outlet tree as one unit at the public/auth boundary.
  const childRouteId = useRouterState({
    select: (state) => state.matches[1]?.routeId ?? "__root__",
  });

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <InitialDocumentBoundary clientOnly={initialClientOnly}><AuthProvider key={childRouteId}><OptionalNotifications popupEnabled={childRouteId !== '/auth' && childRouteId !== '/reset-password'}><Outlet /></OptionalNotifications></AuthProvider></InitialDocumentBoundary>
      <Toaster />
    </QueryClientProvider>
  );
}
