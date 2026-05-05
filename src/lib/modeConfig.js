/**
 * MODE CONFIGURATION
 * Change APP_MODE here OR pass ?mode=dealership in the URL to override.
 * Options: 'General' | 'Dealership'
 */
export const APP_MODE = 'General';

export const MODES = {
  General: {
    id: 'General',
    appTitle: 'ROI Calculator',
    appSubtitle: 'Cost of Inaction Analysis',
    bleedBadge: 'Revenue Bleeding — Right Now',
    bleedLabel: 'Monthly Revenue Leak',
    bleedUnit: '/month',
    bleedDescription: (monthlyLeak, fmtFn) =>
      `You are leaving ${fmtFn(monthlyLeak)} on the table every month by not recovering your missed leads. This is not theoretical — it is money your competitors are collecting instead.`,
    coiLabels: ['Daily Cost of Inaction', 'Weekly Cost of Inaction', 'Missed Customers/Month'],
    chartTitle: 'Revenue Breakdown',
    chartSubtitle: 'Current performance vs. full potential',
    growthLabel: 'Growth Opportunity',
    currentPathLabel: 'Current Path',
    projectionCopy: (missedLeads, closingRate, period, fmtFn) =>
      `If you recover all ${missedLeads} missed leads/month and close them at your current ${closingRate}% rate over the next ${period}.`,
    ctaAuditLabel: 'Free 30-Min ROI Audit',
    ctaHeadline: ['Stop the Bleeding.', 'Start Growing.'],
    ctaBodyPrefix: 'Every month you wait costs you',
    ctaBodySuffix: 'in lost revenue you will never recover.',
    ctaButtonText: 'Book a Free Strategy Call',
    ctaFootnote: 'No commitment · No credit card · 30-minute call',
    theme: {
      accent: '#8b5cf6',       // violet
      accentLight: '#a78bfa',
      accentDark: '#6d28d9',
      danger: '#ef4444',
      dangerLight: '#fca5a5',
      success: '#10b981',
      gradient: 'from-violet-600 to-indigo-600',
      gradientHover: 'hover:from-violet-500 hover:to-indigo-500',
      bleedBorder: 'border-red-500/20',
      bleedBg: 'from-red-950/40 via-[#0D0810]/60 to-[#080C14]',
      ctaBorder: 'border-violet-500/20',
      ctaBg: 'from-violet-950/50 via-[#0A0C18] to-[#080C14]',
      bg: '#080C14',
      headerBg: '#080C14',
    },
  },
  Dealership: {
    id: 'Dealership',
    appTitle: 'Inventory ROI',
    appSubtitle: 'Aged Inventory Bleed Analysis',
    bleedBadge: 'Lot-Rot Loss — Right Now',
    bleedLabel: 'Monthly Inventory Bleed',
    bleedUnit: '/month',
    bleedDescription: (monthlyLeak, fmtFn) =>
      `Your lot is hemorrhaging ${fmtFn(monthlyLeak)} every month in depreciation, missed gross, and aged inventory carrying costs. Every day a vehicle sits unsold is money evaporating.`,
    coiLabels: ['Daily Lot-Rot Cost', 'Weekly Bleed', 'Vehicles Aging Out/Month'],
    chartTitle: 'Inventory Revenue Breakdown',
    chartSubtitle: 'Current lot performance vs. optimized turnover',
    growthLabel: 'Vehicle Turnover Opportunity',
    currentPathLabel: 'Current Lot Path',
    projectionCopy: (missedLeads, closingRate, period, fmtFn) =>
      `If you convert ${missedLeads} more aged-inventory leads/month at your current ${closingRate}% close rate and cut average days on lot over the next ${period}.`,
    ctaAuditLabel: 'Free Dealer ROI Audit',
    ctaHeadline: ['Kill the Lot-Rot.', 'Move More Metal.'],
    ctaBodyPrefix: 'Every day your aged inventory sits costs you',
    ctaBodySuffix: 'in total lot-rot loss that reels and digital retargeting can prevent.',
    ctaButtonText: 'Book a Free Dealer Strategy Call',
    ctaFootnote: 'Dealership-specific · No commitment · 30 minutes',
    theme: {
      accent: '#eab308',       // yellow
      accentLight: '#fde047',
      accentDark: '#ca8a04',
      danger: '#ef4444',
      dangerLight: '#fca5a5',
      success: '#eab308',
      gradient: 'from-yellow-500 to-amber-600',
      gradientHover: 'hover:from-yellow-400 hover:to-amber-500',
      bleedBorder: 'border-yellow-500/30',
      bleedBg: 'from-yellow-950/40 via-[#0D0A00]/60 to-[#080600]',
      ctaBorder: 'border-yellow-500/30',
      ctaBg: 'from-yellow-950/50 via-[#0D0A00] to-[#080600]',
      bg: '#080600',
      headerBg: '#080600',
    },
  },
};

export function getMode(urlParam) {
  const param = urlParam?.toLowerCase();
  if (param === 'dealership') return MODES.Dealership;
  if (param === 'general') return MODES.General;
  return MODES[APP_MODE] || MODES.General;
}