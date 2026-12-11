import type { Transaction } from "../types/types";
import TransactionHistory from "./TransactionHistory";
interface TransactionPageProps{
    transactions:Transaction[];
}
function TransactionsPage({transactions}:TransactionPageProps) {
  return (
    <div>
      <h2>All Transactions</h2>
     <TransactionHistory transactions={transactions} />
      
    </div>
  );
}

export default TransactionsPage;