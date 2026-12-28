import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { recoverFromChunkPreloadError } from "./lib/chunk-recovery";
import { routeTree } from "./routeTree.gen";

if (typeof window !== "undefined") {
  const handlePreloadError = (event: Event) => {
    try {
      recoverFromChunkPreloadError(
        event,
        window.location.pathname,
        window.sessionStorage,
        () => window.location.reload(),
      );
    } catch {
      // Keep Vite's normal error handling when browser storage is unavailable.
    }
  };

  window.addEventListener("vite:preloadError", handlePreloadError);
  if (import.meta.hot) {
    import.meta.hot.dispose(() =>
      window.removeEventListener("vite:preloadError", handlePreloadError),
    );
  }
}

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
