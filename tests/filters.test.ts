import { describe, expect, it } from 'vitest';
import { filterAndSortTransactions } from '@/features/transactions/domain/filters';

const data: any[] = [
  {
    id: '1',
    accountId: 'a',
    type: 'expense',
    amount: 21,
    currency: '$',
    category: 'Food',
    title: 'Lunch',
    notes: 'office',
    date: '2026-02-10',
    time: '12:00',
    createdAt: '',
    updatedAt: '',
    isArchived: false
  },
  {
    id: '2',
    accountId: 'a',
    type: 'income',
    amount: 1000,
    currency: '$',
    category: 'Salary',
    title: 'Monthly Pay',
    notes: 'main job',
    date: '2026-02-01',
    time: '09:00',
    createdAt: '',
    updatedAt: '',
    isArchived: false
  }
];

describe('filters', () => {
  it('supports real-time search in title/category/notes', () => {
    const result = filterAndSortTransactions(
      data as any,
      { window: '1y', sortBy: 'date', search: 'office' },
      new Date('2026-02-11')
    );

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('1');
  });

  it('sorts by amount when requested', () => {
    const result = filterAndSortTransactions(
      data as any,
      { window: '1y', sortBy: 'amount' },
      new Date('2026-02-11')
    );

    expect(result[0].id).toBe('2');
  });
});
