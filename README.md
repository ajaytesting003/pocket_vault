# Pocket Ledger

Pocket Ledger is a modern personal finance mobile app built with **React Native + Expo**, designed around a **local-first SQLite architecture** with a scalable modular structure.

## Highlights

- Multi-bank account management with color and currency per account
- Income/expense transaction tracking with archive/delete
- Dashboard with account cards and latest transactions
- Account-level full transaction views and totals
- Analytics (expense pie + income vs expense bar)
- Theme mode controls (light/dark/system)
- CSV export + JSON backup primitives
- App-lock plumbing via SecureStore and biometrics placeholder

## Architecture decisions

- **Feature-first modular folders** in `src/features/*` keep domain logic near screens.
- **Domain logic isolation** for balance and filter functions allows unit testing.
- **Zustand stores** provide lightweight, scalable state management with minimal boilerplate.
- **SQLite schema-first setup** in `src/core/db` supports local-first persistence and future repository expansion.

## Folder Structure

```text
src/
  core/
    db/
    security/
    theme/
    utils/
  features/
    accounts/
    analytics/
    dashboard/
    settings/
    transactions/
  shared/
    components/
    constants/
    navigation/
```

## Setup

```bash
npm install
npm test
npm start
```

## Testing scope

- Unit tests for balance derivation logic
- Unit tests for filter + sorting behavior

## Notes

- Current balances are expected to be recalculated from `initial_balance + income - expense` logic to avoid drift.
- For production hardening, add DB repositories for all CRUD operations and pagination-backed list queries for 10k+ transaction loads.
