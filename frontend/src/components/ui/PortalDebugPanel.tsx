import type { PortalDebugInfo } from "../../lib/blogPortal";

export function PortalDebugPanel({ debug }: { debug: PortalDebugInfo }) {
  const statusLabel = debug.enabled ? "Active" : "Disabled";
  return (
    <section className="mt-16 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500 font-semibold">Portal Debug</p>
          <h2 className="text-xl font-semibold text-slate-900">Blog Portal Integration Status</h2>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${debug.enabled ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
          {statusLabel}
        </span>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-3xl bg-white p-4 border border-slate-200">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Portal URL</p>
          <p className="mt-2 text-sm text-slate-800 break-all">{debug.portalDomain || "Not configured"}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 border border-slate-200">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Request URL</p>
          <p className="mt-2 text-sm text-slate-800 break-all">{debug.requestUrl || "—"}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 border border-slate-200">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Client ID</p>
          <p className="mt-2 text-sm text-slate-800 break-all">{debug.clientId || "Not configured"}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 border border-slate-200">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Response Status</p>
          <p className="mt-2 text-sm text-slate-800">{debug.status ? `${debug.status} ${debug.statusText ?? ""}` : "No response"}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 border border-slate-200">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Blogs Loaded</p>
          <p className="mt-2 text-sm text-slate-800">{debug.blogsLoaded}</p>
        </div>
        <div className="rounded-3xl bg-white p-4 border border-slate-200">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Error</p>
          <p className="mt-2 text-sm text-red-600">{debug.errorMessage || "None"}</p>
        </div>
      </div>
      {debug.responseBodySnippet ? (
        <div className="mt-6 rounded-3xl bg-slate-950/5 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900 mb-2">Response Body Snippet</p>
          <pre className="whitespace-pre-wrap break-words text-slate-700">{debug.responseBodySnippet}</pre>
        </div>
      ) : null}
    </section>
  );
}
