import { lazy, Suspense, useState } from "react";
import { Button } from "@/components/brand";

const ExplainerDialog = lazy(() => import("./ExplainerDialog").then((module) => ({ default: module.ExplainerDialog })));

export function ExplainerLauncher() {
  const [requested, setRequested] = useState(false);
  if (!requested) {
    return <Button variant="outline" size="l" onClick={() => setRequested(true)}>Watch it in 45 seconds</Button>;
  }
  return (
    <Suspense fallback={<Button variant="outline" size="l" disabled>Watch it in 45 seconds</Button>}>
      <ExplainerDialog defaultOpen trigger={<Button variant="outline" size="l">Watch it in 45 seconds</Button>} />
    </Suspense>
  );
}
