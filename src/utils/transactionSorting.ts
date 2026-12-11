import type { Transaction } from "../types/types";
function sortTransactionsBylatest(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => b.createdAt - a.createdAt);
}
export { sortTransactionsBylatest };
