import { Dashboard, type DashboardState } from "@/components/football/Dashboard";
import { dataset } from "@/lib/data";

const STATES: DashboardState[] = ["ready", "loading", "error", "empty"];

export default async function HomePage({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const { state } = await searchParams;
  const s = STATES.find((x) => x === state) ?? "ready";
  return <Dashboard dataset={dataset} state={s} />;
}
