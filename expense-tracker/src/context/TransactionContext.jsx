import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../utils/useLocalStorage'

const TransactionContext = createContext(null)

const seed = [
  { id: 'a1', title: 'Monthly Salary', amount: 4200, type: 'income', category: 'Salary', date: '2026-08-01' },
  { id: 'a2', title: 'Apartment Rent', amount: 1250, type: 'expense', category: 'Rent', date: '2026-08-02' },
  { id: 'a3', title: 'Groceries', amount: 180.5, type: 'expense', category: 'Food', date: '2026-08-03' },
  { id: 'a4', title: 'Train Pass', amount: 65, type: 'expense', category: 'Travel', date: '2026-08-04' },
]

export function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useLocalStorage('et:transactions', seed)

  const value = useMemo(() => {
    const addTransaction = (tx) =>
      setTransactions((prev) => [{ ...tx, id: crypto.randomUUID() }, ...prev])

    const updateTransaction = (id, patch) =>
      setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))

    const deleteTransaction = (id) =>
      setTransactions((prev) => prev.filter((t) => t.id !== id))

    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + Number(t.amount), 0)
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + Number(t.amount), 0)

    const byCategory = transactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Number(t.amount)
        return acc
      }, {})

    return {
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      totals: { income, expense, balance: income - expense },
      byCategory,
    }
  }, [transactions, setTransactions])

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>
}

export function useTransactions() {
  const ctx = useContext(TransactionContext)
  if (!ctx) throw new Error('useTransactions must be used inside TransactionProvider')
  return ctx
}
