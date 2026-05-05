import { useState, useMemo } from "react";
import InputSidebar from "../components/roi/InputSidebar";
import BleedingDashboard from "../components/roi/BleedingDashboard";
import RevenueChart from "../components/roi/RevenueChart";
import ProjectionCards from "../components/roi/ProjectionCards";
import CTASection from "../components/roi/CTASection";
import CumulativeCOIChart from "../components/roi/CumulativeCOIChart";
import { Menu, X, Download } from "lucide-react";
import { getMode } from "../lib/modeConfig";
import { generateROIPDF } from "../lib/generatePDF";

export const formatCurrency = (value) => {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${Math.round(value).toLocaleString()}`;
};

export default function ROICalculator() {
  // Detect mode from URL param e.g. ?mode=dealership
  const urlParams = new URLSearchParams(window.location.search);
  const mode = getMode(urlParams.get("mode"));

  const [acv, setAcv] = useState(mode.id === 'Dealership' ? 8000 : 3500);
  const [monthlyLeads, setMonthlyLeads] = useState(50);
  const [closingRate, setClosingRate] = useState(20);
  const [missedLeads, setMissedLeads] = useState(15);
  const [daysOnLot, setDaysOnLot] = useState(45); // Dealership only
  const [projection, setProjection] = useState("1y");
  const [menuOpen, setMenuOpen] = useState(false);

  const DEPRECIATION_PER_DAY = 50; // $50/day per vehicle

  const calc = useMemo(() => {
    const currentCustomers = (monthlyLeads * closingRate) / 100;
    const currentMonthlyRevenue = currentCustomers * acv;
    const potentialCustomers = ((monthlyLeads + missedLeads) * closingRate) / 100;
    const potentialMonthlyRevenue = potentialCustomers * acv;
    const missedCustomersMonthly = potentialCustomers - currentCustomers;
    const multiplier = projection === "1y" ? 12 : 60;

    // Dealership-specific: depreciation bleed from aged inventory
    const monthlyDepreciationBleed = mode.id === 'Dealership'
      ? currentCustomers * daysOnLot * DEPRECIATION_PER_DAY
      : 0;

    const baseMonthlyRevenueLeak = potentialMonthlyRevenue - currentMonthlyRevenue;
    const monthlyRevenueLeak = baseMonthlyRevenueLeak + monthlyDepreciationBleed;

    return {
      currentMonthlyRevenue,
      potentialMonthlyRevenue,
      monthlyRevenueLeak,
      monthlyDepreciationBleed,
      missedCustomersMonthly,
      currentRevenue: currentMonthlyRevenue * multiplier,
      potentialRevenue: potentialMonthlyRevenue * multiplier,
      totalLeak: monthlyRevenueLeak * multiplier,
      currentCustomers,
      potentialCustomers,
    };
  }, [acv, monthlyLeads, closingRate, missedLeads, daysOnLot, projection, mode.id]);

  const inputs = {
    acv, setAcv,
    monthlyLeads, setMonthlyLeads,
    closingRate, setClosingRate,
    missedLeads, setMissedLeads,
    daysOnLot, setDaysOnLot,
    projection, setProjection,
    calc, mode,
    missedLeadsWarning: missedLeads > monthlyLeads,
  };

  const t = mode.theme;

  return (
    <div className="min-h-screen text-white font-sans" style={{ backgroundColor: t.bg }}>
      {/* Header */}
      <header
        className="sticky top-0 z-40 border-b border-white/5 backdrop-blur-xl"
        style={{ backgroundColor: `${t.headerBg}e6` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="JM Multiservices"
              className="h-14 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-3">
            <span
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium border"
              style={{ color: t.success, backgroundColor: `${t.success}18`, borderColor: `${t.success}33` }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: t.success }} />
              Live Calculation
            </span>
            {/* Mode badge */}
            <span
              className="hidden sm:inline-flex text-xs px-2.5 py-1 rounded-full font-bold border"
              style={{ color: t.accent, backgroundColor: `${t.accent}15`, borderColor: `${t.accent}33` }}
            >
              {mode.id} Mode
            </span>
            {/* Download Report */}
            <button
              onClick={() => generateROIPDF({
                calc,
                mode,
                inputs: { acv, monthlyLeads, closingRate, missedLeads, daysOnLot, projection },
              })}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold border transition-all hover:brightness-110 active:scale-95"
              style={{
                color: '#fff',
                background: `linear-gradient(90deg, ${t.accent}, ${t.accentDark})`,
                borderColor: `${t.accent}55`,
                boxShadow: `0 4px 14px ${t.accent}30`,
              }}
            >
              <Download size={11} />
              Download Report
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Sidebar */}
          <div className={`lg:w-80 flex-shrink-0 ${menuOpen ? "block" : "hidden lg:block"}`}>
            <InputSidebar {...inputs} />
          </div>
          {/* Main */}
          <main className="flex-1 min-w-0 space-y-5">
            <BleedingDashboard calc={calc} mode={mode} />
            <RevenueChart calc={calc} projection={projection} mode={mode} />
            <ProjectionCards calc={calc} projection={projection} closingRate={closingRate} missedLeads={missedLeads} acv={acv} mode={mode} />
            <CumulativeCOIChart calc={calc} projection={projection} mode={mode} />
            <CTASection calc={calc} projection={projection} mode={mode} />
          </main>
        </div>
      </div>
    </div>
  );
}