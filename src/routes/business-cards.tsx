import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/business-cards")({
  component: () => <Outlet />,
});
