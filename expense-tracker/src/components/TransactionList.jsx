import { formatCurrency, formatDate } from '../utils/format'

export default function TransactionList({ items, onDelete }) {
  if (!items.length) return <p className="empty">No transactions match your filters.</p>

  return (
    <ul className="tx-list">
      {items.map((t) => (
        <li key={t.id} className="tx-item card">
          <div>
            <p className="tx-title">{t.title}</p>
            <p className="tx-meta">{t.category} · {formatDate(t.date)}</p>
          </div>
          <div className="tx-right">
            <span className={t.type === 'income' ? 'amount income' : 'amount expense'}>
              {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
            </span>
            {onDelete && (
              <button className="btn-ghost" onClick={() => onDelete(t.id)} aria-label={`Delete ${t.title}`}>
                Delete
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
