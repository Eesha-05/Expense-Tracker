import { useMemo, useState } from 'react'
import { useTransactions } from '../context/TransactionContext'
import TransactionList from '../components/TransactionList'
import { CATEGORIES } from '../utils/format'

export default function Transactions() {
  const { transactions, deleteTransaction } = useTransactions()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('all')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('date-desc')

  const filtered = useMemo(() => {
    const out = transactions.filter((t) => {
      const matchSearch = t.title.toLowerCase().includes(search.toLowerCase())
      const matchType = type === 'all' || t.type === type
      const matchCat = category === 'all' || t.category === category
      return matchSearch && matchType && matchCat
    })
    const sorters = {
      'date-desc': (a, b) => new Date(b.date) - new Date(a.date),
      'date-asc': (a, b) => new Date(a.date) - new Date(b.date),
      'amount-desc': (a, b) => b.amount - a.amount,
      'amount-asc': (a, b) => a.amount - b.amount,
    }
    return [...out].sort(sorters[sort])
  }, [transactions, search, type, category, sort])

  return (
    <section>
      <h1>Transactions</h1>
      <div className="card filters">
        <input placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount high to low</option>
          <option value="amount-asc">Amount low to high</option>
        </select>
      </div>
      <p className="muted">{filtered.length} of {transactions.length} shown</p>
      <TransactionList items={filtered} onDelete={deleteTransaction} />
    </section>
  )
}
