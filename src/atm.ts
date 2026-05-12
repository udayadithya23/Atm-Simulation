import { Account } from './account';
import { AuthService } from './services/authService';

export class ATM {
    constructor(private authService: AuthService) {}

    login(accountNumber: string, pin: string): boolean {
        return this.authService.login(accountNumber, pin);
    }

    deposit(amount: number): void {
        this.getAccount().deposit(amount);
    }

    withdraw(amount: number): void {
        this.getAccount().withdraw(amount);
    }

    checkBalance(): number {
        return this.getAccount().getBalance();
    }

    miniStatement(): string[] {
        return this.getAccount().getTransactions().map((transaction) => transaction.toReceiptLine());
    }

    logout(): void {
        this.authService.logout();
    }

    private getAccount(): Account {
        return this.authService.getCurrentAccount();
    }
}
