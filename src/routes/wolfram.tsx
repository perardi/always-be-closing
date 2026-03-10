import { createFileRoute } from "@tanstack/react-router";
import { Wolfram } from "../features/wolfram/wolfram";

export const Route = createFileRoute("/wolfram")({
  component: Wolfram,
});
