import { create } from 'zustand';
import { Account } from '../domain/types';

interface AccountState {
  accounts: Account[];
  selectedAccountId?: string;
  upsertAccount: (account: Account) => void;
  archiveAccount: (id: string) => void;
  softDeleteAccount: (id: string) => void;
  selectAccount: (id: string) => void;
}

export const useAccountStore = create<AccountState>((set) => ({
  accounts: [],
  selectedAccountId: undefined,
  upsertAccount: (account) =>
    set((state) => {
      const existing = state.accounts.find((a) => a.id === account.id);
      if (existing) {
        return {
          accounts: state.accounts.map((a) => (a.id === account.id ? account : a))
        };
      }
      return { accounts: [account, ...state.accounts] };
    }),
  archiveAccount: (id) =>
    set((state) => ({
      accounts: state.accounts.map((a) => (a.id === id ? { ...a, isArchived: true } : a))
    })),
  softDeleteAccount: (id) =>
    set((state) => ({
      accounts: state.accounts.map((a) => (a.id === id ? { ...a, isDeleted: true } : a))
    })),
  selectAccount: (id) => set({ selectedAccountId: id })
}));
