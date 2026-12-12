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
import { BRAND } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <title>Page Not Found | Lakzee Fitness Studio</title>
      <meta name="robots" content="noindex, nofollow" />
      <div className="max-w-md text-left">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-3xl text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you are looking for is not here. Return to the main studio
          page to explore programs or book a visit.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 text-xs font-bold uppercase tracking-[0.16em] text-yale transition-colors hover:bg-brand-deep"
          >
            Back to home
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
      <div className="max-w-md text-left">
        <h1 className="text-3xl font-bold text-foreground">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The page could not load right now. Try reloading or return to the home
          page.
        </p>
        <div className="mt-4 max-h-40 overflow-auto rounded-md border border-red-500/30 bg-red-500/10 p-3 text-left text-xs text-red-400">
          <strong>Error:</strong> {error.message}
          <br />
          <pre>{error.stack}</pre>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-yale bg-surface px-6 text-xs font-bold uppercase tracking-[0.14em] text-yale transition-colors hover:bg-yale hover:text-dust"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 text-xs font-bold uppercase tracking-[0.16em] text-yale transition-colors hover:bg-brand-deep"
          >
            Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
  {
    head: () => ({
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#0f3b59" },
        { name: "author", content: BRAND.name },
        { name: "geo.region", content: "IN-TN" },
        { name: "geo.placename", content: "Mettur Dam" },
        { name: "geo.position", content: "11.819472;77.861222" },
        { name: "ICBM", content: "11.819472, 77.861222" },
        { property: "og:site_name", content: `${BRAND.name} Studio` },
        { property: "og:locale", content: "en_IN" },
        { property: "og:type", content: "website" },
        { property: "og:image", content: `${BRAND.domain}/og-image.jpg` },
        { property: "og:image:width", content: "1920" },
        { property: "og:image:height", content: "1088" },
        {
          property: "og:image:alt",
          content:
            "Lakzee Fitness Studio strength and personal training floor in Mettur Dam",
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: `${BRAND.domain}/og-image.jpg` },
        {
          name: "twitter:image:alt",
          content:
            "Lakzee Fitness Studio strength and personal training floor in Mettur Dam",
        },
      ],
      links: [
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
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
        },
        {
          rel: "stylesheet",
          href: appCss,
        },
        { rel: "icon", href: "/favicon.png", type: "image/png" },
        { rel: "apple-touch-icon", href: "/favicon.png" },
        {
          rel: "alternate",
          type: "text/plain",
          href: "/llms.txt",
          title: "LLMs studio overview",
        },
      ],
    }),
    shellComponent: RootShell,
    component: RootComponent,
    notFoundComponent: NotFoundComponent,
    errorComponent: ErrorComponent,
  },
);

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <ScrollRestoration />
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
