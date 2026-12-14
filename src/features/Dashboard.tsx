import type { Transaction } from "../types/types";
import AddTransactionForm from "./AddTransactionForm";
import BalanceCard from "./BalanceCard";
import TransactionHistory from "./TransactionHistory";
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
        </>

    );
}
export default Dashboard;