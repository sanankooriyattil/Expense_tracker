import type { Transaction } from "../types/types";
import type { ChangeEvent } from "react";
import { categories } from "../constants/categories";
import { useState } from "react";
import TransactionHistory from "./TransactionHistory";
type FilterType = "all" | "income" | "expense";
interface TransactionFiltersProps {
    transactions: Transaction[];
}
function TransactionFilters({ transactions }: TransactionFiltersProps) {
    const [selectedType, setSelectedType] = useState<FilterType>("all");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedMonth, setSelectedMonth] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const handleTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setSelectedType(e.target.value as FilterType)
        setSelectedCategory("all");
    }
    const handleCategoryChange = (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => {
        setSelectedCategory(e.target.value);
    };
    const filteredCategories = categories.filter(
        (category) =>
            selectedType === "all" || category.type === selectedType
    );
    const handleMonthChange = (e: ChangeEvent<HTMLInputElement>) => {
        setSelectedMonth(e.target.value);
    };
    const handleStartDateChange = (e: ChangeEvent<HTMLInputElement>) => {
        setStartDate(e.target.value);
    };

    const handleEndDateChange = (e: ChangeEvent<HTMLInputElement>) => {
        setEndDate(e.target.value);
    };
    const filteredTransactions = transactions.filter((transaction) => {
        const matchesType =
            selectedType === "all" || transaction.type === selectedType;

        const matchesCategory =
            selectedCategory === "all" ||
            transaction.categoryId === selectedCategory;

        const matchesMonth =
            selectedMonth === "" || transaction.date.startsWith(selectedMonth);

        const hasDateRange = startDate !== "" && endDate !== "";

        const matchesDateRange =
            !hasDateRange ||
            (transaction.date >= startDate && transaction.date <= endDate);

        const matchesDate =
            hasDateRange ? matchesDateRange : matchesMonth;

        return matchesType && matchesCategory && matchesDate;
    });
    const handleResetFilters = () => {
        setSelectedType("all");
        setSelectedCategory("all");
        setSelectedMonth("");
        setStartDate("");
        setEndDate("");
    };
    return (

        <>
            <div className="transaction-filters">
                <div className="filter-group">
                    <label htmlFor="type-filter">Transaction Type</label>

                    <select
                        className="form-select"
                        id="type-filter"
                        value={selectedType}
                        onChange={handleTypeChange}
                    >
                        <option value="all">All Types</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label htmlFor="category-filter">Category</label>

                    <select
                        id="category-filter"
                        value={selectedCategory}
                        onChange={handleCategoryChange}
                    >
                        <option value="all">All Categories</option>

                        {filteredCategories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="filter-group">
                    <label htmlFor="month-filter">Select Month</label>

                    <input
                        type="month"
                        id="month-filter"
                        value={selectedMonth}
                        onChange={handleMonthChange}
                    />
                </div>
                <div className="filter-group">
                    <label htmlFor="start-date">Start Date</label>
                    <input
                        type="date"
                        id="start-date"
                        value={startDate}
                        onChange={handleStartDateChange}
                    />
                </div>

                <div className="filter-group">
                    <label htmlFor="end-date">End Date</label>
                    <input
                        type="date"
                        id="end-date"
                        value={endDate}
                        onChange={handleEndDateChange}
                    />
                </div>
                <button type="button" onClick={handleResetFilters}>
                    Reset Filters
                </button>
            </div>
            <TransactionHistory transactions={filteredTransactions} />
        </>

    );

}



export default TransactionFilters;