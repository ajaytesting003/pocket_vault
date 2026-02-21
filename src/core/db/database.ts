import * as SQLite from 'expo-sqlite';
import { accountTable, transactionTable } from './schema';

const db = SQLite.openDatabaseSync('pocket-ledger.db');

export const initDatabase = () => {
  db.execSync(accountTable);
  db.execSync(transactionTable);
};

export default db;
