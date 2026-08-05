# Expense Tracker (React)

An intermediate-level, fully functional React single-page application for tracking
personal income and expenses. Built with plain **React + Vite** — no backend, no
external UI kit, no framework beyond React Router.

## What it does

- **Dashboard** — live balance, total income and total expenses, plus a form to add
  a transaction and a list of the 5 most recent entries.
- **Transactions** — full list with text search, type filter (income/expense),
  category filter and four sort modes (date and amount, both directions).
- **Reports** — horizontal bar chart of spending per category, rendered with pure
  CSS from derived state.
- **Add / delete** transactions with client-side form validation.
- **Persistence** — everything is saved to `localStorage`, so data survives reloads.
  The app starts with a few sample transactions on first run.
- **404 route** and responsive dark UI.

## Tech and concepts used

| Area | Implementation |
| --- | --- |
| UI library | React 18 (function components only) |
| Build tool | Vite 5 |
| Routing | react-router-dom v6 (`Routes`, `NavLink`, 404 catch-all) |
| Global state | React Context + `useMemo` (`src/context/TransactionContext.jsx`) |
| Custom hook | `useLocalStorage` for persisted state |
| Derived data | `useMemo` for filtering, sorting and category aggregation |
| Styling | Hand-written CSS with custom properties (`src/styles.css`) |
| Formatting | `Intl.NumberFormat` / `Intl.DateTimeFormat` |

## Project structure

```text
expense-tracker/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                  # entry point, providers
    ├── App.jsx                   # layout + routes
    ├── styles.css                # design tokens + all styles
    ├── context/
    │   └── TransactionContext.jsx # state, CRUD actions, totals
    ├── components/
    │   ├── Navbar.jsx
    │   ├── StatCard.jsx
    │   ├── TransactionForm.jsx
    │   └── TransactionList.jsx
    ├── pages/
    │   ├── Dashboard.jsx
    │   ├── Transactions.jsx
    │   ├── Reports.jsx
    │   └── NotFound.jsx
    └── utils/
        ├── format.js             # currency/date helpers, categories
        └── useLocalStorage.js    # custom hook
```

## Getting started

Requires Node.js 18 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Resetting the data

Open your browser devtools console and run:

```js
localStorage.removeItem('et:transactions'); location.reload();
```

## Ideas for extending it

- Edit an existing transaction (`updateTransaction` is already in the context).
- Monthly filtering and a month-over-month comparison view.
- Budget limits per category with warnings.
- CSV export/import.
- Swap `localStorage` for a REST API or database.

## License

MIT — free to use and modify.
