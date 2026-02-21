export interface Account {
  id: string;
  name: string;
  color: string;
  currency: string;
  initialBalance: number;
  currentBalance: number;
  description?: string;
  isArchived: boolean;
  isDeleted: boolean;
  createdAt: string;
}
