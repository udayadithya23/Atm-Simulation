import { Account } from '../src/account';

describe('Account', () => {
    let account: Account;

    beforeEach(() => {
        account = new Account('123456', '1111', 1000);
    });

    test('should deposit amount correctly', () => {
        account.deposit(500);
        expect(account.balance).toBe(1500);
    });

    test('should withdraw amount correctly', () => {
        account.withdraw(300);
        expect(account.balance).toBe(700);
    });

    test('should not withdraw more than balance', () => {
        expect(() => account.withdraw(1200)).toThrow('Insufficient funds.');
        expect(account.balance).toBe(1000);
    });

    test('should not allow negative deposit', () => {
        expect(() => account.deposit(-100)).toThrow('Deposit amount must be positive.');
        expect(account.balance).toBe(1000);
    });

    test('should not allow negative withdrawal', () => {
        expect(() => account.withdraw(-100)).toThrow('Withdrawal amount must be positive.');
        expect(account.balance).toBe(1000);
    });

    test('should verify the account pin', () => {
        expect(account.verifyPin('1111')).toBe(true);
        expect(account.verifyPin('9999')).toBe(false);
    });
});
