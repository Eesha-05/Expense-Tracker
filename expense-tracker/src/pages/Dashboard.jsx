import { useTransactions } from '../context/TransactionContext'
import StatCard from '../components/StatCard'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'

export default function Dashboard() {
  const { totals, transactions, addTransaction, deleteTransaction } = useTransactions()
  const recent = transactions.slice(0, 5)

  return (
    <section>
      <h1>Dashboard</h1>
      <div className="stats">
        <StatCard label="Balance" value={totals.balance} tone={totals.balance >= 0 ? 'good' : 'bad'} />
        <StatCard label="Income" value={totals.income} tone="good" />
        <StatCard label="Expenses" value={totals.expense} tone="bad" />
      </div>
      <TransactionForm onSubmit={addTransaction} />
      <h2>Recent activity</h2>
      <TransactionList items={recent} onDelete={deleteTransaction} />
    </section>
  )
}
