
export type TransactionType = "income" | "expense";
export interface TransactionCategory {
    id: string;
    name: string;
    type: TransactionType;
    icon: string;

}
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  date: string;
  description?: string;
  createdAt: number;
}
export interface TransactionFormData {
  type: TransactionType;
  amount: string;
  categoryId: string;
  date: string;
  description: string;
}