import { Transaction } from '@/features/transactions/domain/types';
import { Account } from '@/features/accounts/domain/types';

export const exportTransactionsAsCsv = (transactions: Transaction[]) => {
  const header = 'id,account_id,type,amount,currency,category,title,notes,date,time,created_at,updated_at,is_archived';
  const rows = transactions.map((tx) =>
    [
      tx.id,
      tx.accountId,
      tx.type,
      tx.amount,
      tx.currency,
      tx.category,
      tx.title,
      tx.notes ?? '',
      tx.date,
      tx.time,
      tx.createdAt,
      tx.updatedAt,
      Number(tx.isArchived)
    ]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(',')
  );

  return [header, ...rows].join('\n');
};

export const exportBackupJson = (accounts: Account[], transactions: Transaction[]) =>
  JSON.stringify({ accounts, transactions, exportedAt: new Date().toISOString() }, null, 2);
