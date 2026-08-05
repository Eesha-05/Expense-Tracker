export const formatCurrency = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Number(n) || 0)

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' })

export const CATEGORIES = ['Food', 'Rent', 'Travel', 'Shopping', 'Health', 'Salary', 'Other']
