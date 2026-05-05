import { TrendingUp, Target, Zap } from "lucide-react";
import { formatCurrency } from "../../pages/ROICalculator";

export default function ProjectionCards({ calc, projection, closingRate, missedLeads, acv, mode }) {
  const label = projection === "1y" ? "1-Year" : "5-Year";
  const period = projection === "1y" ? "12 months" : "5 years";
  const t = mode.theme;
  const isDealer = mode.id === 'Dealership';

  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {/* Growth Opportunity */}
      <div className="sm:col-span-2 relative overflow-hidden bg-white/[0.03] border rounded-2xl p-5 sm:p-6" style={{ borderColor: `${t.success}25` }}>
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full blur-2xl pointer-events-none" style={{ backgroundColor: `${t.success}10` }} />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${t.success}18` }}>
              <TrendingUp size={14} style={{ color: t.success }} />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: t.success }}>
              {label} {mode.growthLabel}
            </span>
          </div>
          <p className="text-4xl font-black tabular-nums tracking-tight mb-2" style={{ color: t.id === 'Dealership' ? t.accentLight : '#6ee7b7' }}>
            {formatCurrency(calc.potentialRevenue)}
          </p>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">
            {mode.projectionCopy(missedLeads, closingRate, period, formatCurrency)}
          </p>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 border" style={{ backgroundColor: `${t.success}12`, borderColor: `${t.success}30` }}>
            <Zap size={12} style={{ color: t.success }} />
            <span className="text-sm font-bold" style={{ color: t.id === 'Dealership' ? t.accentLight : '#6ee7b7' }}>
              +{formatCurrency(calc.totalLeak)} uplift vs. doing nothing
            </span>
          </div>
        </div>
      </div>

      {/* Current Trajectory */}
      <div className="relative overflow-hidden bg-white/[0.03] border border-white/8 rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${t.accent}18` }}>
            <Target size={14} style={{ color: t.accent }} />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: t.accent }}>
            {mode.currentPathLabel}
          </span>
        </div>
        <p className="text-3xl font-black tabular-nums tracking-tight mb-2" style={{ color: t.accentLight }}>
          {formatCurrency(calc.currentRevenue)}
        </p>
        <p className="text-slate-500 text-xs leading-relaxed mb-4">
          {isDealer
            ? `Selling ${calc.currentCustomers.toFixed(1)} vehicles/month at your existing close rate.`
            : `Closing ${calc.currentCustomers.toFixed(1)} customers/month at your existing rate.`}
        </p>
        <div className="space-y-2 pt-3 border-t border-white/6">
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">{isDealer ? 'Gross/vehicle' : 'Revenue/customer'}</span>
            <span className="text-xs font-bold text-slate-300">{formatCurrency(acv)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Monthly revenue</span>
            <span className="text-xs font-bold" style={{ color: t.accentLight }}>{formatCurrency(calc.currentMonthlyRevenue)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">Potential monthly</span>
            <span className="text-xs font-bold text-emerald-300">{formatCurrency(calc.potentialMonthlyRevenue)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}