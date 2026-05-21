import { useMemo, useState } from 'react'
import { Search, ChevronUp, ChevronDown } from 'lucide-react'

const ROW_HEIGHT = 42
const VIEWPORT_HEIGHT = 440

export default function SmartDataTable({ rows, onEdit, onUndo, canUndo }) {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('churnProbability')
  const [direction, setDirection] = useState('desc')
  const [scrollTop, setScrollTop] = useState(0)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((row) => {
      const name = String(row.customerName || '').toLowerCase()
      const id = String(row.customerId || '').toLowerCase()
      return name.includes(q) || id.includes(q)
    })
  }, [rows, search])

  const sorted = useMemo(() => {
    const list = [...filtered]
    list.sort((a, b) => {
      const av = a[sortBy]
      const bv = b[sortBy]
      if (typeof av === 'string' || typeof bv === 'string') {
        return direction === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av))
      }
      return direction === 'asc' ? Number(av) - Number(bv) : Number(bv) - Number(av)
    })
    return list
  }, [filtered, sortBy, direction])

  const start = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - 8)
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 16
  const visible = sorted.slice(start, start + visibleCount)
  const topPad = start * ROW_HEIGHT
  const bottomPad = Math.max(0, (sorted.length - (start + visible.length)) * ROW_HEIGHT)

  const columns = [
    { key: 'customerId', label: 'Customer ID' },
    { key: 'customerName', label: 'Name' },
    { key: 'planTier', label: 'Plan' },
    { key: 'churnProbability', label: 'Churn %' },
    { key: 'healthScore', label: 'Health' },
    { key: 'monthlySpend', label: 'Spend' },
    { key: 'daysSinceActive', label: 'Recency' },
    { key: 'retentionAction', label: 'Action' },
  ]

  const sort = (key) => {
    if (sortBy === key) {
      setDirection((d) => (d === 'asc' ? 'desc' : 'asc'))
      return
    }
    setSortBy(key)
    setDirection('asc')
  }

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <h3 className="text-base font-bold text-slate-900 dark:text-white">Smart Customer Table</h3>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or ID"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 pl-8 pr-3 py-2 text-sm"
            />
          </div>
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium disabled:opacity-50"
          >
            Undo Last Edit
          </button>
        </div>
      </div>

      <div className="px-4 py-2 text-xs text-slate-500">{sorted.length.toLocaleString()} matching customers</div>

      <div className="px-4 pb-4 overflow-x-auto">
        <table className="w-full min-w-[980px] text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700">
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => sort(col.key)}
                  className="text-left py-2 font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {sortBy === col.key ? (direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />) : null}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
        </table>

        <div
          style={{ height: VIEWPORT_HEIGHT }}
          onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          className="overflow-auto border-b border-slate-100 dark:border-slate-800"
        >
          <table className="w-full min-w-[980px] text-sm">
            <tbody>
              {topPad > 0 && (
                <tr style={{ height: topPad }}>
                  <td colSpan={columns.length} />
                </tr>
              )}
              {visible.map((row) => (
                <tr key={row.customerId} className="border-b border-slate-100 dark:border-slate-800" style={{ height: ROW_HEIGHT }}>
                  <td>{row.customerId}</td>
                  <td>{row.customerName}</td>
                  <td>{row.planTier}</td>
                  <td>{row.churnProbability.toFixed(1)}%</td>
                  <td>{row.healthScore}</td>
                  <td>${row.monthlySpend.toFixed(2)}</td>
                  <td>{row.daysSinceActive}d</td>
                  <td>
                    <input
                      value={row.retentionAction}
                      onChange={(e) => onEdit(row.customerId, 'retentionAction', e.target.value)}
                      className="w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1"
                    />
                  </td>
                </tr>
              ))}
              {bottomPad > 0 && (
                <tr style={{ height: bottomPad }}>
                  <td colSpan={columns.length} />
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
