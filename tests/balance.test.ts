import { describe, expect, it } from 'vitest';
import { calculateCurrentBalance, calculateIncomeExpenseTotals } from '@/features/accounts/domain/balance';

describe('balance logic', () => {
  it('derives current balance from initial + income - expense', () => {
    const result = calculateCurrentBalance(1000, [
      {
        id: '1',
        accountId: 'a',
        type: 'income',
        amount: 500,
        currency: '$',
        category: 'Salary',
        title: 'Paycheck',
        date: '2026-01-01',
        time: '10:00',
        createdAt: '2026-01-01',
        updatedAt: '2026-01-01',
        isArchived: false
      },
      {
        id: '2',
        accountId: 'a',
        type: 'expense',
        amount: 120,
        currency: '$',
        category: 'Food',
        title: 'Groceries',
        date: '2026-01-02',
        time: '11:00',
        createdAt: '2026-01-02',
        updatedAt: '2026-01-02',
        isArchived: false
      }
    ] as any);

    expect(result).toBe(1380);
  });

  it('ignores archived transactions in totals', () => {
    const totals = calculateIncomeExpenseTotals([
      { type: 'income', amount: 50, isArchived: false },
      { type: 'expense', amount: 20, isArchived: true }
    ] as any);

    expect(totals).toEqual({ income: 50, expense: 0 });
  });
});
