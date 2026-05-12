import { ATM } from '../src/atm';
import { Account } from '../src/account';
import { AuthService } from '../src/services/authService';
import { BankService } from '../src/services/bankService';

describe('ATM Class', () => {
    let atm: ATM;
    let account: Account;

    beforeEach(() => {
        const bankService = new BankService();
        account = new Account('123456', '1111', 1000);
        bankService.createAccount(account);
        atm = new ATM(new AuthService(bankService));
        atm.login('123456', '1111');
    });

    test('should deposit amount correctly', () => {
        atm.deposit(500);
        expect(atm.checkBalance()).toBe(1500);
    });

    test('should withdraw amount correctly', () => {
        atm.withdraw(200);
        expect(atm.checkBalance()).toBe(800);
    });

    test('should not withdraw more than balance', () => {
        expect(() => atm.withdraw(1400)).toThrow('Insufficient funds.');
        expect(atm.checkBalance()).toBe(1000);
    });

    test('should check balance correctly', () => {
        expect(atm.checkBalance()).toBe(1000);
    });

    test('should require a successful login', () => {
        atm.logout();
        expect(() => atm.checkBalance()).toThrow('No account is currently logged in.');
    });

    test('should provide a mini statement', () => {
        atm.deposit(100);
        atm.withdraw(50);
        expect(atm.miniStatement()).toHaveLength(2);
    });
});
