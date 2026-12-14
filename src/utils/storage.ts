import type { Transaction } from "../types/types.ts";
const EXPENSE_TRANSACTIONS = "expense-tracker-transactions";
function saveTransactions(transactions: Transaction[]): void {
    localStorage.setItem(
        EXPENSE_TRANSACTIONS,
        JSON.stringify(transactions)
    );
}

function getTransactions(): Transaction[] {
    const storedTransactions = localStorage.getItem(EXPENSE_TRANSACTIONS);

    if (!storedTransactions) {
        return [];
    }

    return JSON.parse(storedTransactions) as Transaction[];
}

export {saveTransactions ,getTransactions };
