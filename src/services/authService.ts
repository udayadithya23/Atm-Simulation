import { Account } from '../account';
import { BankService } from './bankService';

export class AuthService {
    private loggedInAccount: Account | null = null;

    constructor(private bankService: BankService) {}

    login(accountNumber: string, pin: string): boolean {
        const account = this.bankService.getAccount(accountNumber);

        if (account?.verifyPin(pin)) {
            this.loggedInAccount = account;
            return true;
        }

        return false;
    }

    logout(): void {
        this.loggedInAccount = null;
    }

    isAuthenticated(): boolean {
        return this.loggedInAccount !== null;
    }

    getCurrentAccount(): Account {
        if (!this.loggedInAccount) {
            throw new Error('No account is currently logged in.');
        }

        return this.loggedInAccount;
    }
}
