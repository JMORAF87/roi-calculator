import { TrendingDown } from "lucide-react";
import { formatCurrency } from "../../pages/ROICalculator";

export default function BleedingDashboard({ calc, mode }) {
  const t = mode.theme;
  const isDealer = mode.id === 'Dealership';

  const coiValues = [
    formatCurrency(calc.monthlyRevenueLeak / 30),
    formatCurrency(calc.monthlyRevenueLeak / 4.33),
    isDealer
      ? `${calc.missedCustomersMonthly.toFixed(1)} vehicles`
      : `${calc.missedCustomersMonthly.toFixed(1)} deals`,
  ];

  return (
    <div className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${mode.theme.bleedBorder} ${mode.theme.bleedBg}`}>
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: `${t.danger}18` }} />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: `${t.danger}12` }} />

      <div className="relative p-6 sm:p-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5 border" style={{ backgroundColor: `${t.danger}18`, borderColor: `${t.danger}33` }}>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: t.danger }} />
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ backgroundColor: t.danger }} />
          </span>
          <span className="text-xs font-bold tracking-wider uppercase" style={{ color: t.dangerLight }}>{mode.bleedBadge}</span>
        </div>

        {/* Main number */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-5 mb-4">
          <div>
            <p className="text-slate-400 text-sm font-medium mb-1">{mode.bleedLabel}</p>
            <p className="text-5xl sm:text-6xl xl:text-7xl font-black tabular-nums tracking-tight leading-none" style={{ color: '#f87171' }}>
              {formatCurrency(calc.monthlyRevenueLeak)}
            </p>
            <p className="text-lg font-bold mt-1" style={{ color: `${t.danger}80` }}>{mode.bleedUnit}</p>
          </div>
          <div className="flex items-center gap-2 pb-2">
            <TrendingDown size={20} style={{ color: t.danger }} />
            <span className="text-red-400/70 text-sm font-medium">Every. Single. Month.</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm max-w-2xl leading-relaxed mb-4">
          {mode.bleedDescription(calc.monthlyRevenueLeak, formatCurrency)}
        </p>

        {/* Dealership: depreciation breakdown */}
        {isDealer && calc.monthlyDepreciationBleed > 0 && (
          <div className="mb-4 p-3 rounded-xl border" style={{ backgroundColor: `${t.accent}10`, borderColor: `${t.accent}25` }}>
            <p className="text-xs font-semibold mb-1" style={{ color: t.accentLight }}>Lot-Rot Depreciation Breakdown</p>
            <p className="text-sm text-slate-400">
              <span className="font-bold text-white">{formatCurrency(calc.monthlyDepreciationBleed)}/mo</span> in depreciation
              ({calc.currentCustomers.toFixed(1)} vehicles × avg days on lot × $50/day)
            </p>
          </div>
        )}

        {/* COI Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {mode.coiLabels.map((label, i) => (
            <div key={label} className="rounded-xl px-4 py-3 border" style={{ backgroundColor: `${t.danger}10`, borderColor: `${t.danger}20` }}>
              <p className="text-xs font-medium" style={{ color: `${t.dangerLight}90` }}>{label}</p>
              <p className="text-xl font-black text-red-300 mt-0.5">{coiValues[i]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}