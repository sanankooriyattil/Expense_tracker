import type { Transaction } from "../types/types.ts";
const STORAGE_KEY = "expense-tracker-transactions";
function saveTransactions(transactions: Transaction[]): void {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(transactions)
    );
}

function getTransactions(): Transaction[] {
    const storedTransactions = localStorage.getItem(STORAGE_KEY);

    if (!storedTransactions) {
        return [];
    }

    return JSON.parse(storedTransactions) as Transaction[];
}

export {saveTransactions ,getTransactions };
