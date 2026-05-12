import * as readline from 'readline';
import { ATM } from '../atm';

export class CLI {
    private rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    constructor(private atm: ATM) {}

    async start(): Promise<void> {
        console.log('Welcome to the ATM Simulator');

        const loggedIn = await this.login();
        if (!loggedIn) {
            console.log('Too many failed login attempts. Please try again later.');
            this.close();
            return;
        }

        await this.handleMenu();
        this.close();
    }

    displayMenu(): void {
        console.log("\nChoose an option");
        console.log("1. Deposit");
        console.log("2. Withdraw");
        console.log("3. Check Balance");
        console.log("4. Mini Statement");
        console.log("5. Exit");
    }

    getUserInput(prompt: string): Promise<string> {
        return new Promise((resolve) => this.rl.question(prompt, (answer) => resolve(answer.trim())));
    }

    close(): void {
        this.rl.close();
    }

    private async login(): Promise<boolean> {
        for (let attempt = 1; attempt <= 3; attempt += 1) {
            const accountNumber = await this.getUserInput('Account number: ');
            const pin = await this.getUserInput('PIN: ');

            if (this.atm.login(accountNumber, pin)) {
                console.log('Login successful.');
                return true;
            }

            console.log(`Invalid account number or PIN. Attempts left: ${3 - attempt}`);
        }

        return false;
    }

    private async handleMenu(): Promise<void> {
        let running = true;

        while (running) {
            this.displayMenu();
            const option = await this.getUserInput('Option: ');

            try {
                switch (option) {
                    case '1':
                        await this.deposit();
                        break;
                    case '2':
                        await this.withdraw();
                        break;
                    case '3':
                        console.log(`Available balance: $${this.atm.checkBalance().toFixed(2)}`);
                        break;
                    case '4':
                        this.printMiniStatement();
                        break;
                    case '5':
                        this.atm.logout();
                        console.log('Thank you for using the ATM Simulator.');
                        running = false;
                        break;
                    default:
                        console.log('Please choose a valid menu option.');
                }
            } catch (error) {
                const message = error instanceof Error ? error.message : 'Something went wrong.';
                console.log(message);
            }
        }
    }

    private async deposit(): Promise<void> {
        const amount = await this.readAmount('Deposit amount: ');
        this.atm.deposit(amount);
        console.log(`Deposit successful. New balance: $${this.atm.checkBalance().toFixed(2)}`);
    }

    private async withdraw(): Promise<void> {
        const amount = await this.readAmount('Withdrawal amount: ');
        this.atm.withdraw(amount);
        console.log(`Please collect your cash. New balance: $${this.atm.checkBalance().toFixed(2)}`);
    }

    private async readAmount(prompt: string): Promise<number> {
        const value = Number(await this.getUserInput(prompt));

        if (!Number.isFinite(value)) {
            throw new Error('Please enter a valid amount.');
        }

        return value;
    }

    private printMiniStatement(): void {
        const transactions = this.atm.miniStatement();

        if (transactions.length === 0) {
            console.log('No transactions yet.');
            return;
        }

        transactions.forEach((transaction) => console.log(transaction));
    }
}
