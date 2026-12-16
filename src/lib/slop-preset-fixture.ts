// @stagecraft-slop-fixture: sample bad/clean TSX snippets for the live Anti-Slop Gate playground.
export const SLOP_PRESET_BAD = `// Generic AI-generated draft (triggers anti-slop gate)
export function OperationsView() {
  const data = useQuery('/api/shipments');
  return (
    <div className="dashboard grid grid-cols-4 gap-4 rounded-2xl">
      <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-sky-400">
        <Sparkles /> Optimize Total Revenue
      </button>
      <a href="#">Active Users · Conversion Rate</a>
    </div>
  );
}`;

export const SLOP_PRESET_CLEAN = `// Stagecraft Task-First Screen (0 errors, 0 warnings)
export function DelayedShipmentsQueue({ state }: { state: "default" | "loading" | "empty" | "error" }) {
  if (state === "loading") return <div className="rounded-xl p-4">Loading queue...</div>;
  if (state === "error") return <div className="rounded-xl p-4">Feed timed out. Retry.</div>;
  if (state === "empty") return <div className="rounded-xl p-4">No delayed shipments.</div>;
  return (
    <div className="rounded-xl border p-4">
      <button type="button" onClick={() => console.log("assigned")} className="rounded-lg px-3 py-2">
        Assign to me
      </button>
    </div>
  );
}`;
