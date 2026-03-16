import { Suspense, lazy } from "react";

const DashboardPage = lazy(() => import("./DashboardPage").then((m) => ({ default: m.DashboardPage })));

export function DashboardPageLazy() {
  return (
    <Suspense fallback={<p>Chargement du dashboard...</p>}>
      <DashboardPage />
    </Suspense>
  );
}

