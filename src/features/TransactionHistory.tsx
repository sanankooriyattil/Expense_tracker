
import type { Transaction } from "../types/types";
import { categories } from "../constants/categories";
import {
    Utensils,
    Car,
    ShoppingBag,
    Film,
    HeartPulse,
    House,
    GraduationCap,
    Zap,
    ShoppingBasket,
    Plane,
    Scissors,
    Receipt,
    RefreshCw,
    Wallet,
    BriefcaseBusiness,
    Laptop,
    ChartNoAxesCombined,
    Store,
    CircleDollarSign,
} from "lucide-react";
const categoryIconMap = {
    Utensils: Utensils,
    Car: Car,
    ShoppingBag: ShoppingBag,
    Film: Film,
    HeartPulse: HeartPulse,
    House: House,
    GraduationCap: GraduationCap,
    Zap: Zap,
    ShoppingBasket: ShoppingBasket,
    Plane: Plane,
    Scissors: Scissors,
    Receipt: Receipt,
    RefreshCw: RefreshCw,
    Wallet: Wallet,
    BriefcaseBusiness: BriefcaseBusiness,
    Laptop: Laptop,
    ChartNoAxesCombined: ChartNoAxesCombined,
    Store: Store,
    CircleDollarSign: CircleDollarSign,
};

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
                {transactions.map((transaction) => {
                    const category = categories.find(
                        (item) => item.id === transaction.categoryId
                    );
                    const Icon = category
                        ? categoryIconMap[category.icon as keyof typeof categoryIconMap]
                        : undefined;

                    return (
                        <div
                            className="transaction-item"
                            key={transaction.id}
                        >
                            <div className="transaction-details">
                                <span className="transaction-category">
                                     {Icon && <Icon size={18} />}
                                    {category?.name}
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

                            <span className={`transaction-amount ${transaction.type}`}>
                                {transaction.type === "income" ? "+" : "-"}
                                ₹{transaction.amount.toLocaleString("en-IN")}
                            </span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default TransactionHistory;
