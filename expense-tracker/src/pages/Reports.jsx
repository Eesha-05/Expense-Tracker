import { useTransactions } from '../context/TransactionContext'
import { formatCurrency } from '../utils/format'

export default function Reports() {
  const { byCategory, totals } = useTransactions()
  const entries = Object.entries(byCategory).sort((a, b) => b[1] - a[1])
  const max = Math.max(...entries.map(([, v]) => v), 1)

  return (
    <section>
      <h1>Reports</h1>
      <p className="muted">Spending breakdown by category (total {formatCurrency(totals.expense)}).</p>
      {!entries.length && <p className="empty">Add an expense to see reports.</p>}
      <div className="card">
        {entries.map(([cat, value]) => (
          <div className="bar-row" key={cat}>
            <span className="bar-label">{cat}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${(value / max) * 100}%` }} />
            </div>
            <span className="bar-value">{formatCurrency(value)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
