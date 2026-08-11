import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  ScrollRestoration,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { BRAND, STRUCTURED_DATA } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold tracking-[0.18em] uppercase text-foreground">KEEP MOVING.</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for couldn't be found.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="grid min-h-14 place-items-center bg-brand px-6 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-brand-deep"
          >
            [ BACK TO HOME ]
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-[0.18em] uppercase text-foreground">
          KEEP MOVING.
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page couldn't load right now. You can try refreshing or head back home.
        </p>
        <div className="mt-4 text-left text-xs text-red-500 overflow-auto max-h-40 bg-red-500/10 p-2 rounded">
          <strong>Error:</strong> {error.message}
          <br />
          <pre>{error.stack}</pre>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="grid min-h-14 place-items-center border border-border bg-background px-6 text-sm font-bold uppercase tracking-[0.18em] text-foreground transition-colors hover:border-brand hover:text-brand"
          >
            Try again
          </button>
          <a
            href="/"
            className="grid min-h-14 place-items-center bg-brand px-6 text-sm font-bold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-brand-deep"
          >
            [ BACK TO HOME ]
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lakzee Fitness Studio" },
      {
        name: "description",
        content: "Lakzee Fitness Studio — premium gym, personal training and transformations in Mettur Dam.",
      },
      { name: "author", content: "Lakzee Fitness" },
      { property: "og:title", content: "Lakzee Fitness Studio" },
      {
        property: "og:description",
        content: "Lakzee Fitness Studio — premium gym, personal training and transformations in Mettur Dam.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${BRAND.domain}/og-image.jpg` },
      { property: "og:url", content: BRAND.domain },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: BRAND.domain },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous" as const,
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700;800&family=Bebas+Neue&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <ScrollProgress />
        {children}
        <ScrollRestoration />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
