import type { TransactionFormData } from "../types/types";
interface TransactionErrors {
    amount: string;
    categoryId: string;
    date: string;
}
function validateTransaction(
    formData: TransactionFormData
): TransactionErrors {
        const amount = Number(formData.amount);
            const newErrors = {
                amount:
                    !Number.isFinite(amount) || amount < 0.01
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
            return newErrors;

}
export { validateTransaction };