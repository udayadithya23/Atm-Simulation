# ATM Simulator

An entry-level ATM simulation written in TypeScript. It runs in the command line and supports the basic flow a beginner project should cover: login, deposit, withdrawal, balance inquiry, mini statement, and logout.

## Demo Accounts

Use either of these accounts when the app asks for login details:

| Account Number | PIN  | Starting Balance |
| -------------- | ---- | ---------------- |
| 1001           | 1234 | $500.00          |
| 1002           | 4321 | $1200.00         |

## Project Structure

```text
atm-simulator
|-- src
|   |-- index.ts
|   |-- atm.ts
|   |-- account.ts
|   |-- transaction.ts
|   |-- services
|   |   |-- bankService.ts
|   |   `-- authService.ts
|   |-- ui
|   |   `-- cli.ts
|   `-- types
|       `-- index.ts
|-- tests
|   |-- atm.test.ts
|   `-- account.test.ts
|-- package.json
|-- tsconfig.json
`-- README.md
```

## Setup

Install dependencies:

```bash
npm install
```

Run the simulator:

```bash
npm start
```

Run tests:

```bash
npm test
```

Build only:

```bash
npm run build
```

## Features

- Account login with account number and PIN
- Three failed login attempts before exit
- Deposit with validation
- Withdrawal with validation and insufficient funds handling
- Balance inquiry
- Mini statement with transaction history
- Unit tests for account and ATM behavior
