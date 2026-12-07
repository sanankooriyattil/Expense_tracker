import { useState } from "react";
import type { TransactionFormData, TransactionType, Transaction } from "../types/types.ts";
import { categories } from "../constants/categories";
import type { FormEvent } from "react";

function getTodayDate(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
interface AddTransactionFormProps {
    onAddTransaction: (transaction: Transaction) => void;
}
function AddTransactionForm({ onAddTransaction }: AddTransactionFormProps) {
    const [formData, setFormData] = useState<TransactionFormData>(
        {
            type: "expense",
            amount: "",
            categoryId: "",
            date: getTodayDate(),
            description: ""
        }
    );
    const [errors, setErrors] = useState({
        amount: "",
        categoryId: "",
        date: "",
    });


    const filteredCategories = categories.filter(
        (category) => category.type === formData.type
    );
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const amount = Number(formData.amount);
        const newErrors = {
            amount:
                !Number.isFinite(amount) || amount <= 0
                    ? "Please enter a valid amount"
                    : "",

            categoryId:
                formData.categoryId === ""
                    ? "Please select a category"
                    : "",

            date:
                formData.date === ""
                    ? "Please select a date"
                    : "",
        };
        setErrors(newErrors);
        if (Object.values(newErrors).some((error) => error !== "")) {
            return;
        }
        const newTransaction: Transaction = {
            id: crypto.randomUUID(),
            type: formData.type,
            amount: amount,
            categoryId: formData.categoryId,
            date: formData.date,
            description: formData.description,
        };
        onAddTransaction(newTransaction);
        setFormData({
            type: "expense",
            amount: "",
            categoryId: "",
            date: getTodayDate(),
            description: "",
        });

        setErrors({
            amount: "",
            categoryId: "",
            date: "",
        });
    }


    return (
        <form className="transaction-form" onSubmit={handleSubmit}>
            <h2>Add Transaction</h2>
            <div className="field-row">
        <div className="form-field">
          <label htmlFor="amount">Amount</label>
            <input
                type="number"
                value={formData.amount}
                className={errors.amount ? "input-error" : ""}
                onChange={(event) => {
                    setFormData((previousData) => ({
                        ...previousData,
                        amount: event.target.value
                    }));
                }
                }
            />
            {errors.amount && (
                <p className="error-message">{errors.amount}</p>
            )}
        </div>
        <div className="form-field">
          <label htmlFor="type">Type</label>
            <select
                id="type"
                value={formData.type}
                onChange={(event) => {
                    setFormData((previousData) => ({
                        ...previousData,
                        type: event.target.value as TransactionType,
                        categoryId: "",
                    }));
                }}
            >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
            </select>
        </div>
      </div>
      <div className="field-row">
      <div className="form-field">
          <label htmlFor="category">Category</label>
            <select
              id="category"
                value={formData.categoryId}
                className={errors.categoryId ? "input-error" : ""}
                onChange={(event) => {

                    setFormData((previousData) => ({
                        ...previousData,
                        categoryId: event.target.value,
                    }));
                }}>

                <option value="">Select Category</option>
                {filteredCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>

                ))}
            </select>
            {errors.categoryId && (
                <p className="error-message">{errors.categoryId}</p>
            )}
            </div>
            <div className="form-field">
                <label htmlFor="date">Date</label>

            <input
                id="date"
                type="date"
                value={formData.date}
                className={errors.date ? "input-error" : ""}
                onChange={(event) => {
                    setFormData((previousData) => ({
                        ...previousData,
                        date: event.target.value,
                    }));
                }}
            />
            {errors.date && (
                <p className="error-message">{errors.date}</p>
            )}
            </div>
            </div>
            <div className="form-field">
                <label htmlFor="description">Description</label>
            
            <textarea
                id="description"
                value={formData.description}

                onChange={(event) => {
                    setFormData((previousData) => ({
                        ...previousData,
                        description: event.target.value,
                    }));
                }}
                placeholder="e.g. Lunch with friends"
            />
            </div>
            <button type="submit">Add Transaction</button>


        </form>
    );
}


export default AddTransactionForm;