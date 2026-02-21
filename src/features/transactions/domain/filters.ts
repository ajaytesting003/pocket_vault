import { Transaction } from './types';

export type FilterWindow = '7d' | '14d' | '1m' | '3m' | '1y' | 'custom';
export type SortKey = 'date' | 'amount' | 'category' | 'title';

export interface FilterOptions {
  search?: string;
  window: FilterWindow;
  customStart?: string;
  customEnd?: string;
  sortBy: SortKey;
}

const matchesWindow = (tx: Transaction, options: FilterOptions, now: Date) => {
  if (options.window === 'custom') {
    if (!options.customStart || !options.customEnd) return true;
    const start = new Date(options.customStart);
    const end = new Date(options.customEnd);
    const point = new Date(tx.date);
    return point >= start && point <= end;
  }

  const daysMap: Record<Exclude<FilterWindow, 'custom'>, number> = {
    '7d': 7,
    '14d': 14,
    '1m': 30,
    '3m': 90,
    '1y': 365
  };

  const ageMs = now.getTime() - new Date(tx.date).getTime();
  return ageMs <= daysMap[options.window] * 24 * 60 * 60 * 1000;
};

export const filterAndSortTransactions = (
  transactions: Transaction[],
  options: FilterOptions,
  now = new Date()
): Transaction[] => {
  const query = options.search?.toLowerCase().trim();

  const filtered = transactions.filter((tx) => {
    if (tx.isArchived) return false;
    if (!matchesWindow(tx, options, now)) return false;
    if (!query) return true;

    return (
      tx.title.toLowerCase().includes(query) ||
      tx.category.toLowerCase().includes(query) ||
      (tx.notes?.toLowerCase().includes(query) ?? false)
    );
  });

  return filtered.sort((a, b) => {
    switch (options.sortBy) {
      case 'amount':
        return b.amount - a.amount;
      case 'category':
        return a.category.localeCompare(b.category);
      case 'title':
        return a.title.localeCompare(b.title);
      case 'date':
      default:
        return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
  });
};
