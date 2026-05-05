import jsPDF from 'jspdf'

function fmt(v) {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`
  if (v >= 1_000) return `$${(v / 1_000).toFixed(1)}K`
  return `$${Math.round(v).toLocaleString()}`
}

export function generateROIPDF({ calc, mode, inputs }) {
  const { acv, monthlyLeads, closingRate, missedLeads, daysOnLot, projection } = inputs
  const isDealer = mode.id === 'Dealership'
  const projLabel = projection === '1y' ? '1-Year' : '5-Year'

  // Accent colors: violet for General, amber for Dealership
  const accent    = isDealer ? [202, 138,   4] : [109,  40, 217]
  const accentBg  = isDealer ? [254, 243, 199] : [237, 233, 254]
  const accentBd  = isDealer ? [251, 191,  36] : [167, 139, 250]

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'letter' })
  const PW = 215.9
  const PH = 279.4
  const ML = 14
  const CW = PW - ML * 2

  // ─── HEADER ────────────────────────────────────────────────────────
  doc.setFillColor(15, 23, 42)
  doc.rect(0, 0, PW, 26, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(13)
  doc.setFont('helvetica', 'bold')
  doc.text('JM MULTISERVICES', ML, 10)

  doc.setFontSize(8)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(148, 163, 184)
  doc.text(
    `ROI Analysis Report  |  ${isDealer ? 'Dealership Inventory Mode' : 'General AI Automation Mode'}`,
    ML, 17
  )
  doc.text(
    `Specialized AI & Automation Audits  |  jmmsaudits.netlify.app`,
    ML, 23
  )

  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(7.5)
  doc.text(`Generated: ${dateStr}`, PW - ML, 17, { align: 'right' })

  // Accent rule below header
  doc.setFillColor(...accent)
  doc.rect(0, 26, PW, 1.5, 'F')

  // ─── HERO: MONTHLY REVENUE LEAK ────────────────────────────────────
  let y = 34

  doc.setFillColor(255, 241, 241)
  doc.setDrawColor(239, 68, 68)
  doc.setLineWidth(0.5)
  doc.roundedRect(ML, y, CW, 40, 3, 3, 'FD')

  // Badge
  doc.setFillColor(220, 38, 38)
  doc.roundedRect(ML + 6, y + 5, 58, 6, 1.5, 1.5, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(6.5)
  doc.setFont('helvetica', 'bold')
  doc.text(
    isDealer ? 'LOT-ROT LOSS  --  ACTIVE' : 'REVENUE BLEEDING  --  ACTIVE',
    ML + 35, y + 9, { align: 'center' }
  )

  // Main number
  doc.setTextColor(185, 28, 28)
  doc.setFontSize(30)
  doc.setFont('helvetica', 'bold')
  doc.text(fmt(calc.monthlyRevenueLeak), ML + 6, y + 28)

  doc.setFontSize(8.5)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(107, 114, 128)
  doc.text(
    isDealer ? 'Monthly Inventory Bleed' : 'Monthly Revenue Leak',
    ML + 6, y + 35
  )

  // Right: 3 COI mini-boxes
  const coiStartX = ML + CW * 0.48
  const coiW = CW - (coiStartX - ML) - 4
  const boxW = (coiW - 4) / 3
  const coiItems = [
    { label: 'Daily Loss',   value: fmt(calc.monthlyRevenueLeak / 30) },
    { label: 'Weekly Loss',  value: fmt(calc.monthlyRevenueLeak / 4.33) },
    { label: isDealer ? 'Units/Mo' : 'Deals Lost', value: calc.missedCustomersMonthly.toFixed(1) },
  ]
  coiItems.forEach((item, i) => {
    const bx = coiStartX + i * (boxW + 2)
    doc.setFillColor(255, 228, 228)
    doc.setDrawColor(252, 165, 165)
    doc.setLineWidth(0.3)
    doc.roundedRect(bx, y + 7, boxW, 24, 2, 2, 'FD')
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(185, 28, 28)
    doc.text(item.value, bx + boxW / 2, y + 21, { align: 'center' })
    doc.setFontSize(6.5)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(107, 114, 128)
    doc.text(item.label, bx + boxW / 2, y + 28, { align: 'center' })
  })

  y += 48

  // ─── BUSINESS INPUTS ───────────────────────────────────────────────
  doc.setFontSize(7)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(100, 116, 139)
  doc.text('BUSINESS INPUTS', ML, y)
  y += 4

  doc.setFillColor(248, 250, 252)
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.roundedRect(ML, y, CW, 16, 2, 2, 'FD')

  const inputData = [
    { label: isDealer ? 'Avg. Gross / Vehicle' : 'Avg. Customer Value', value: `$${Number(acv).toLocaleString()}` },
    { label: 'Monthly Leads',   value: String(monthlyLeads) },
    { label: 'Close Rate',      value: `${closingRate}%` },
    { label: isDealer ? 'Missed / Unworked' : 'Lost / Missed Leads', value: `${missedLeads}/mo` },
    ...(isDealer ? [{ label: 'Avg. Days on Lot', value: `${daysOnLot} days` }] : []),
    { label: 'Projection Window', value: projLabel },
  ]
  const inpW = CW / inputData.length
  inputData.forEach((inp, i) => {
    const cx = ML + i * inpW + inpW / 2
    doc.setFontSize(6)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 116, 139)
    doc.text(inp.label, cx, y + 6, { align: 'center' })
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(30, 41, 59)
    doc.text(inp.value, cx, y + 13, { align: 'center' })
  })

  y += 22

  // ─── DIVIDER ───────────────────────────────────────────────────────
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.line(ML, y, PW - ML, y)
  y += 6

  // ─── PROJECTION BREAKDOWN ──────────────────────────────────────────
  doc.setFontSize(7)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(100, 116, 139)
  doc.text(`${projLabel.toUpperCase()} PROJECTION BREAKDOWN`, ML, y)
  y += 4

  const projBoxes = [
    {
      label: 'Current Path',
      sub: `Closing ${calc.currentCustomers.toFixed(1)} ${isDealer ? 'vehicles' : 'customers'}/mo`,
      value: fmt(calc.currentRevenue),
      fg: [...accentBd],
      bg: [...accentBg],
      bd: [...accent],
    },
    {
      label: 'Full Potential',
      sub: `Recovering all ${missedLeads} missed leads`,
      value: fmt(calc.potentialRevenue),
      fg: [5, 150, 105],
      bg: [209, 250, 229],
      bd: [52, 211, 153],
    },
    {
      label: 'Revenue at Stake',
      sub: 'If nothing changes',
      value: fmt(calc.totalLeak),
      fg: [185, 28, 28],
      bg: [254, 226, 226],
      bd: [252, 165, 165],
    },
  ]
  const pbW = (CW - 6) / 3
  projBoxes.forEach((pb, i) => {
    const px = ML + i * (pbW + 3)
    doc.setFillColor(...pb.bg)
    doc.setDrawColor(...pb.bd)
    doc.setLineWidth(0.4)
    doc.roundedRect(px, y, pbW, 24, 2, 2, 'FD')
    doc.setFontSize(7)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...pb.fg)
    doc.text(pb.label, px + pbW / 2, y + 7, { align: 'center' })
    doc.setFontSize(6)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(100, 116, 139)
    doc.text(pb.sub, px + pbW / 2, y + 12, { align: 'center' })
    doc.setFontSize(15)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...pb.fg)
    doc.text(pb.value, px + pbW / 2, y + 21, { align: 'center' })
  })

  y += 30

  // ─── BAR CHART ─────────────────────────────────────────────────────
  doc.setFontSize(7)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(100, 116, 139)
  doc.text('REVENUE COMPARISON', ML, y)
  y += 4

  const maxBarVal = Math.max(calc.currentRevenue, calc.potentialRevenue)
  const labelW = 30
  const valueW = 20
  const barW   = CW - labelW - valueW - 4
  const BAR_H  = 7
  const BAR_GAP = 5

  const bars = [
    { label: 'Current Path',   val: calc.currentRevenue,   color: [...accent],      bg: [...accentBg] },
    { label: 'Full Potential', val: calc.potentialRevenue, color: [5, 150, 105],    bg: [209, 250, 229] },
    { label: 'Revenue Lost',   val: calc.totalLeak,        color: [185, 28, 28],    bg: [254, 226, 226] },
  ]
  bars.forEach((bar, i) => {
    const by   = y + i * (BAR_H + BAR_GAP)
    const fill = Math.max(2, (bar.val / maxBarVal) * barW)
    doc.setFontSize(7)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(71, 85, 105)
    doc.text(bar.label, ML + labelW, by + BAR_H / 2 + 1, { align: 'right' })
    doc.setFillColor(...bar.bg)
    doc.roundedRect(ML + labelW + 2, by, barW, BAR_H, 1.5, 1.5, 'F')
    doc.setFillColor(...bar.color)
    doc.roundedRect(ML + labelW + 2, by, fill, BAR_H, 1.5, 1.5, 'F')
    doc.setFontSize(7.5)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...bar.color)
    doc.text(fmt(bar.val), ML + labelW + barW + 5, by + BAR_H / 2 + 1)
  })

  y += bars.length * (BAR_H + BAR_GAP) + 4

  // ─── DIVIDER ───────────────────────────────────────────────────────
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.line(ML, y, PW - ML, y)
  y += 6

  // ─── CUMULATIVE COST OF INACTION TABLE ─────────────────────────────
  doc.setFontSize(7)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(100, 116, 139)
  doc.text('CUMULATIVE COST OF INACTION', ML, y)
  y += 4

  const milestones = projection === '1y' ? [1, 3, 6, 9, 12] : [6, 12, 24, 36, 60]
  const tColW = CW / milestones.length
  const ROW_H = 9

  doc.setFillColor(30, 41, 59)
  doc.roundedRect(ML, y, CW, ROW_H, 1.5, 1.5, 'F')
  milestones.forEach((m, i) => {
    const cx = ML + i * tColW + tColW / 2
    doc.setFontSize(7)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(255, 255, 255)
    doc.text(`Month ${m}`, cx, y + 6, { align: 'center' })
  })
  y += ROW_H

  doc.setFillColor(254, 226, 226)
  doc.rect(ML, y, CW, ROW_H, 'F')
  milestones.forEach((m, i) => {
    const cx = ML + i * tColW + tColW / 2
    doc.setFontSize(8.5)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(185, 28, 28)
    doc.text(fmt(calc.monthlyRevenueLeak * m), cx, y + 6.5, { align: 'center' })
  })
  y += ROW_H + 2

  doc.setFontSize(6.5)
  doc.setFont('helvetica', 'italic')
  doc.setTextColor(100, 116, 139)
  doc.text(
    `Based on ${fmt(calc.monthlyRevenueLeak)}/month. Cumulative losses are unrecoverable without action.`,
    ML, y
  )
  y += 8

  // ─── DIVIDER ───────────────────────────────────────────────────────
  doc.setDrawColor(226, 232, 240)
  doc.setLineWidth(0.3)
  doc.line(ML, y, PW - ML, y)
  y += 6

  // ─── CTA ───────────────────────────────────────────────────────────
  doc.setFillColor(...accent)
  doc.roundedRect(ML, y, CW, 26, 3, 3, 'F')

  const ctaFg = isDealer ? [30, 41, 59] : [255, 255, 255]
  doc.setTextColor(...ctaFg)
  doc.setFontSize(13)
  doc.setFont('helvetica', 'bold')
  doc.text(
    isDealer ? 'Kill the Lot-Rot. Move More Metal.' : 'Stop the Bleeding. Start Growing.',
    PW / 2, y + 9, { align: 'center' }
  )
  doc.setFontSize(8.5)
  doc.setFont('helvetica', 'normal')
  doc.text(
    `Every month without action costs you ${fmt(calc.monthlyRevenueLeak)}. That's ${fmt(calc.totalLeak)} over ${projLabel.toLowerCase()}.`,
    PW / 2, y + 16, { align: 'center' }
  )
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text(
    `${isDealer ? 'Book a Free Dealer Strategy Call' : 'Book a Free Strategy Call'}  |  jmmsaudits.netlify.app`,
    PW / 2, y + 23, { align: 'center' }
  )

  // ─── FOOTER ────────────────────────────────────────────────────────
  const footerY = PH - 13
  doc.setFillColor(15, 23, 42)
  doc.rect(0, footerY, PW, 13, 'F')
  doc.setTextColor(100, 116, 139)
  doc.setFontSize(7.5)
  doc.setFont('helvetica', 'normal')
  doc.text(
    'JM Multiservices LLC  |  Specialized AI & Automation Audits  |  jmmsaudits.netlify.app',
    PW / 2, footerY + 6, { align: 'center' }
  )
  doc.setTextColor(71, 85, 105)
  doc.setFontSize(6.5)
  doc.text(
    'This report is generated from user-provided estimates for illustrative ROI analysis purposes.',
    PW / 2, footerY + 11, { align: 'center' }
  )

  // ─── SAVE ──────────────────────────────────────────────────────────
  const date = new Date().toISOString().split('T')[0]
  doc.save(`JM-Multiservices-ROI-Report-${date}.pdf`)
}
