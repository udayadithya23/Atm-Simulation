export interface TransactionType {
    id: string;
    amount: number;
    type: 'deposit' | 'withdrawal' | 'balance inquiry';
    date: Date;
    balanceAfter: number;
}

export interface UserInput {
    accountNumber: string;
    pin: string;
}
