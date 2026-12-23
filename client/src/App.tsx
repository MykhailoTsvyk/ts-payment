import { useEffect, useState } from "react";
import { api, type HealthResponse } from "./api";

type State =
  | { kind: "loading" }
  | { kind: "ok"; data: HealthResponse }
  | { kind: "error"; message: string };

export default function App() {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    api
      .health()
      .then((data) => setState({ kind: "ok", data }))
      .catch((err: unknown) =>
        setState({ kind: "error", message: err instanceof Error ? err.message : String(err) }),
      );
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="mb-6 text-3xl font-bold text-brand">TS Payment</h1>
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-lg font-semibold">Server status</h2>
          {state.kind === "loading" && <p className="text-gray-500">Checking…</p>}
          {state.kind === "ok" && (
            <p className="text-emerald-700">
              ✅ {state.data.status}: up {state.data.uptime.toFixed(1)}s
            </p>
          )}
          {state.kind === "error" && <p className="text-red-700">❌ {state.message}</p>}
        </section>
      </div>
    </main>
  );
}
