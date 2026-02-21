import { Transaction } from '@/features/transactions/domain/types';

export const calculateCurrentBalance = (
  initialBalance: number,
  transactions: Transaction[]
): number => {
  const delta = transactions.reduce((sum, tx) => {
    if (tx.isArchived) return sum;
    return tx.type === 'income' ? sum + tx.amount : sum - tx.amount;
  }, 0);

  return Number((initialBalance + delta).toFixed(2));
};

export const calculateIncomeExpenseTotals = (transactions: Transaction[]) => {
  return transactions.reduce(
    (acc, tx) => {
      if (tx.isArchived) return acc;
      if (tx.type === 'income') acc.income += tx.amount;
      if (tx.type === 'expense') acc.expense += tx.amount;
      return acc;
    },
    { income: 0, expense: 0 }
  );
};
