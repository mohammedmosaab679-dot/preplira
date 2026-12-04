import { createFileRoute, redirect } from "@tanstack/react-router";

// preplira.fyi opens the public homepage, so new visitors and search engines see what Preplira
// offers before being asked to sign up. The homepage links to log in and create an account.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/home", replace: true, statusCode: 301 });
  },
});
