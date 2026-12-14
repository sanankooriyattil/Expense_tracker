import type { Transaction } from "../types/types";
import AddTransactionForm from "../features/TransactionForm";
import BalanceCard from "../features/BalanceCard";
import TransactionHistory from "../features/TransactionHistory";

import { Link } from "react-router-dom";
interface DashboardProps {
    transactions: Transaction[];
    onAddTransaction: (newTransaction: Transaction) => void;
    totalIncome: number;
    totalExpenses: number;
    balance: number;
}
function Dashboard({
    transactions,
    onAddTransaction,
    totalIncome,
    totalExpenses,
    balance,
}: DashboardProps) {
    const recentTransactions = transactions.slice(0, 5);
  
    return (
        <>
            <BalanceCard
                totalIncome={totalIncome}
                totalExpenses={totalExpenses}
                balance={balance}
            />
            <AddTransactionForm
                onAddTransaction={onAddTransaction} />
            <TransactionHistory
                transactions={recentTransactions} />
            <div className="view-all-container">
            <Link
                to="/transactions"
                className="view-all-btn"
            >
                View All
            </Link>
            </div>
        </>

    );
}
export default Dashboard;