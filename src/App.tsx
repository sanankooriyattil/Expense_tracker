import { useState } from "react";
import AddTransactionForm from "./features/AddTransactionForm";
import type { Transaction } from "./types/types.ts";
import { calculateTotal } from "../utils/calculation";
import TransactionHistory from "./features/TransactionHistory";

import "./styles/App.css";
import "./styles/index.css";
import "./styles/form.css";
import "./styles/dashboard.css";
import "./styles/history.css";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  function handleAddTransaction(newTransaction: Transaction) {
    setTransactions((previousTransactions) => [
      ...previousTransactions,
      newTransaction,
    ]);
  }
  const totalIncome = calculateTotal(transactions, "income");
  const totalExpenses = calculateTotal(transactions, "expense");
  const balance = totalIncome - totalExpenses;
  return (
    <>
      <div className="app-header">
        <h1>Expense Tracker</h1>
        <p>Manage your income, expenses, and stay on top of your finances.</p>
      </div>
      <div className="summary-grid">

        <div className="summary-card">
          <h3>Total Income</h3>
          <p>₹{totalIncome}</p>
        </div>

        <div className="summary-card">
          <h3>Total Expenses</h3>
          <p>₹{totalExpenses}</p>
        </div>

        <div className="summary-card">
          <h3>Balance</h3>
          <p>₹{balance}</p>
        </div>

      </div>

      <AddTransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionHistory transactions={transactions} />

    </>
  );
}

export default App;
