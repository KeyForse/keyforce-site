import { createFileRoute } from "@tanstack/react-router";
import { KeyForceSite } from "@/components/keyforce-site";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <KeyForceSite />;
}
