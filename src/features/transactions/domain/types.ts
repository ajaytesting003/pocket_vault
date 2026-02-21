export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  accountId: string;
  type: TransactionType;
  amount: number;
  currency: string;
  category: string;
  title: string;
  notes?: string;
  date: string;
  time: string;
  createdAt: string;
  updatedAt: string;
  isArchived: boolean;
}
