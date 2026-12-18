import ExpensePieChart from "../features/ExpensePieChart";
import type { Transaction } from "../types/types";
interface ReportsPageProps{
  transactions: Transaction[];
}
function ReportsPage({transactions}:ReportsPageProps) {
  return (
    <div>
      <h2>Reports</h2>
      <ExpensePieChart transactions={transactions} />
    </div>
  );
}

export default ReportsPage; 