import { Routes, Route } from "react-router-dom";
import { useState,useEffect } from "react";
import Dashboard from "./pages/DashboardPage.tsx";
import MainLayout from "./layouts/MainLayout.tsx";
import type { Transaction } from "./types/types.ts";
import { calculateTotal } from "./utils/calculation.ts";
import { getTransactions, saveTransactions } from "./utils/storage.ts";
import { sortTransactionsBylatest } from "./utils/transactionSorting.ts";

import "./styles/expensechart.css";
import "./styles/filters.css";
import "./styles/App.css";
import "./styles/index.css";
import "./styles/form.css";
import "./styles/dashboard.css";
import "./styles/history.css";
import TransactionsPage from "./pages/TransactionsPage.tsx";
import ReportsPage from "./pages/ReportsPage.tsx";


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
  const sortedTransactions = sortTransactionsBylatest(transactions);
  return (
  <div className="app-container">
    <Routes>
      <Route element={<MainLayout/>}>
      <Route
      path="/"
        element={
          <Dashboard
           onAddTransaction={handleAddTransaction}
           transactions={sortedTransactions}
           totalIncome={totalIncome}
           totalExpenses={totalExpenses}
           balance={balance}
           />
        }
        />
        <Route
        path="/transactions"
        element={
          <TransactionsPage
          transactions={sortedTransactions}/>
        }
        />
        <Route
        path="/reports"
        element={
          <ReportsPage  transactions={transactions}
          />
        }
        />
     
    
      

    
      </Route>
</Routes>
  </div>
  );
}

export default App;
