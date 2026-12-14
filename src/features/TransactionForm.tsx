import { useState } from "react";
import type { TransactionFormData, Transaction } from "../types/types.ts";
import { categories } from "../constants/categories.ts";
import type { SubmitEvent } from "react";
import Input from "../components/ui/Input.tsx";
import { validateTransaction } from "../utils/validation.ts";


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
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const newErrors = validateTransaction(formData);
        setErrors(newErrors);
        if (Object.values(newErrors).some((error) => error !== "")) {
            return;
        }
        const amount = Number(formData.amount);
        const newTransaction: Transaction = {
            id: crypto.randomUUID(),
            type: formData.type,
            amount: amount,
            categoryId: formData.categoryId,
            date: formData.date,
            description: formData.description,
            createdAt: Date.now(),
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


    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    return (
        <form className="transaction-form" onSubmit={handleSubmit}noValidate>
            <h2>Add Transaction</h2>
            <div className="field-row">
                <Input 
                    className="amount-input"
                    label="Amount"
                    name="amount"
                    type="number"
                    value={formData.amount}
                    placeholder="Enter amount"
                    error={errors.amount}
                    onChange={handleInputChange}
                    min={0.01}
                    step={0.01}
                />
                <div className="form-field">
                    <label htmlFor="type">Type</label>
                    <select
                        id="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        name="type"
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
                        onChange={handleInputChange}
                        name="categoryId"
                    >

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
                    <Input
                        label="Date"
                        name="date"
                        type="date"
                        value={formData.date}
                        error={errors.date}
                        onChange={handleInputChange}
                    />
            
            </div>
            <div className="form-field">
                <label htmlFor="description">Description</label>

                <textarea
                    id="description"
                    value={formData.description}
                    name="description"
                    onChange={handleInputChange}
                    placeholder="e.g. Lunch with friends"
                />
            </div>
            <button type="submit">Add Transaction</button>


        </form>
    );
}


export default AddTransactionForm;