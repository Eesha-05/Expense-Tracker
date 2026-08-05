import { useState } from 'react'
import { CATEGORIES } from '../utils/format'

const empty = { title: '', amount: '', type: 'expense', category: 'Food', date: new Date().toISOString().slice(0, 10) }

export default function TransactionForm({ onSubmit }) {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return setError('Title is required.')
    if (!form.amount || Number(form.amount) <= 0) return setError('Amount must be greater than 0.')
    setError('')
    onSubmit({ ...form, title: form.title.trim(), amount: Number(form.amount) })
    setForm({ ...empty, type: form.type })
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h3>Add transaction</h3>
      <div className="grid-2">
        <label>
          Title
          <input name="title" value={form.title} onChange={change} placeholder="Coffee, rent, salary..." />
        </label>
        <label>
          Amount
          <input name="amount" type="number" step="0.01" value={form.amount} onChange={change} placeholder="0.00" />
        </label>
        <label>
          Type
          <select name="type" value={form.type} onChange={change}>
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={change}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={change} />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
      <button className="btn" type="submit">Add transaction</button>
    </form>
  )
}
