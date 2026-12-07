
import type { Transaction } from "../types/types";

interface TransactionHistoryProps {
    transactions: Transaction[];
}

function TransactionHistory({
    transactions,
}: TransactionHistoryProps) {
    if (transactions.length === 0) {
        return (
            <section className="history-section">
                <h2>Transaction History</h2>
                <p className="empty-history">No transactions yet</p>
            </section>
        );
    }

    return (
        <section className="history-section">
            <h2>Transaction History</h2>

            <div className="transaction-list">
                {transactions.map((transaction) => (
                    <div
                        className="transaction-item"
                        key={transaction.id}
                    >
                        <div className="transaction-details">
                            <span className="transaction-category">
                                {transaction.categoryId}
                            </span>

                            {transaction.description && (
                                <span className="transaction-description">
                                    {transaction.description}
                                </span>
                            )}

                            <span className="transaction-date">
                                {transaction.date}
                            </span>
                        </div>

                        <span
                            className={`transaction-amount ${transaction.type}`}
                        >
                            {transaction.type === "income" ? "+" : "-"}
                            ₹{transaction.amount.toLocaleString("en-IN")}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TransactionHistory;
