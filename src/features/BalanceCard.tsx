import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
} from "lucide-react";

interface BalanceCardProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

function BalanceCard({
  totalIncome,
  totalExpenses,
  balance,
}: BalanceCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <section className="balance-card">
      <div className="balance-header">
        <div>
          <p className="balance-label">Total Balance</p>
          <h2>{formatCurrency(balance)}</h2>
        </div>

        <div className="balance-icon">
          <Wallet size={28} />
        </div>
      </div>

      <div className="balance-divider" />

      <div className="balance-breakdown">
        <div className="balance-item">
          <div className="balance-item-label income-label">
            <ArrowDownLeft size={19} />
            <span>Total Income</span>
          </div>
          <p>{formatCurrency(totalIncome)}</p>
        </div>

        <div className="balance-item">
          <div className="balance-item-label expense-label">
            <ArrowUpRight size={19} />
            <span>Total Expenses</span>
          </div>
          <p>{formatCurrency(totalExpenses)}</p>
        </div>
      </div>
    </section>
  );
}

export default BalanceCard;