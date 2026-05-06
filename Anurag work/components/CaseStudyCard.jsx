export default function CaseStudyCard({ item, compact = false }) {
  return (
    <article className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-md shadow-slate-200/70">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-heading text-xl font-bold text-brand-primary">
          {item.business}
        </h3>
        <span className="rounded-full bg-brand-cloud px-3 py-1 text-xs font-semibold text-brand-primary">
          {item.type}
        </span>
      </div>
      <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-700">
        <div>
          <p className="font-semibold text-slate-900">Problem</p>
          <p>{item.problem}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Solution</p>
          <p>{item.solution}</p>
        </div>
        <div className="rounded-2xl bg-brand-primary px-4 py-3 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-slate-300">Result</p>
          <p className="mt-1 font-heading text-xl font-bold">{item.result}</p>
        </div>
      </div>
      {compact ? null : (
        <div className="mt-5 rounded-2xl bg-slate-50 p-3 text-xs text-slate-600">
          KPI breakdown available in strategy call.
        </div>
      )}
    </article>
  );
}
