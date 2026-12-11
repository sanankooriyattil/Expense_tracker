import type { Transaction } from "../types/types";
import AddTransactionForm from "./AddTransactionForm";
import BalanceCard from "./BalanceCard";
import TransactionHistory from "./TransactionHistory";
import { useNavigate } from "react-router-dom";
 interface DashboardProps {
    transactions: Transaction[];
    onAddTransaction: (newTransaction: Transaction) => void;
    totalIncome:number;
    totalExpenses:number;
    balance:number;
 }
function Dashboard({
  transactions,
  onAddTransaction,
  totalIncome,
  totalExpenses,
  balance,
}: DashboardProps) {
      const recentTransactions = transactions.slice(0, 5);
      const navigate = useNavigate();
    return(
        <>
        <BalanceCard
        totalIncome={totalIncome}
        totalExpenses={totalExpenses}
        balance={balance}
        />
        <AddTransactionForm
        onAddTransaction={onAddTransaction}/>
        <TransactionHistory
        transactions={recentTransactions}/>
        <button className="view-all-btn" onClick={()=> navigate("/transactions")}>
            View All</button>
        </>

    );
}
export default Dashboard;