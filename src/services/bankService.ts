import { Account } from '../account';

export class BankService {
    private accounts: Map<string, Account> = new Map();

    createAccount(account: Account): void {
        if (this.accounts.has(account.accountNumber)) {
            throw new Error('Account already exists');
        }
        this.accounts.set(account.accountNumber, account);
    }

    getAccount(accountNumber: string): Account | undefined {
        return this.accounts.get(accountNumber);
    }

    seedDemoAccounts(): void {
        this.createAccount(new Account('1001', '1234', 500));
        this.createAccount(new Account('1002', '4321', 1200));
    }
}
