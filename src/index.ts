import { CLI } from './ui/cli';
import { ATM } from './atm';
import { AuthService } from './services/authService';
import { BankService } from './services/bankService';

const bankService = new BankService();
bankService.seedDemoAccounts();

const authService = new AuthService(bankService);
const atm = new ATM(authService);
const cli = new CLI(atm);

cli.start();
