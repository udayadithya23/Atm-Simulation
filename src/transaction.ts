import { TransactionType } from './types';

export class Transaction implements TransactionType {
    id: string;
    amount: number;
    type: TransactionType['type'];
    date: Date;
    balanceAfter: number;

    constructor(id: string, amount: number, type: TransactionType['type'], balanceAfter: number, date = new Date()) {
        this.id = id;
        this.amount = amount;
        this.type = type;
        this.balanceAfter = balanceAfter;
        this.date = date;
    }

    toReceiptLine(): string {
        return `${this.date.toLocaleString()} | ${this.type} | $${this.amount.toFixed(2)} | Balance: $${this.balanceAfter.toFixed(2)}`;
    }
}
