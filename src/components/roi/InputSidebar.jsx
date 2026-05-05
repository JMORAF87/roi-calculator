import { DollarSign, Users, Target, AlertTriangle, Clock, Info } from "lucide-react";

const InputField = ({ label, value, onChange, prefix, suffix, icon: Icon, hint, accentColor, warning, warningText }) => (
  <div className="space-y-2">
    <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
      {Icon && <Icon size={12} className="text-slate-500" />}
      {label}
      {warning && (
        <span className="ml-auto flex items-center gap-1 text-red-400 text-[10px] font-bold normal-case">
          <Info size={10} />
          {warningText}
        </span>
      )}
    </label>
    <div className="relative flex items-center">
      {prefix && <span className="absolute left-3.5 text-slate-400 text-sm font-semibold z-10">{prefix}</span>}
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => onChange(Math.max(0, parseFloat(e.target.value) || 0))}
        className={`w-full bg-white/5 border rounded-xl py-3 text-white font-bold text-sm focus:outline-none hover:border-white/20 transition-all placeholder-slate-600
          ${prefix ? "pl-8" : "pl-4"} ${suffix ? "pr-10" : "pr-4"}
          ${warning ? "border-red-500/50" : "border-white/10"}`}
        onFocus={(e) => { e.target.style.borderColor = `${accentColor}99`; e.target.style.backgroundColor = `${accentColor}08`; }}
        onBlur={(e) => { e.target.style.borderColor = warning ? "rgba(239,68,68,0.5)" : ""; e.target.style.backgroundColor = ""; }}
      />
      {suffix && <span className="absolute right-3.5 text-slate-400 text-sm font-semibold">{suffix}</span>}
    </div>
    {hint && <p className="text-[11px] text-slate-600 leading-relaxed">{hint}</p>}
  </div>
);

export default function InputSidebar({
  acv, setAcv, monthlyLeads, setMonthlyLeads, closingRate, setClosingRate,
  missedLeads, setMissedLeads, daysOnLot, setDaysOnLot,
  projection, setProjection, calc, mode, missedLeadsWarning
}) {
  const t = mode.theme;
  const isDealer = mode.id === 'Dealership';

  return (
    <div className="lg:sticky lg:top-24 space-y-3">
      <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 space-y-5 backdrop-blur-sm">
        <div className="pb-3 border-b border-white/6">
          <h2 className="text-sm font-bold text-white">{isDealer ? 'Dealership Inputs' : 'Business Inputs'}</h2>
          <p className="text-xs text-slate-500 mt-0.5">Adjust to see real-time impact</p>
        </div>

        <InputField
          label={isDealer ? "Avg. Vehicle Gross" : "Avg. Customer Value"}
          value={acv} onChange={setAcv} prefix="$" icon={DollarSign}
          hint={isDealer ? "Total gross profit per vehicle sold" : "Total revenue per won deal or customer"}
          accentColor={t.accent}
        />
        <InputField
          label={isDealer ? "Monthly Leads / Ups" : "Monthly Leads"}
          value={monthlyLeads} onChange={setMonthlyLeads} icon={Users}
          hint={isDealer ? "Total ups or leads entering your funnel/month" : "Total leads entering your pipeline/month"}
          accentColor={t.accent}
        />
        <InputField
          label="Closing Rate"
          value={closingRate} onChange={setClosingRate} suffix="%" icon={Target}
          hint="Percentage of leads you currently convert (max 100%)"
          accentColor={t.accent}
        />
        <InputField
          label={isDealer ? "Missed / Unworked Leads" : "Missed / Lost Leads"}
          value={missedLeads} onChange={setMissedLeads} icon={AlertTriangle}
          hint={isDealer ? "Leads that never receive a video follow-up" : "Leads dropped due to slow or no follow-up"}
          accentColor={t.accent}
          warning={missedLeadsWarning}
          warningText="Exceeds total leads"
        />

        {isDealer && (
          <InputField
            label="Avg. Days on Lot"
            value={daysOnLot} onChange={setDaysOnLot} suffix="days" icon={Clock}
            hint="Average days a vehicle sits before being sold ($50/day depreciation)"
            accentColor={t.accent}
          />
        )}

        {/* Projection Toggle */}
        <div className="space-y-2 pt-1">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Projection Window</label>
          <div className="flex bg-white/5 rounded-xl p-1 gap-1">
            {[{ val: "1y", label: "1 Year" }, { val: "5y", label: "5 Years" }].map(({ val, label }) => (
              <button
                key={val}
                onClick={() => setProjection(val)}
                className="flex-1 py-2.5 text-xs font-bold rounded-lg transition-all"
                style={projection === val
                  ? { backgroundColor: t.accent, color: mode.id === 'Dealership' ? '#000' : '#fff', boxShadow: `0 4px 16px ${t.accent}40` }
                  : { color: '#64748b' }
                }
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 space-y-3 backdrop-blur-sm">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Stats</p>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">{isDealer ? 'Vehicles sold/mo' : 'Current customers/mo'}</span>
            <span className="text-sm font-bold" style={{ color: t.accentLight }}>{calc.currentCustomers.toFixed(1)}</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-1">
            <div className="h-1 rounded-full transition-all" style={{ backgroundColor: t.accent, width: `${Math.min((calc.currentCustomers / (calc.potentialCustomers || 1)) * 100, 100)}%` }} />
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-slate-500">{isDealer ? 'Potential vehicles/mo' : 'Potential customers/mo'}</span>
            <span className="text-sm font-bold text-emerald-400">{calc.potentialCustomers.toFixed(1)}</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-1">
            <div className="bg-emerald-500 h-1 rounded-full w-full" />
          </div>
        </div>
        {isDealer && (
          <div className="pt-2 border-t border-white/6">
            <p className="text-xs text-slate-500">Depreciation bleed/mo</p>
            <p className="text-sm font-black text-yellow-400 mt-0.5">
              {calc.monthlyDepreciationBleed.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 })}
            </p>
          </div>
        )}
        <div className="pt-1 border-t border-white/6">
          <p className="text-xs text-slate-500">Gap to close</p>
          <p className="text-base font-black text-red-400 mt-0.5">
            {calc.missedCustomersMonthly.toFixed(1)} {isDealer ? 'vehicles/mo' : 'customers/mo'}
          </p>
        </div>
      </div>
    </div>
  );
}