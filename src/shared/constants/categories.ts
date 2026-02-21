export const DEFAULT_CATEGORIES = [
  'Food',
  'Rent',
  'Salary',
  'Shopping',
  'Investment',
  'Transport',
  'Utilities',
  'Health',
  'Entertainment'
] as const;

export type DefaultCategory = (typeof DEFAULT_CATEGORIES)[number];
