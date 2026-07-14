import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import {
  DefaultErrorComponent,
  DefaultNotFoundComponent,
} from "./components/router-defaults";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // Retry transient network failures once, but skip 4xx (client) errors.
        retry: (failureCount, error) => {
          const status =
            typeof error === "object" && error && "status" in error
              ? (error as { status?: number }).status
              : undefined;
          if (status && status >= 400 && status < 500) return false;
          return failureCount < 1;
        },
        staleTime: 30_000,
      },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent,
    defaultNotFoundComponent: DefaultNotFoundComponent,
  });

  return router;
};

