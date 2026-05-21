import { useEffect, useState } from 'react'
import { customerApi } from '../services/api'
import { Card } from '../components/ui/Card'
import { Spinner } from '../components/ui'
import { fmt, contractLabel, internetLabel } from '../utils/helpers'
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell, Legend, RadarChart,
  PolarGrid, PolarAngleAxis, Radar
} from 'recharts'

const RISK_COLORS = { HIGH: '#ef4444', MEDIUM: '#f59e0b', LOW: '#22c55e' }

export default function AnalyticsPage() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    customerApi.getAll()
      .then(r => setCustomers(r.data))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex justify-center h-64 items-center"><Spinner size="lg" /></div>

  const scatterData = customers.map(c => ({
    x: c.tenure, y: c.monthlyCharges, z: c.churnProbability,
    risk: c.riskLevel, name: c.name,
  }))

  const contractDist = [0, 1, 2].map(v => ({
    name: contractLabel(v),
    count: customers.filter(c => c.contract === v).length,
    avgChurn: customers.filter(c => c.contract === v)
      .reduce((a, c) => a + c.churnProbability, 0) /
      (customers.filter(c => c.contract === v).length || 1),
  }))

  const internetDist = [0, 1, 2].map(v => ({
    name: internetLabel(v),
    count: customers.filter(c => c.internetService === v).length,
    avgChurn: customers.filter(c => c.internetService === v)
      .reduce((a, c) => a + c.churnProbability, 0) /
      (customers.filter(c => c.internetService === v).length || 1),
  }))

  const radarData = [
    { subject: 'High Tenure', value: customers.filter(c => c.tenure > 24).length },
    { subject: 'High Charges', value: customers.filter(c => c.monthlyCharges > 70).length },
    { subject: 'Month-Month', value: customers.filter(c => c.contract === 0).length },
    { subject: 'Fiber Optic', value: customers.filter(c => c.internetService === 1).length },
    { subject: 'High Risk', value: customers.filter(c => c.riskLevel === 'HIGH').length },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Scatter: Tenure vs Monthly Charges */}
        <Card animate={false}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Tenure vs Monthly Charges (by Risk)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="x" name="Tenure" unit="mo" tick={{ fontSize: 11 }} label={{ value: 'Tenure (months)', position: 'insideBottom', offset: -5, fontSize: 11 }} />
              <YAxis dataKey="y" name="Monthly $" tick={{ fontSize: 11 }} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} content={({ payload }) => {
                if (!payload?.length) return null
                const d = payload[0].payload
                return (
                  <div className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow text-xs border border-slate-200 dark:border-slate-700">
                    <p className="font-semibold">{d.name}</p>
                    <p>Tenure: {d.x}mo · Monthly: {fmt.currency(d.y)}</p>
                    <p>Churn: {fmt.percent(d.z)} · Risk: {d.risk}</p>
                  </div>
                )
              }} />
              {['HIGH', 'MEDIUM', 'LOW'].map(risk => (
                <Scatter
                  key={risk} name={risk}
                  data={scatterData.filter(d => d.risk === risk)}
                  fill={RISK_COLORS[risk]} opacity={0.7}
                />
              ))}
              <Legend />
            </ScatterChart>
          </ResponsiveContainer>
        </Card>

        {/* Contract Type Analysis */}
        <Card animate={false}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Avg Churn % by Contract Type</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={contractDist}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => fmt.percent(v)} />
              <Bar dataKey="avgChurn" name="Avg Churn %" radius={[6, 6, 0, 0]}>
                {contractDist.map((_, i) => <Cell key={i} fill={['#ef4444', '#f59e0b', '#22c55e'][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Internet Service Analysis */}
        <Card animate={false}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Avg Churn % by Internet Service</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={internetDist}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => fmt.percent(v)} />
              <Bar dataKey="avgChurn" name="Avg Churn %" radius={[6, 6, 0, 0]}>
                {internetDist.map((_, i) => <Cell key={i} fill={['#6366f1', '#ef4444', '#22c55e'][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Radar: Risk Factors */}
        <Card animate={false}>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Customer Risk Factor Radar</h3>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
              <Radar name="Customers" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
