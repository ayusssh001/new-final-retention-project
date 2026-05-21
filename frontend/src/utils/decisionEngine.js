const clamp = (n, min = 0, max = 100) => Math.max(min, Math.min(max, n))

const normalize = (value, min, max) => {
  if (max <= min) return 0
  return clamp(((value - min) / (max - min)) * 100)
}

export const computeHealthScore = (customer, bounds) => {
  const usageScore = normalize(customer.usage, bounds.usage.min, bounds.usage.max)
  const spendScore = normalize(customer.monthlySpend, bounds.monthlySpend.min, bounds.monthlySpend.max)
  const tenureScore = normalize(customer.tenureMonths, bounds.tenureMonths.min, bounds.tenureMonths.max)
  const recencyScore = 100 - normalize(customer.daysSinceActive, bounds.daysSinceActive.min, bounds.daysSinceActive.max)

  return Math.round((usageScore * 0.35) + (spendScore * 0.2) + (tenureScore * 0.2) + (recencyScore * 0.25))
}

export const riskFromChurn = (churnProbability) => {
  if (churnProbability >= 70) return 'HIGH'
  if (churnProbability >= 40) return 'MEDIUM'
  return 'LOW'
}

export const buildFeatureImportance = (rows) => {
  if (!rows.length) return []

  const withMeans = [
    { key: 'daysSinceActive', label: 'Recency Gap', direction: 1 },
    { key: 'monthlySpend', label: 'Monthly Spend', direction: -1 },
    { key: 'tenureMonths', label: 'Tenure', direction: -1 },
    { key: 'supportTickets', label: 'Support Tickets', direction: 1 },
    { key: 'usage', label: 'Usage', direction: -1 },
  ].map((feature) => {
    let total = 0
    for (const row of rows) total += Number(row[feature.key] || 0)
    const mean = total / rows.length

    let weightedDiff = 0
    for (const row of rows) {
      const diff = Number(row[feature.key] || 0) - mean
      weightedDiff += Math.abs(diff * (Number(row.churnProbability || 0) / 100))
    }

    return {
      ...feature,
      score: weightedDiff / rows.length,
    }
  })

  const maxScore = Math.max(...withMeans.map((x) => x.score), 1)
  return withMeans
    .map((item) => ({
      feature: item.label,
      impact: Math.round((item.score / maxScore) * 100),
      direction: item.direction,
    }))
    .sort((a, b) => b.impact - a.impact)
}

export const estimateRetentionROI = (rows) => {
  const highRisk = rows.filter((r) => r.riskLevel === 'HIGH')
  const recoverableRevenue = highRisk.reduce((sum, row) => sum + (row.monthlySpend * (row.churnProbability / 100)), 0)
  const interventionCost = highRisk.length * 18
  const savedRevenue = recoverableRevenue * 0.45
  const roi = interventionCost > 0 ? ((savedRevenue - interventionCost) / interventionCost) * 100 : 0

  return {
    highRiskCustomers: highRisk.length,
    revenueAtRisk: Math.round(recoverableRevenue),
    interventionCost: Math.round(interventionCost),
    expectedSavedRevenue: Math.round(savedRevenue),
    roiPercent: Math.round(roi),
  }
}

export const segmentBreakdown = (rows) => {
  const bucket = new Map()

  for (const row of rows) {
    const key = row.planTier || 'Unknown'
    if (!bucket.has(key)) {
      bucket.set(key, {
        segment: key,
        customers: 0,
        highRisk: 0,
        totalChurn: 0,
        avgHealth: 0,
      })
    }
    const entry = bucket.get(key)
    entry.customers += 1
    entry.totalChurn += row.churnProbability
    entry.avgHealth += row.healthScore
    if (row.riskLevel === 'HIGH') entry.highRisk += 1
  }

  return [...bucket.values()]
    .map((entry) => ({
      segment: entry.segment,
      customers: entry.customers,
      highRisk: entry.highRisk,
      churnRate: Number((entry.totalChurn / entry.customers).toFixed(1)),
      avgHealth: Number((entry.avgHealth / entry.customers).toFixed(1)),
    }))
    .sort((a, b) => b.churnRate - a.churnRate)
}

export const csvStringify = (rows) => {
  if (!rows.length) return ''
  const headers = Object.keys(rows[0])
  const body = rows.map((row) => headers.map((h) => {
    const value = row[h] ?? ''
    const out = String(value).replaceAll('"', '""')
    return /[",\n]/.test(out) ? `"${out}"` : out
  }).join(','))

  return `${headers.join(',')}\n${body.join('\n')}`
}
