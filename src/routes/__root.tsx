import { createRootRoute, Outlet } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { Nav } from "../components/nav";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-surface text-text-primary">
      <Nav />
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
    </div>
  );
}
