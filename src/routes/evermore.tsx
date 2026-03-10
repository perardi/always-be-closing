import { createFileRoute } from "@tanstack/react-router";
import { Evermore } from "../features/evermore/evermore";

export const Route = createFileRoute("/evermore")({
  component: Evermore,
});
