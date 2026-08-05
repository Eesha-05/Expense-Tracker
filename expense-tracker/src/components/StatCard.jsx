import { formatCurrency } from '../utils/format'

export default function StatCard({ label, value, tone = 'neutral' }) {
  return (
    <div className={`card stat stat-${tone}`}>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{formatCurrency(value)}</span>
    </div>
  )
}
