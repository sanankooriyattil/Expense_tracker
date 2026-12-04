import { useState } from "react";
import AddTransactionForm from "./features/AddTransactionForm";
import type { Transaction } from "./types/types.ts";
import { calculateTotal } from "../utils/calculation";
import "./App.css";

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
      <AddTransactionForm onAddTransaction={handleAddTransaction} />
      <h2>Total Income: ₹{totalIncome}</h2>
      <h2>Total Expenses: ₹{totalExpenses}</h2>
      <h2>Balance: ₹{balance}</h2>

    </>
  );
}

export default App;
