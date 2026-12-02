export type TransactionType = "income" | "expense";
export interface TransactionCategory {
    id: string;
    name: string;
    type: TransactionType;

}
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  date: Date;
  description?: string;
}
