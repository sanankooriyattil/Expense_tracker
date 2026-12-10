import { useState,useEffect } from "react";
import AddTransactionForm from "./features/AddTransactionForm";
import type { Transaction } from "./types/types.ts";
import { calculateTotal } from "./utils/calculation.ts";
import TransactionHistory from "./features/TransactionHistory";
import { getTransactions, saveTransactions } from "./utils/storage.ts";
import DashboardHeader from "./features/DashboardHeader";
import BalanceCard from "./features/BalanceCard";
import "./styles/App.css";
import "./styles/index.css";
import "./styles/form.css";
import "./styles/dashboard.css";
import "./styles/history.css";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  function handleAddTransaction(newTransaction: Transaction) {
    const updatedTransactions = [...transactions, newTransaction];
    setTransactions(updatedTransactions);
    saveTransactions(updatedTransactions);
  }

   useEffect(() => {
        const storedTransactions = getTransactions();
        setTransactions(storedTransactions);
    }, []);

  const totalIncome = calculateTotal(transactions, "income");
  const totalExpenses = calculateTotal(transactions, "expense");
  const balance = totalIncome - totalExpenses;
  return (
  <div className="app-container">
      <DashboardHeader />
      <BalanceCard
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
      />

      <AddTransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionHistory transactions={transactions} />

  </div>
  );
}

export default App;
