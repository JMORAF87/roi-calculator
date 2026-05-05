import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { formatCurrency } from "../../pages/ROICalculator";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0F1623] border border-white/10 rounded-xl px-4 py-3 shadow-2xl">
        <p className="text-slate-400 text-xs font-semibold mb-1.5">{label}</p>
        <p className="text-white text-base font-black">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export default function RevenueChart({ calc, projection, mode }) {
  const t = mode.theme;
  const label = projection === "1y" ? "12-Month" : "60-Month";

  const chartData = [
    { name: "Current", value: calc.currentRevenue, color: t.accent },
    { name: "Potential", value: calc.potentialRevenue, color: "#10b981" },
    { name: "Lost", value: calc.totalLeak, color: "#ef4444" },
  ];

  return (
    <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 sm:p-6 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div>
          <h3 className="font-bold text-white text-base">{label} {mode.chartTitle}</h3>
          <p className="text-xs text-slate-500 mt-0.5">{mode.chartSubtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {chartData.map(({ name, color }) => (
            <span key={name} className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
              <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: color }} />
              {name}
            </span>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} barSize={48} margin={{ top: 4, right: 4, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 11, fontWeight: 600 }} axisLine={false} tickLine={false} />
          <YAxis tickFormatter={(v) => formatCurrency(v)} tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} width={62} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.02)", radius: 6 }} />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.color} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-white/6 grid grid-cols-3 gap-3 text-center">
        {chartData.map(({ name, value, color }) => (
          <div key={name}>
            <p className="text-xs text-slate-500 mb-0.5">{name}</p>
            <p className="text-sm font-black" style={{ color }}>{formatCurrency(value)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}