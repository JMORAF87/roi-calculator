import { ArrowRight, Phone } from "lucide-react";
import { formatCurrency } from "../../pages/ROICalculator";

export default function CTASection({ calc, projection, mode }) {
  const t = mode.theme;
  const label = projection === "1y" ? "year" : "5 years";

  return (
    <div className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br ${t.ctaBorder} ${t.ctaBg}`}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: `${t.accent}15` }} />
      <div className="absolute bottom-0 right-0 w-64 h-32 rounded-full blur-2xl pointer-events-none" style={{ backgroundColor: `${t.accentDark}15` }} />

      <div className="relative p-7 sm:p-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 mb-5 border" style={{ backgroundColor: `${t.accent}18`, borderColor: `${t.accent}33` }}>
          <Phone size={11} style={{ color: t.accent }} />
          <span className="text-xs font-bold tracking-wider uppercase" style={{ color: t.accent }}>
            {mode.ctaAuditLabel}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-3">
          {mode.ctaHeadline[0]}<br />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(90deg, ${t.accent}, ${t.accentDark})` }}>
            {mode.ctaHeadline[1]}
          </span>
        </h3>

        <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed mb-7">
          {mode.ctaBodyPrefix}{" "}
          <strong className="text-red-400">{formatCurrency(calc.monthlyRevenueLeak)}</strong>.{" "}
          Over {label}, that's{" "}
          <strong className="text-red-400">{formatCurrency(calc.totalLeak)}</strong>{" "}
          {mode.ctaBodySuffix}
        </p>

        <a
          href={import.meta.env.VITE_BOOKING_URL || 'https://jmmsaudits.netlify.app'}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2.5 font-bold px-8 py-3.5 rounded-xl text-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
          style={{
            background: `linear-gradient(90deg, ${t.accent}, ${t.accentDark})`,
            color: mode.id === 'Dealership' ? '#000' : '#fff',
            boxShadow: `0 8px 24px ${t.accent}30`,
          }}
        >
          {mode.ctaButtonText}
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
        </a>

        <p className="text-xs text-slate-600 mt-4">{mode.ctaFootnote}</p>
      </div>
    </div>
  );
}