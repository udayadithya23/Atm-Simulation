import { Transaction } from './transaction';

export class Account {
    accountNumber: string;
    pin: string;
    balance: number;
    private transactions: Transaction[];

    constructor(accountNumber: string, pin: string, initialBalance = 0) {
        if (!accountNumber.trim()) {
            throw new Error('Account number is required.');
        }
        if (!pin.trim()) {
            throw new Error('PIN is required.');
        }
        if (initialBalance < 0) {
            throw new Error('Initial balance cannot be negative.');
        }

        this.accountNumber = accountNumber;
        this.pin = pin;
        this.balance = initialBalance;
        this.transactions = [];
    }

    deposit(amount: number): void {
        if (amount <= 0) {
            throw new Error("Deposit amount must be positive.");
        }

        this.balance += amount;
        this.addTransaction(amount, 'deposit');
    }

    withdraw(amount: number): void {
        if (amount <= 0) {
            throw new Error("Withdrawal amount must be positive.");
        }
        if (amount > this.balance) {
            throw new Error("Insufficient funds.");
        }

        this.balance -= amount;
        this.addTransaction(amount, 'withdrawal');
    }

    getBalance(): number {
        this.addTransaction(0, 'balance inquiry');
        return this.balance;
    }

    verifyPin(pin: string): boolean {
        return this.pin === pin;
    }

    getTransactions(): Transaction[] {
        return [...this.transactions];
    }

    private addTransaction(amount: number, type: Transaction['type']): void {
        const id = `${this.accountNumber}-${this.transactions.length + 1}`;
        this.transactions.push(new Transaction(id, amount, type, this.balance));
    }
}
