import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, HeadContent } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { RouteError, RouteNotFound } from "@/components/site/RouteStates";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "CarbonZ" },
      { name: "description", content: "Build with AI. Keep your keys to yourself." },
    ],
  }),
  component: RootComponent,
  notFoundComponent: RouteNotFound,
  errorComponent: RouteError,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <Outlet />
      <Toaster theme="light" position="bottom-center" />
    </QueryClientProvider>
  );
}
