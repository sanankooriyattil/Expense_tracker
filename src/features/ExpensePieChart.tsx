
import type { Transaction } from "../types/types";
import { categories } from "../constants/categories";

import {
    PieChart,
    Pie,
    Legend,
    ResponsiveContainer,
    Label,
    Tooltip,

} from "recharts";

interface ExpensePieChartProps {
    transactions: Transaction[];
}

function ExpensePieChart({ transactions }: ExpensePieChartProps) {


    const expenseTransactions = transactions.filter(
        (transaction) => transaction.type === "expense"
    );


    const categoryTotals = expenseTransactions.reduce(
        (categoryTotals, transaction) => {
            categoryTotals[transaction.categoryId] =
                (categoryTotals[transaction.categoryId] || 0) + transaction.amount;

            return categoryTotals;
        },
        {} as Record<string, number>
    );

    const totalExpenses = Object.values(categoryTotals).reduce(
        (total, amount) => total + amount,
        0
    );


    const COLORS = [
        "#3B82F6",
        "#F59E0B",
        "#10B981",
        "#8B5CF6",
        "#EF4444",
        "#EC4899",
        "#14B8A6",
        "#F97316",
    ];

    const chartData = Object.entries(categoryTotals).map(
        ([categoryId, amount], index) => {
            const category = categories.find(
                (item) => item.id === categoryId
            );

            return {
                name: category?.name ?? categoryId,
                amount,
                fill: COLORS[index % COLORS.length],
                percentage:
                    totalExpenses > 0
                        ? (amount / totalExpenses) * 100
                        : 0,
            };
        }
    );

    return (
        <section className="expense-chart-section">
            <h2>Expense Breakdown</h2>

            <h3>
                Total Expenses: ₹{totalExpenses.toLocaleString("en-IN")}
            </h3>

            {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart
                        margin={{
                            top: 30,
                            right: 40,
                            bottom: 30,
                            left: 40,
                        }}
                    >
                        <Pie
                            data={chartData}
                            dataKey="amount"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            innerRadius={65}
                            paddingAngle={1}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                            label={({ name, percent }) =>
                                `${name} ${(Number(percent) * 100).toFixed(1)}%`
                            }
                            labelLine={{
                                stroke: "#CBD5E1",
                                strokeWidth: 1,
                            }}>
                            <Label
                            position="center"
                            content={() => (
                                <text x="50%" y="50%" textAnchor="middle">
                                    <tspan
                                        x="50%"
                                        dy="-25"
                                        fontSize="12"
                                        fill="#64748B"
                                    >
                                        Total Expenses
                                    </tspan>
                                    <tspan
                                        x="50%"
                                        dy="22"
                                        fontSize="18"
                                        fontWeight="bold"
                                        fill="#111827"
                                    >
                                        ₹{totalExpenses.toLocaleString("en-IN")}
                                    </tspan>
                                </text>
                            )}
                        />
                        </Pie>
                            
    
                        
                        <Tooltip />
                        <Legend
                            layout="vertical"
                            iconType="square"
                            wrapperStyle={{
                                right: 70,
                                top: "50%",
                                transform: "translateY(-50%)",
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            ) : (
                <p>No expense data available.</p>
            )}
        </section>
    );
}

export default ExpensePieChart;
