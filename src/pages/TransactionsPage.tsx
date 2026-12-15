import type { Transaction } from "../types/types";

import TransactionFilters from "../features/TransactionFilters"
interface TransactionPageProps{
    transactions:Transaction[];
}
function TransactionsPage({transactions}:TransactionPageProps) {
  return (
    <div>
      <h2>All Transactions</h2>
     
     <TransactionFilters transactions={transactions} />
      
    </div>
  );
}

export default TransactionsPage;