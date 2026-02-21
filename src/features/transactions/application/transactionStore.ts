import { create } from 'zustand';
import { Transaction } from '../domain/types';

interface TransactionState {
  transactions: Transaction[];
  upsertTransaction: (tx: Transaction) => void;
  archiveTransaction: (id: string) => void;
  deleteTransaction: (id: string) => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: [],
  upsertTransaction: (tx) =>
    set((state) => {
      const existing = state.transactions.find((item) => item.id === tx.id);
      if (existing) {
        return {
          transactions: state.transactions.map((item) => (item.id === tx.id ? tx : item))
        };
      }
      return { transactions: [tx, ...state.transactions] };
    }),
  archiveTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.map((item) =>
        item.id === id ? { ...item, isArchived: true } : item
      )
    })),
  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((item) => item.id !== id)
    }))
}));
