import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { routeTree } from "./routeTree.gen";
import { getRequestNonce } from "./lib/response-security.server";

const readNonce = createIsomorphicFn()
  .server(getRequestNonce)
  .client(() => document.querySelector<HTMLMetaElement>('meta[property="csp-nonce"]')?.content);

export const getRouter = () => {
  const queryClient = new QueryClient();
  const nonce = readNonce();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    ssr: nonce === undefined ? {} : { nonce },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
