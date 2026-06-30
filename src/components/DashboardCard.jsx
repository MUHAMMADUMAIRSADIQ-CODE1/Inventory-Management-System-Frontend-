const colorMap = {
  blue: {
    badge: "bg-blue-50 text-blue-600 ring-blue-100",
    accent: "from-blue-500/10 via-blue-500/5 to-transparent",
  },
  amber: {
    badge: "bg-amber-50 text-amber-600 ring-amber-100",
    accent: "from-amber-500/10 via-amber-500/5 to-transparent",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    accent: "from-emerald-500/10 via-emerald-500/5 to-transparent",
  },
  violet: {
    badge: "bg-violet-50 text-violet-600 ring-violet-100",
    accent: "from-violet-500/10 via-violet-500/5 to-transparent",
  },
};

const DashboardCard = ({
  title,
  value,
  icon: Icon,
  color = "blue",
  suffix = "",
  formatValue,
}) => {
  const palette = colorMap[color] || colorMap.blue;
  const displayValue = formatValue ? formatValue(value) : value;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-6">
      <div className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${palette.accent}`} />
      <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-slate-50/80 blur-3xl transition-opacity duration-200 group-hover:opacity-100" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            {title}
          </p>
          <div className="mt-3 flex w-full flex-wrap items-end gap-2">
            <h3 className="block max-w-full break-all text-xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-3xl">
              {displayValue}
            </h3>
            {suffix && (
              <span className="pb-0.5 text-sm font-medium text-slate-500 sm:text-base">
                {suffix}
              </span>
            )}
          </div>
          <div className="mt-4 h-px w-12 bg-slate-200" />
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-2xl ring-1 sm:h-12 sm:w-12 sm:self-auto ${palette.badge}`}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
