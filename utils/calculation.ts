import type { Transaction, TransactionType } from "../src/types/types";
function calculateTotal(transactions: Transaction[],type:TransactionType): number {
    const filteredTransactions = transactions.filter(
  (transaction) => transaction.type === type
);
    return filteredTransactions.reduce((total, transaction) => total + transaction.amount, 0);
}

export { calculateTotal };