import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Area, AreaChart
} from "recharts";
import { formatCurrency } from "../../pages/ROICalculator";
import { TrendingDown } from "lucide-react";

const CustomTooltip = ({ active, payload, label, mode }) => {
  if (!active || !payload?.length) return null;
  const t = mode.theme;
  return (
    <div className="bg-[#0F1623] border border-white/15 rounded-xl px-4 py-3 shadow-2xl min-w-[180px]">
      <p className="text-slate-400 text-xs font-semibold mb-2">{label}</p>
      <p className="text-xs text-slate-500 mb-0.5">Cumulative Loss</p>
      <p className="text-xl font-black" style={{ color: "#f87171" }}>
        {formatCurrency(payload[0]?.value)}
      </p>
      <p className="text-[10px] text-slate-600 mt-1.5">
        Every month without action compounds this loss
      </p>
    </div>
  );
};

export default function CumulativeCOIChart({ calc, projection, mode }) {
  const months = projection === "1y" ? 12 : 60;
  const t = mode.theme;

  const data = Array.from({ length: months }, (_, i) => ({
    name: i + 1 === 1 ? "Mo 1" :
          i + 1 === months ? `Mo ${months}` :
          (i + 1) % (projection === "1y" ? 3 : 12) === 0 ? `Mo ${i + 1}` : "",
    month: i + 1,
    label: `Month ${i + 1}`,
    cumulative: calc.monthlyRevenueLeak * (i + 1),
  }));

  const total = data[data.length - 1]?.cumulative || 0;
  const midpoint = data[Math.floor(months / 2) - 1]?.cumulative || 0;

  return (
    <div className="bg-white/[0.03] border border-white/8 rounded-2xl p-5 sm:p-6 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown size={15} className="text-red-400" />
            <h3 className="font-bold text-white text-base">Cumulative Cost of Inaction</h3>
          </div>
          <p className="text-xs text-slate-500">
            Month-by-month compounding revenue loss over your {projection === "1y" ? "12-month" : "5-year"} window
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-xs text-slate-500 mb-0.5">Total if nothing changes</p>
          <p className="text-2xl font-black text-red-400 tabular-nums">{formatCurrency(total)}</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 4 }}>
          <defs>
            <linearGradient id="coiGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: "#475569", fontSize: 10, fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
            interval={0}
          />
          <YAxis
            tickFormatter={(v) => formatCurrency(v)}
            tick={{ fill: "#475569", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            width={68}
          />
          <Tooltip content={<CustomTooltip mode={mode} />} cursor={{ stroke: "rgba(255,255,255,0.1)", strokeWidth: 1, strokeDasharray: "4 4" }} />
          <ReferenceLine
            x={data[Math.floor(months / 2) - 1]?.name}
            stroke="rgba(255,255,255,0.08)"
            strokeDasharray="4 4"
            label={{ value: formatCurrency(midpoint), position: "insideTopRight", fill: "#64748b", fontSize: 10 }}
          />
          <Area
            type="monotone"
            dataKey="cumulative"
            stroke="#ef4444"
            strokeWidth={2.5}
            fill="url(#coiGradient)"
            dot={false}
            activeDot={{ r: 5, fill: "#ef4444", stroke: "#fff", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-4 pt-4 border-t border-white/6 grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-xs text-slate-500 mb-0.5">Month 1 Loss</p>
          <p className="text-sm font-black text-red-400">{formatCurrency(calc.monthlyRevenueLeak)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-0.5">Midpoint Loss</p>
          <p className="text-sm font-black text-red-400">{formatCurrency(midpoint)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500 mb-0.5">Total {projection === "1y" ? "Year 1" : "5-Year"} Loss</p>
          <p className="text-sm font-black text-red-400">{formatCurrency(total)}</p>
        </div>
      </div>
    </div>
  );
}