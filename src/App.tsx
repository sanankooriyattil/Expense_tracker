import { useState } from "react";
import AddTransactionForm from "./features/AddTransactionForm";
import type { Transaction } from "./types/types.ts";
import "./App.css";

function App() {
const [transactions, setTransactions] = useState<Transaction[]>([]);
function handleAddTransaction(newTransaction: Transaction) {
  setTransactions((previousTransactions) => [
    ...previousTransactions,
    newTransaction,
  ]);
}
console.log(transactions);
return (
  <>
    <AddTransactionForm onAddTransaction={handleAddTransaction} />
    
  </>
);
}

export default App;
